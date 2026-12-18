package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationPreferenceDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType

/**
 * Creates the in-app notifications of Studio users, hands each new one to {@link NotificationEmailService} for email
 * delivery, and serves a user's inbox, read and resolve state and email preferences.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class NotificationService {

    private static final def LOGGER = LoggerFactory.getLogger(NotificationService)

    private final NotificationDao notificationDao
    private final NotificationPreferenceDao preferenceDao
    private final NotificationEmailService emailService
    private final WorkflowPackageDao packageDao

    NotificationService(NotificationDao notificationDao, NotificationPreferenceDao preferenceDao,
                        NotificationEmailService emailService, WorkflowPackageDao packageDao) {
        this.notificationDao = notificationDao
        this.preferenceDao = preferenceDao
        this.emailService = emailService
        this.packageDao = packageDao
    }

    List<Map> listNotifications(String siteId, Long userId, boolean unreadOnly = false,
                                boolean includeResolved = true, boolean includeArchived = false,
                                boolean markDisplayedAsRead = false) {
        requireUserId(userId)
        def rows = notificationDao.findByUser(siteId, userId, unreadOnly, includeResolved, includeArchived)
        if (markDisplayedAsRead) {
            def unreadIds = rows.findAll { row -> !isTrue(row.read_b) }*.id
            if (unreadIds) {
                notificationDao.markReadByIds(siteId, userId, unreadIds)
                rows = notificationDao.findByUser(siteId, userId, unreadOnly, includeResolved, includeArchived)
            }
        }
        return rows.collect { toDto(siteId, it) }
    }

    int countUnread(String siteId, Long userId) {
        requireUserId(userId)
        return notificationDao.countUnread(siteId, userId)
    }

    /**
     * Stores an in-app notification for a user and then sends it by email if the user's preferences ask for it, a
     * failing email never undoing the stored notification.
     *
     * @param siteId the site of the notification.
     * @param userId the Studio user ID of the recipient, required.
     * @param title the headline, required.
     * @param message the body text, may be null.
     * @param targetType the kind of target the notification links to, may be null.
     * @param targetId the ID or path of that target, may be null.
     * @return the stored notification.
     * @throws IllegalArgumentException when userId is not positive or title is missing.
     */
    Map createNotification(String siteId, Long userId, String title, String message,
                           String targetType = null, String targetId = null) {
        requireUserId(userId)
        def trimmedTitle = title?.trim()
        if (!trimmedTitle) {
            throw new IllegalArgumentException('title is required')
        }
        def notification = notificationDao.insert(
            siteId, userId, trimmedTitle, message?.trim(), targetType?.trim(), targetId?.trim()
        )
        def dto = toDto(siteId, notification)
        LOGGER.info(
            '[crafterwf] In-app notification created id={} site={}',
            dto.id, siteId
        )
        try {
            emailService.maybeSendNotificationEmail(siteId, userId, dto)
        } catch (Exception e) {
            LOGGER.error(
                '[crafterwf] Unexpected error while evaluating workflow notification email id={} site={}',
                dto.id, siteId, e
            )
        }
        return dto
    }

    Map getPreferences(String siteId, Long userId) {
        requireUserId(userId)
        return toPreferenceDto(preferenceDao.find(siteId, userId))
    }

    Map savePreferences(String siteId, Long userId, String deliveryMode, String summaryTime, Boolean emailEnabled) {
        requireUserId(userId)
        if (emailEnabled == null) {
            throw new IllegalArgumentException('emailEnabled is required')
        }
        def saved = preferenceDao.save(siteId, userId, deliveryMode, summaryTime, emailEnabled)
        return toPreferenceDto(saved)
    }

    Map markRead(String siteId, Long userId, String notificationId, boolean read) {
        requireUserId(userId)
        requireNotification(siteId, userId, notificationId)
        notificationDao.setRead(siteId, userId, notificationId, read)
        return toDto(siteId, notificationDao.findById(siteId, userId, notificationId))
    }

    Map markAllRead(String siteId, Long userId) {
        requireUserId(userId)
        notificationDao.markAllRead(siteId, userId)
        return [updated: true, unreadCount: countUnread(siteId, userId)]
    }

    Map resolveNotification(String siteId, Long userId, String notificationId, boolean resolved) {
        requireUserId(userId)
        requireNotification(siteId, userId, notificationId)
        notificationDao.setResolved(siteId, userId, notificationId, resolved)
        return toDto(siteId, notificationDao.findById(siteId, userId, notificationId))
    }

    Map archiveNotification(String siteId, Long userId, String notificationId, boolean archived) {
        requireUserId(userId)
        requireNotification(siteId, userId, notificationId)
        notificationDao.setArchived(siteId, userId, notificationId, archived)
        return toDto(siteId, notificationDao.findById(siteId, userId, notificationId))
    }

    private Map requireNotification(String siteId, Long userId, String notificationId) {
        def existing = notificationDao.findById(siteId, userId, notificationId)
        if (!existing) {
            throw new IllegalArgumentException("Notification not found: ${notificationId}")
        }
        return existing
    }

    private static void requireUserId(Long userId) {
        if (userId == null || userId <= 0L) {
            throw new IllegalArgumentException('userId is required')
        }
    }

    private Map toDto(String siteId, Map row) {
        def dto = [
            id         : row.id,
            siteId     : row.site_id,
            userId     : row.user_id,
            title      : row.title,
            message    : row.message,
            targetType : row.target_type,
            targetId   : row.target_id,
            read       : isTrue(row.read_b),
            resolved   : isTrue(row.resolved_b),
            archived   : isTrue(row.archived_b),
            createdOn  : row.created_on,
            modifiedOn : row.modified_on
        ]
        enrichTarget(siteId, dto)
        return dto
    }

    /**
     * Adds what the inbox needs to label and open a notification's target: the package title and workflow for a package,
     * the path as title for content.
     *
     * @param siteId the site the notification belongs to.
     * @param dto the notification, extended in place, left unchanged for an unknown target or a deleted package.
     */
    private void enrichTarget(String siteId, Map dto) {
        if (!dto.targetType || !dto.targetId) {
            return
        }
        if (CommentTargetType.WORKFLOW_PACKAGE == dto.targetType) {
            def pkg = packageDao.findById(siteId, dto.targetId as String)
            if (pkg) {
                dto.targetTitle = pkg.title
                dto.targetWorkflowId = pkg.workflow_id
            }
            return
        }
        if (CommentTargetType.CONTENT == dto.targetType) {
            dto.targetTitle = dto.targetId
        }
    }

    private static boolean isTrue(value) {
        if (value instanceof Boolean) {
            return value
        }
        if (value instanceof Number) {
            return (value as int) != 0
        }
        return value == true || value == 'true' || value == '1'
    }

    private static Map toPreferenceDto(Map row) {
        return [
            siteId       : row.site_id,
            userId       : row.user_id,
            deliveryMode : row.delivery_mode ?: 'immediate',
            summaryTime  : row.summary_time,
            emailEnabled : isTrue(row.email_enabled),
            modifiedOn   : row.modified_on
        ]
    }
}
