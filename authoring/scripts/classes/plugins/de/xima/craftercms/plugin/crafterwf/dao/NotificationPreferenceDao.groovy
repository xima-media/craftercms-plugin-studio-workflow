package plugins.de.xima.craftercms.plugin.crafterwf.dao

import plugins.de.xima.craftercms.plugin.crafterwf.db.WorkflowDb
import plugins.de.xima.craftercms.plugin.crafterwf.model.NotificationDeliveryMode

/**
 * Reads and saves a user's notification preferences per site, falling back to defaults when none are stored.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class NotificationPreferenceDao {

    private final WorkflowDb db

    NotificationPreferenceDao(WorkflowDb db) {
        this.db = db
    }

    Map find(String siteId, Long userId) {
        db.withSql { sql ->
            def row = sql.firstRow(
                'SELECT site_id, user_id, delivery_mode, summary_time, email_enabled, modified_on FROM ' +
                db.table('wf_user_notification_preference') +
                ' WHERE site_id = ? AND user_id = ?',
                [siteId, userId]
            )
            return row ? toMap(row) : defaultRow(siteId, userId)
        }
    }

    /**
     * Stores the preferences of a user, replacing earlier ones, with the values as they are given.
     *
     * @param siteId the site of the preferences.
     * @param userId the Studio user ID.
     * @param deliveryMode one of the {@link NotificationDeliveryMode} values, which the caller checks.
     * @param summaryTime the time of day for summary emails, trimmed, may be null.
     * @param emailEnabled whether emails are sent at all.
     * @return the stored preferences.
     */
    Map save(String siteId, Long userId, String deliveryMode, String summaryTime, boolean emailEnabled) {
        def now = WorkflowDb.now()
        db.withSql { sql ->
            sql.execute(
                'INSERT INTO ' + db.table('wf_user_notification_preference') +
                ' (site_id, user_id, delivery_mode, summary_time, email_enabled, modified_on) ' +
                'VALUES (?, ?, ?, ?, ?, ?) ' +
                'ON DUPLICATE KEY UPDATE delivery_mode = VALUES(delivery_mode), ' +
                'summary_time = VALUES(summary_time), email_enabled = VALUES(email_enabled), ' +
                'modified_on = VALUES(modified_on)',
                [siteId, userId, deliveryMode, summaryTime?.trim(), emailEnabled ? 1 : 0, now]
            )
        }
        return find(siteId, userId)
    }

    private static Map defaultRow(String siteId, Long userId) {
        return [
            site_id      : siteId,
            user_id      : userId,
            delivery_mode: NotificationDeliveryMode.IMMEDIATE,
            summary_time : null,
            email_enabled: 1,
            modified_on  : null
        ]
    }

    private static Map toMap(row) {
        return [
            site_id      : row.site_id,
            user_id      : row.user_id,
            delivery_mode: row.delivery_mode,
            summary_time : row.summary_time,
            email_enabled: row.email_enabled,
            modified_on  : row.modified_on
        ]
    }
}
