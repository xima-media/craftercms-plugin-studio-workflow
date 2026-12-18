package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.CommentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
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

    List<Map> listComments(String siteId, String targetType, String targetId,
                           boolean includeResolved = true, boolean includeArchived = false) {
        requireTarget(targetType, targetId)
        if (CommentTargetType.WORKFLOW_PACKAGE == targetType) {
            requirePackage(siteId, targetId)
        }
        return commentDao.findByTarget(siteId, targetType, targetId, includeResolved, includeArchived)
            .collect { toCommentDto(siteId, it) }
    }

    /**
     * Stores a comment on a package or content item and notifies the users it mentions.
     *
     * @param siteId the site of the target.
     * @param targetType the kind of target, one of {@link CommentTargetType}.
     * @param targetId the package ID or content path.
     * @param body the comment text, required.
     * @param currentUser the user who writes the comment, required.
     * @param mentionedUserIds the Studio user IDs the client mentions, may be null.
     * @return the stored comment.
     * @throws IllegalArgumentException when target, body or currentUser is missing.
     */
    Map createComment(String siteId, String targetType, String targetId, String body,
                      CurrentUser currentUser, List<Long> mentionedUserIds = null) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
        requireTarget(targetType, targetId)
        def trimmed = body?.trim()
        if (!trimmed) {
            throw new IllegalArgumentException('Comment body is required')
        }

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
        return toCommentDto(siteId, comment)
    }

    /**
     * Marks a comment as resolved or reopens it.
     *
     * @param siteId the site of the comment.
     * @param commentId the comment to change.
     * @param resolved true to resolve, false to reopen.
     * @param currentUser the user who resolves or reopens the comment, required.
     * @return the updated comment.
     * @throws IllegalArgumentException when currentUser is null or the comment does not exist.
     */
    Map resolveComment(String siteId, String commentId, boolean resolved, CurrentUser currentUser) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
        def existing = commentDao.findById(siteId, commentId)
        if (!existing) {
            throw new IllegalArgumentException("Comment not found: ${commentId}")
        }
        commentDao.setResolved(siteId, commentId, resolved, currentUser.id)
        return toCommentDto(siteId, commentDao.findById(siteId, commentId))
    }

    /**
     * Archives a comment or restores it from the archive.
     *
     * @param siteId the site of the comment.
     * @param commentId the comment to change.
     * @param archived true to archive, false to restore.
     * @param currentUser the user who archives or restores the comment, required.
     * @return the updated comment.
     * @throws IllegalArgumentException when currentUser is null or the comment does not exist.
     */
    Map archiveComment(String siteId, String commentId, boolean archived, CurrentUser currentUser) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
        def existing = commentDao.findById(siteId, commentId)
        if (!existing) {
            throw new IllegalArgumentException("Comment not found: ${commentId}")
        }
        commentDao.setArchived(siteId, commentId, archived, currentUser.id)
        return toCommentDto(siteId, commentDao.findById(siteId, commentId))
    }

    /** Backward-compatible resolution for legacy API params. */
    static Map resolveTargetParams(Map params) {
        def targetType = params.targetType ?: params.target_type
        def targetId = params.targetId ?: params.target_id

        if (!targetId && (params.workflowPackageId || params.cardId)) {
            targetId = params.workflowPackageId ?: params.cardId
            targetType = CommentTargetType.WORKFLOW_PACKAGE
        }
        if (!targetId && (params.contentPath || params.path)) {
            targetId = params.contentPath ?: params.path
            targetType = CommentTargetType.CONTENT
        }

        return [targetType: targetType, targetId: targetId]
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

    private String resolveTargetLabel(String siteId, String targetType, String targetId) {
        if (CommentTargetType.WORKFLOW_PACKAGE == targetType) {
            def pkg = packageDao.findById(siteId, targetId)
            if (pkg?.title) {
                return "package \"${pkg.title}\""
            }
            return 'a workflow package'
        }
        if (CommentTargetType.CONTENT == targetType) {
            return "content \"${targetId}\""
        }
        return 'a comment thread'
    }

    private static void requireTarget(String targetType, String targetId) {
        if (!targetType?.trim()) {
            throw new IllegalArgumentException('targetType is required')
        }
        if (!targetId?.trim()) {
            throw new IllegalArgumentException('targetId is required')
        }
    }

    private Map requirePackage(String siteId, String workflowPackageId) {
        def pkg = packageDao.findById(siteId, workflowPackageId)
        if (!pkg) {
            throw new IllegalArgumentException("WorkflowPackage not found: ${workflowPackageId}")
        }
        return pkg
    }

    private Map toCommentDto(String siteId, Map comment) {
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
            authorUsername   : comment.author_username,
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
