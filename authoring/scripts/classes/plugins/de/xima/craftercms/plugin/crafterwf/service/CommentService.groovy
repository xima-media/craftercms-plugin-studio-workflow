package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.CommentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import plugins.de.xima.craftercms.plugin.crafterwf.util.MentionParser
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport

/**
 * Lists, creates, resolves and archives comments and notifies the users mentioned in them.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class CommentService {

    private static final def LOGGER = LoggerFactory.getLogger(CommentService)

    private final CommentDao commentDao
    private final WorkflowPackageDao packageDao
    private final WorkflowDefinitionService definitionService
    private final NotificationService notificationService
    private final StudioUserSupport studioUserSupport

    CommentService(CommentDao commentDao, WorkflowPackageDao packageDao, WorkflowDefinitionService definitionService,
                   NotificationService notificationService, StudioUserSupport studioUserSupport) {
        this.commentDao = commentDao
        this.packageDao = packageDao
        this.definitionService = definitionService
        this.notificationService = notificationService
        this.studioUserSupport = studioUserSupport
    }

    /**
     * Lists the comments on a package or content item, oldest first, with their authors resolved once for the list.
     *
     * @param siteId the site of the target.
     * @param targetType the kind of target, one of {@link CommentTargetType}.
     * @param targetId the package ID or content path, required.
     * @param includeResolved false to leave out resolved comments.
     * @param includeArchived true to include archived comments.
     * @return the comments, empty when the target has none.
     * @throws InvalidInputException with INVALID_PARAMETER for {@code targetType} when it names no known target type.
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the target is a package the site does not have.
     */
    List<Map> listComments(String siteId, String targetType, String targetId,
                           boolean includeResolved = true, boolean includeArchived = false) {
        requireKnownTargetType(targetType)
        if (CommentTargetType.WORKFLOW_PACKAGE == targetType) {
            requirePackage(siteId, targetId)
        }
        return toCommentDtos(
            siteId, commentDao.findByTarget(siteId, targetType, targetId, includeResolved, includeArchived)
        )
    }

    /**
     * Stores a comment on a package or content item and notifies the users it mentions.
     *
     * @param siteId the site of the target.
     * @param targetType the kind of target, one of {@link CommentTargetType}.
     * @param targetId the package ID or content path, required.
     * @param body the comment text, not blank, stored trimmed.
     * @param currentUser the user who writes the comment, required.
     * @param mentionedUserIds the Studio user IDs the client mentions, may be null.
     * @return the stored comment.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws InvalidInputException with INVALID_PARAMETER for {@code targetType} when it names no known target type.
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the target is a package the site does not have.
     */
    Map createComment(String siteId, String targetType, String targetId, String body,
                      CurrentUser currentUser, List<Long> mentionedUserIds = null) {
        CurrentUser.require(currentUser)
        requireKnownTargetType(targetType)
        def trimmed = body.trim()

        String workflowId = null
        String workflowStepId = null
        if (CommentTargetType.WORKFLOW_PACKAGE == targetType) {
            def pkg = requirePackage(siteId, targetId)
            workflowId = pkg.workflow_id
            workflowStepId = pkg.workflow_step_id
        }

        def comment = commentDao.insert(
            siteId, targetType, targetId, trimmed, currentUser.id, currentUser.username, workflowId, workflowStepId
        )
        notifyMentionedUsers(siteId, targetType, targetId, trimmed, currentUser, mentionedUserIds)
        return toCommentDtos(siteId, [comment]).first()
    }

    /**
     * Marks a comment as resolved or reopens it.
     *
     * @param siteId the site of the comment.
     * @param commentId the comment to change.
     * @param resolved true to resolve, false to reopen.
     * @param currentUser the user who resolves or reopens the comment, required.
     * @return the updated comment.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws NotFoundException with COMMENT_NOT_FOUND when the site has no such comment.
     */
    Map resolveComment(String siteId, String commentId, boolean resolved, CurrentUser currentUser) {
        CurrentUser.require(currentUser)
        requireComment(siteId, commentId)
        commentDao.setResolved(siteId, commentId, resolved, currentUser.id)
        return toCommentDtos(siteId, [commentDao.findById(siteId, commentId)]).first()
    }

    /**
     * Archives a comment or restores it from the archive.
     *
     * @param siteId the site of the comment.
     * @param commentId the comment to change.
     * @param archived true to archive, false to restore.
     * @param currentUser the user who archives or restores the comment, required.
     * @return the updated comment.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws NotFoundException with COMMENT_NOT_FOUND when the site has no such comment.
     */
    Map archiveComment(String siteId, String commentId, boolean archived, CurrentUser currentUser) {
        CurrentUser.require(currentUser)
        requireComment(siteId, commentId)
        commentDao.setArchived(siteId, commentId, archived, currentUser.id)
        return toCommentDtos(siteId, [commentDao.findById(siteId, commentId)]).first()
    }

    /**
     * Notifies every user mentioned in a comment, by ID or as {@code @username} in the body, except the author.
     *
     * @param siteId the site of the comment.
     * @param targetType the type of the commented target, one of {@link CommentTargetType}.
     * @param targetId the ID of the commented target, the notification's target.
     * @param body the trimmed comment body, scanned for {@code @username} and quoted in the notification.
     * @param currentUser the user who wrote the comment, never notified and named in the notification.
     * @param mentionedUserIds the Studio user IDs the client mentioned, may be null.
     */
    private void notifyMentionedUsers(String siteId, String targetType, String targetId, String body,
                                     CurrentUser currentUser, List<Long> mentionedUserIds = null) {
        def recipientIds = [] as LinkedHashSet<Long>
        if (mentionedUserIds) {
            mentionedUserIds.each { id ->
                if (id != null) {
                    recipientIds << (id as Long)
                }
            }
        }
        MentionParser.extractUsernames(body).each { username ->
            def mentionedUserId = studioUserSupport.findUserIdByUsername(username)
            if (mentionedUserId != null) {
                recipientIds << mentionedUserId
            }
        }
        if (!recipientIds) {
            LOGGER.info('[crafterwf] Comment @mention notification skipped, no resolved recipients site={}', siteId)
            return
        }
        def targetLabel = resolveTargetLabel(siteId, targetType, targetId)
        def actor = currentUser.username
        def snippet = body.length() > 120 ? body.substring(0, 117) + '...' : body

        LOGGER.info('[crafterwf] Comment @mention notifying {} user(s) site={}', recipientIds.size(), siteId)

        recipientIds.each { mentionedUserId ->
            if (mentionedUserId == currentUser.id) {
                LOGGER.info('[crafterwf] Comment @mention skipped self-notification site={}', siteId)
                return
            }
            try {
                notificationService.createNotification(
                    siteId,
                    mentionedUserId,
                    'You were mentioned in a comment',
                    "${actor} mentioned you on ${targetLabel}: \"${snippet}\"",
                    targetType,
                    targetId
                )
            } catch (Exception ignored) {
            }
        }
    }

    /**
     * Names the commented target for the text of a mention notification.
     *
     * @param siteId the site of the target.
     * @param targetType the type of the target, one of {@link CommentTargetType}.
     * @param targetId the package ID or content path.
     * @return the package title or the content path, each with its kind.
     */
    private String resolveTargetLabel(String siteId, String targetType, String targetId) {
        if (CommentTargetType.WORKFLOW_PACKAGE == targetType) {
            def pkg = packageDao.findById(siteId, targetId)
            if (pkg?.title) {
                return "package \"${pkg.title}\""
            }
            return 'a workflow package'
        }
        return "content \"${targetId}\""
    }

    /**
     * Rejects a target type the plugin does not know, before anything is read or written.
     *
     * @param targetType the type to check, may be null.
     * @throws InvalidInputException with INVALID_PARAMETER for {@code targetType} when it is no {@link CommentTargetType}.
     */
    private static void requireKnownTargetType(String targetType) {
        if (!CommentTargetType.isKnown(targetType)) {
            throw new InvalidInputException(
                ApiErrorCode.INVALID_PARAMETER, [name: 'targetType'], "Unknown targetType: ${targetType}"
            )
        }
    }

    /**
     * Loads a package the comment target names.
     *
     * @param siteId the site of the package.
     * @param workflowPackageId the package ID.
     * @return the package row.
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the site has no such package.
     */
    private Map requirePackage(String siteId, String workflowPackageId) {
        def pkg = packageDao.findById(siteId, workflowPackageId)
        if (!pkg) {
            throw new NotFoundException(
                ApiErrorCode.PACKAGE_NOT_FOUND,
                [workflowPackageId: workflowPackageId],
                "WorkflowPackage not found: ${workflowPackageId}"
            )
        }
        return pkg
    }

    /**
     * Makes sure a comment exists in the site before it is changed.
     *
     * @param siteId the site of the comment.
     * @param commentId the comment ID.
     * @throws NotFoundException with COMMENT_NOT_FOUND when the site has no such comment.
     */
    private void requireComment(String siteId, String commentId) {
        if (!commentDao.findById(siteId, commentId)) {
            throw new NotFoundException(
                ApiErrorCode.COMMENT_NOT_FOUND, [commentId: commentId], "Comment not found: ${commentId}"
            )
        }
    }

    /**
     * Turns stored comments into the comments a response carries, resolving all their authors in one go.
     *
     * @param siteId the site of the comments, whose workflows name the steps.
     * @param comments the comment rows.
     * @return the comments in the same order, each author as a person under {@code author}.
     */
    private List<Map> toCommentDtos(String siteId, List<Map> comments) {
        def authors = studioUserSupport.resolvePersons(comments.collect { it.author_username as String })
        return comments.collect { toCommentDto(siteId, it, StudioUserSupport.personOf(authors, it.author_username)) }
    }

    private Map toCommentDto(String siteId, Map comment, Map author) {
        def stepName = null
        if (comment.workflow_step_id && comment.workflow_id) {
            stepName = definitionService.findStepName(
                siteId, comment.workflow_id as String, comment.workflow_step_id as String
            )
        }
        return [
            id               : comment.id,
            targetId         : comment.target_id,
            targetType       : comment.target_type,
            body             : comment.body,
            authorId         : comment.author_id,
            author           : author,
            workflowStepId   : comment.workflow_step_id,
            workflowStepName : stepName,
            createdOn        : comment.created_on,
            resolvedOn       : comment.resolved_on,
            resolved         : comment.resolved_on != null,
            archivedOn       : comment.archived_on,
            archived         : comment.archived_on != null
        ]
    }
}
