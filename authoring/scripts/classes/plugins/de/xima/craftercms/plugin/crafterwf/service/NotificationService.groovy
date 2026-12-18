package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationPreferenceDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.model.NotificationDeliveryMode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException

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

    /**
     * Lists the notifications of the signed-in user, newest first, without changing their read state.
     *
     * @param siteId the site of the notifications.
     * @param currentUser the user whose notifications are listed, required.
     * @param unreadOnly true to list only unread notifications.
     * @param includeResolved true to include resolved notifications.
     * @param includeArchived true to include archived notifications.
     * @return the notifications.
     * @throws IllegalArgumentException when currentUser is null.
     */
    List<Map> listNotifications(String siteId, CurrentUser currentUser, boolean unreadOnly = false,
                                boolean includeResolved = true, boolean includeArchived = false) {
        requireCurrentUser(currentUser)
        def rows = notificationDao.findByUser(siteId, currentUser.id, unreadOnly, includeResolved, includeArchived)
        return rows.collect { toDto(siteId, it) }
    }

    /**
     * Counts the unread notifications of the signed-in user.
     *
     * @param siteId the site of the notifications.
     * @param currentUser the user whose notifications are counted, required.
     * @return the number of unread notifications.
     * @throws IllegalArgumentException when currentUser is null.
     */
    int countUnread(String siteId, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        return notificationDao.countUnread(siteId, currentUser.id)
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

    /**
     * Reads the notification preferences of the signed-in user.
     *
     * @param siteId the site of the preferences.
     * @param currentUser the user whose preferences are read, required.
     * @return the preferences, with defaults when the user has saved none.
     * @throws IllegalArgumentException when currentUser is null.
     */
    Map getPreferences(String siteId, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        return toPreferenceDto(preferenceDao.find(siteId, currentUser.id))
    }

    /**
     * Saves the notification preferences of the signed-in user.
     *
     * @param siteId the site of the preferences.
     * @param currentUser the user whose preferences are saved, required.
     * @param deliveryMode one of the {@link NotificationDeliveryMode} values, null or blank for the immediate one.
     * @param summaryTime the time of day for summary emails, stored as it is, may be null.
     * @param emailEnabled whether emails are sent at all.
     * @return the saved preferences.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws InvalidInputException with INVALID_PARAMETER for {@code deliveryMode} when it names no delivery mode.
     */
    Map savePreferences(String siteId, CurrentUser currentUser, String deliveryMode, String summaryTime,
                        boolean emailEnabled) {
        requireCurrentUser(currentUser)
        def mode = deliveryMode?.trim() ?: NotificationDeliveryMode.IMMEDIATE
        if (!NotificationDeliveryMode.isKnown(mode)) {
            throw new InvalidInputException(
                ApiErrorCode.INVALID_PARAMETER, [name: 'deliveryMode'], "Unknown deliveryMode: ${mode}"
            )
        }
        def saved = preferenceDao.save(siteId, currentUser.id, mode, summaryTime, emailEnabled)
        return toPreferenceDto(saved)
    }

    /**
     * Marks notifications of the signed-in user as read, all or none: an ID that is no notification of the user fails
     * the call before anything changes.
     *
     * @param siteId the site of the notifications.
     * @param currentUser the user who owns the notifications, required.
     * @param notificationIds the notifications to mark, duplicates are marked once, already read ones stay read.
     * @return the user's remaining number of unread notifications under {@code unreadCount}.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws NotFoundException with NOTIFICATION_NOT_FOUND for the first ID the user has no notification for.
     */
    Map markRead(String siteId, CurrentUser currentUser, List<String> notificationIds) {
        requireCurrentUser(currentUser)
        def uniqueIds = notificationIds.unique(false)
        uniqueIds.each { notificationId -> requireNotification(siteId, currentUser, notificationId) }
        notificationDao.markReadByIds(siteId, currentUser.id, uniqueIds)
        return [unreadCount: countUnread(siteId, currentUser)]
    }

    /**
     * Marks one notification of the signed-in user as done or reopens it.
     *
     * @param siteId the site of the notification.
     * @param currentUser the user who owns the notification, required.
     * @param notificationId the notification to change.
     * @param resolved true to mark it done, false to reopen it.
     * @return the updated notification.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws NotFoundException with NOTIFICATION_NOT_FOUND when the user has no such notification.
     */
    Map resolveNotification(String siteId, CurrentUser currentUser, String notificationId, boolean resolved) {
        requireCurrentUser(currentUser)
        requireNotification(siteId, currentUser, notificationId)
        notificationDao.setResolved(siteId, currentUser.id, notificationId, resolved)
        return toDto(siteId, notificationDao.findById(siteId, currentUser.id, notificationId))
    }

    /**
     * Archives one notification of the signed-in user or restores it from the archive.
     *
     * @param siteId the site of the notification.
     * @param currentUser the user who owns the notification, required.
     * @param notificationId the notification to change.
     * @param archived true to archive, false to restore.
     * @return the updated notification.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws NotFoundException with NOTIFICATION_NOT_FOUND when the user has no such notification.
     */
    Map archiveNotification(String siteId, CurrentUser currentUser, String notificationId, boolean archived) {
        requireCurrentUser(currentUser)
        requireNotification(siteId, currentUser, notificationId)
        notificationDao.setArchived(siteId, currentUser.id, notificationId, archived)
        return toDto(siteId, notificationDao.findById(siteId, currentUser.id, notificationId))
    }

    /**
     * Checks that a notification exists and belongs to the signed-in user, so that another user's counts as unknown.
     *
     * @param siteId the site of the notification.
     * @param currentUser the user who must own the notification.
     * @param notificationId the notification to check.
     * @throws NotFoundException with NOTIFICATION_NOT_FOUND when the user has no such notification.
     */
    private void requireNotification(String siteId, CurrentUser currentUser, String notificationId) {
        if (!notificationDao.findById(siteId, currentUser.id, notificationId)) {
            throw new NotFoundException(
                ApiErrorCode.NOTIFICATION_NOT_FOUND,
                [notificationId: notificationId],
                "Notification not found: ${notificationId}"
            )
        }
    }

    /**
     * Rejects a missing signed-in user.
     *
     * @param currentUser the user to check.
     * @throws IllegalArgumentException when currentUser is null.
     */
    private static void requireCurrentUser(CurrentUser currentUser) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
    }

    /**
     * Rejects a recipient ID that cannot belong to a Studio user.
     *
     * @param userId the recipient's Studio user ID.
     * @throws IllegalArgumentException when userId is null or not positive.
     */
    private static void requireUserId(Long userId) {
        if (userId == null || userId <= 0L) {
            throw new IllegalArgumentException('userId is required')
        }
    }

    /**
     * Turns a stored notification into what the endpoints return, with the flags as booleans and the target labelled.
     *
     * @param siteId the site the notification belongs to.
     * @param row the stored notification.
     * @return the notification for the client.
     */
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

    /**
     * Reads a flag the database returns as boolean, number or text.
     *
     * @param value the stored flag, may be null.
     * @return true for {@code true}, a non-zero number, {@code 'true'} or {@code '1'}.
     */
    private static boolean isTrue(value) {
        if (value instanceof Boolean) {
            return value
        }
        if (value instanceof Number) {
            return (value as int) != 0
        }
        return value == true || value == 'true' || value == '1'
    }

    /**
     * Turns stored preferences into what the endpoints return.
     *
     * @param row the stored or default preferences.
     * @return the preferences for the client, with the immediate delivery mode when none is stored.
     */
    private static Map toPreferenceDto(Map row) {
        return [
            siteId       : row.site_id,
            userId       : row.user_id,
            deliveryMode : row.delivery_mode ?: NotificationDeliveryMode.IMMEDIATE,
            summaryTime  : row.summary_time,
            emailEnabled : isTrue(row.email_enabled),
            modifiedOn   : row.modified_on
        ]
    }
}
