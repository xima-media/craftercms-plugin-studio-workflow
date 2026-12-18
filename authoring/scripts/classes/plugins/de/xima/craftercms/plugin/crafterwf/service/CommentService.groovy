package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.CommentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType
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
     * @param userId the Studio user ID of the author, required.
     * @param authorUsername the author's name, required.
     * @param mentionedUserIds the Studio user IDs the client mentions, may be null.
     * @return the stored comment.
     * @throws IllegalArgumentException when target, body or author is missing.
     */
    Map createComment(String siteId, String targetType, String targetId, String body,
                      Long userId, String authorUsername, List<Long> mentionedUserIds = null) {
        if (userId == null || userId <= 0L || !authorUsername?.trim()) {
            throw new IllegalArgumentException('userId and authorUsername are required')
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
            siteId, targetType, targetId, trimmed, userId, authorUsername, workflowId, workflowStepId
        )
        notifyMentionedUsers(siteId, targetType, targetId, trimmed, userId, authorUsername, mentionedUserIds)
        return toCommentDto(siteId, comment)
    }

    Map resolveComment(String siteId, String commentId, boolean resolved, Long userId) {
        def existing = commentDao.findById(siteId, commentId)
        if (!existing) {
            throw new IllegalArgumentException("Comment not found: ${commentId}")
        }
        commentDao.setResolved(siteId, commentId, resolved, userId)
        return toCommentDto(siteId, commentDao.findById(siteId, commentId))
    }

    Map archiveComment(String siteId, String commentId, boolean archived, Long userId) {
        def existing = commentDao.findById(siteId, commentId)
        if (!existing) {
            throw new IllegalArgumentException("Comment not found: ${commentId}")
        }
        commentDao.setArchived(siteId, commentId, archived, userId)
        return toCommentDto(siteId, commentDao.findById(siteId, commentId))
    }

    int countComments(String siteId, String targetType, String targetId) {
        return commentDao.countByTarget(siteId, targetType, targetId)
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
     * @param authorId the Studio user ID of the author, who is never notified.
     * @param authorUsername the author's username shown in the notification.
     * @param mentionedUserIds the Studio user IDs the client mentioned, may be null.
     */
    private void notifyMentionedUsers(String siteId, String targetType, String targetId, String body,
                                     Long authorId, String authorUsername, List<Long> mentionedUserIds = null) {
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
        def actor = authorUsername.trim()
        def snippet = body.length() > 120 ? body.substring(0, 117) + '...' : body

        LOGGER.info('[crafterwf] Comment @mention notifying {} user(s) site={}', recipientIds.size(), siteId)

        recipientIds.each { mentionedUserId ->
            if (mentionedUserId == authorId) {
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
