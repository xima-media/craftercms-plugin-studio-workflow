package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * Ways a user can have notification emails delivered, saved with the user's notification preferences.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class NotificationDeliveryMode {

    /** Every notification is emailed as soon as it is created, the default. */
    static final String IMMEDIATE = 'immediate'
    /** Notifications are collected for a daily summary email, which is not sent yet, so no email goes out. */
    static final String DAILY_SUMMARY = 'daily_summary'

    /**
     * Tells whether a value names one of the delivery modes.
     *
     * @param value the value to check, may be null.
     * @return true for {@link #IMMEDIATE} or {@link #DAILY_SUMMARY}, false otherwise.
     */
    static boolean isKnown(String value) {
        return value == IMMEDIATE || value == DAILY_SUMMARY
    }
}
