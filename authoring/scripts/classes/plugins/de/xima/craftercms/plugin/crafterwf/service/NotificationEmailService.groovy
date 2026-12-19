package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.commons.mail.EmailUtils
import org.craftercms.commons.mail.impl.EmailFactoryImpl
import org.craftercms.studio.api.v1.service.configuration.ServicesConfig
import org.craftercms.studio.api.v2.service.security.UserService
import org.craftercms.studio.api.v2.service.security.internal.UserServiceInternal
import org.craftercms.studio.api.v2.utils.StudioConfiguration
import org.slf4j.LoggerFactory
import org.springframework.mail.javamail.JavaMailSender
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationPreferenceDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.NotificationDeliveryMode

/**
 * Emails a new notification to its recipient right away when their preferences ask for it, as custom HTML sent
 * directly through Studio's mail sender rather than Studio's notification queue.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class NotificationEmailService {

    private static final def LOGGER = LoggerFactory.getLogger(NotificationEmailService)
    private static final String FROM_NAME = 'Crafter Workflow'
    private static final String MAIL_FROM_KEY = 'studio.mail.from.default'
    private static final String MAIL_SMTP_AUTH_KEY = 'studio.mail.smtp.auth'

    private final NotificationPreferenceDao preferenceDao
    private final UserService userService
    private final UserServiceInternal userServiceInternal
    private final StudioConfiguration studioConfiguration
    private final JavaMailSender mailSender
    private final JavaMailSender mailSenderNoAuth
    private final ServicesConfig servicesConfig

    /**
     * Takes the preferences of the recipients and the Studio beans that look up the recipient and send the email.
     *
     * @param preferenceDao the notification preferences of the recipients.
     * @param userService Studio's user service, which looks up the recipient.
     * @param userServiceInternal Studio's internal user service, used only when userService is null, may be null.
     * @param studioConfiguration Studio's configuration with sender address and SMTP authentication.
     * @param mailSender Studio's mail sender for SMTP with authentication.
     * @param mailSenderNoAuth Studio's mail sender for SMTP without authentication.
     * @param servicesConfig Studio's site configuration with the authoring URL for the link in the email.
     */
    NotificationEmailService(NotificationPreferenceDao preferenceDao, UserService userService,
                             UserServiceInternal userServiceInternal, StudioConfiguration studioConfiguration,
                             JavaMailSender mailSender, JavaMailSender mailSenderNoAuth, ServicesConfig servicesConfig) {
        this.preferenceDao = preferenceDao
        this.userService = userService
        this.userServiceInternal = userServiceInternal
        this.studioConfiguration = studioConfiguration
        this.mailSender = mailSender
        this.mailSenderNoAuth = mailSenderNoAuth
        this.servicesConfig = servicesConfig
    }

    /**
     * Sends a notification by email right away when the recipient enabled immediate email delivery, and logs every
     * skip and failure without the recipient's data.
     *
     * @param siteId the site of the notification.
     * @param userId the Studio user ID of the recipient, nothing is sent unless it is positive.
     * @param notification the stored notification, its title becomes the subject.
     */
    void maybeSendNotificationEmail(String siteId, Long userId, Map notification) {
        def notificationId = notification?.id
        def title = notification?.title?.toString()?.trim()

        if (!siteId || userId == null || userId <= 0L || !notification) {
            LOGGER.info(
                '[crafterwf] Workflow notification email skipped, invalid args site={} notificationId={}',
                siteId, notificationId
            )
            return
        }

        LOGGER.info(
            '[crafterwf] Evaluating workflow notification email (plugin direct SMTP, NOT Studio EmailMessageSender): ' +
            'site={} notificationId={}',
            siteId, notificationId
        )

        def preference = preferenceDao.find(siteId, userId)
        if (!isTrue(preference.email_enabled)) {
            LOGGER.info(
                '[crafterwf] Workflow notification email skipped, email disabled in user prefs ' +
                'site={} notificationId={}',
                siteId, notificationId
            )
            return
        }
        def deliveryMode = preference.delivery_mode?.toString() ?: NotificationDeliveryMode.IMMEDIATE
        if (deliveryMode != NotificationDeliveryMode.IMMEDIATE) {
            LOGGER.info(
                '[crafterwf] Workflow notification email skipped, deliveryMode={} (only immediate sends email) ' +
                'site={} notificationId={}',
                deliveryMode, siteId, notificationId
            )
            return
        }

        def recipientEmail = resolveUserEmail(userId)
        if (!isValidRecipientEmail(recipientEmail)) {
            LOGGER.warn(
                '[crafterwf] Workflow notification email skipped, no valid email on Studio user profile ' +
                'site={} notificationId={}',
                siteId, notificationId
            )
            return
        }

        def subject = title
        if (!subject) {
            LOGGER.info(
                '[crafterwf] Workflow notification email skipped, empty title site={} notificationId={}',
                siteId, notificationId
            )
            return
        }
        if (!subject.startsWith('[Crafter Workflow]')) {
            subject = "[Crafter Workflow] ${subject}"
        }

        def fromAddress = resolveFromAddress()
        if (!isValidRecipientEmail(fromAddress)) {
            LOGGER.warn(
                '[crafterwf] Workflow notification email skipped, studio.mail.from.default is missing or invalid ' +
                'site={} notificationId={}',
                siteId, notificationId
            )
            return
        }

        def openUrl = buildOpenUrl(siteId, notification)
        def htmlBody = buildHtmlBody(siteId, notification, openUrl)
        LOGGER.info(
            '[crafterwf] Sending workflow notification email via direct SMTP: site={} notificationId={}',
            siteId, notificationId
        )
        try {
            def emailFactory = new EmailFactoryImpl(resolveMailSender())
            def email = emailFactory.getEmail(
                fromAddress,
                [recipientEmail] as String[],
                null,
                null,
                subject,
                htmlBody,
                true
            )
            email.send()
            LOGGER.info(
                '[crafterwf] Workflow notification email sent successfully: site={} notificationId={}',
                siteId, notificationId
            )
        } catch (Exception e) {
            LOGGER.error(
                '[crafterwf] Workflow notification email send failed: site={} notificationId={}',
                siteId, notificationId, e
            )
        }
    }

    /**
     * Reads the sender address from Studio's configuration.
     *
     * @return the trimmed address, null when it is not configured.
     */
    private String resolveFromAddress() {
        return normalizeEmail(studioConfiguration.getProperty(MAIL_FROM_KEY))
    }

    /**
     * Picks Studio's mail sender that matches the configured SMTP authentication.
     *
     * @return the mail sender, never null.
     */
    private JavaMailSender resolveMailSender() {
        return isTrue(studioConfiguration.getProperty(MAIL_SMTP_AUTH_KEY)) ? mailSender : mailSenderNoAuth
    }

    /**
     * Finds the email address of a Studio user in the user record.
     *
     * @param userId the Studio user ID.
     * @return a valid address, null when the user has none or the lookup fails.
     */
    private String resolveUserEmail(Long userId) {
        if (userId == null || userId <= 0L) {
            return null
        }
        try {
            def email = normalizeEmail(lookupUser(userId)?.email)
            return isValidRecipientEmail(email) ? email : null
        } catch (Exception e) {
            LOGGER.trace('resolveUserEmail failed: {}', e.class.simpleName)
        }
        return null
    }

    /**
     * Looks up a Studio user by ID.
     *
     * @param userId the Studio user ID.
     * @return the user, null when Studio returns none.
     */
    private Object lookupUser(Long userId) {
        // Falls back to the internal service, which skips read_users, until access to other users' data is decided.
        def users = userService ?: userServiceInternal
        if (!users) {
            return null
        }
        def user = users.getUserByIdOrUsername(userId, null)
        if (!user) {
            user = users.getUserByIdOrUsername(userId, '')
        }
        return user
    }

    private static String normalizeEmail(def value) {
        def email = value?.toString()?.trim()
        return email ?: null
    }

    private static boolean isValidRecipientEmail(String email) {
        def normalized = normalizeEmail(email)
        return normalized && EmailUtils.validateEmail(normalized)
    }

    private String buildOpenUrl(String siteId, Map notification) {
        def authoringUrl = resolveAuthoringUrl(siteId)
        if (!authoringUrl) {
            return null
        }
        def base = authoringUrl.replaceAll(/\/+$/, '')
        def targetType = notification.targetType?.toString()
        def targetId = notification.targetId?.toString()
        def page = '/'
        if (CommentTargetType.CONTENT == targetType && targetId) {
            page = contentPathToPreviewPage(targetId)
        }
        return "${base}/studio/preview#/?page=${encode(page)}&site=${encode(siteId)}"
    }

    /**
     * Maps a sandbox content path to the Studio preview {@code page} query param
     * (same rules as the preview handler of the preview link page).
     */
    private static String contentPathToPreviewPage(String contentPath) {
        if (!contentPath?.trim()) {
            return '/'
        }
        def path = contentPath.trim()
        if (!path.startsWith('/site/website/')) {
            return '/'
        }
        def page = path.replaceFirst('^/site/website/', '')
        page = page.replace('/index.xml', '')
        page = page.replace('.xml', '.html')
        if (!page?.trim()) {
            return '/'
        }
        page.startsWith('/') ? page : "/${page}"
    }

    /**
     * Reads the authoring URL of a site from Studio's site configuration.
     *
     * @param siteId the site.
     * @return the trimmed URL, null when the site has none or it cannot be read.
     */
    private String resolveAuthoringUrl(String siteId) {
        try {
            def url = servicesConfig.getAuthoringUrl(siteId)
            if (url?.trim()) {
                return url.trim()
            }
        } catch (Exception e) {
            LOGGER.trace('getAuthoringUrl failed for site {}: {}', siteId, e.class.simpleName)
        }
        return null
    }

    private static String buildHtmlBody(String siteId, Map notification, String openUrl) {
        def title = escapeHtml(notification.title?.toString() ?: 'Workflow notification')
        def message = escapeHtml(notification.message?.toString() ?: '')
        def targetLine = buildTargetLine(notification)
        def openButton = openUrl ?
            "<p style=\"margin:24px 0 0;\"><a href=\"${escapeHtml(openUrl)}\" " +
            'style="display:inline-block;padding:10px 18px;background:#1976d2;color:#ffffff;' +
            'text-decoration:none;border-radius:4px;font-weight:600;">Open in Crafter Studio</a></p>' :
            ''

        return """<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>${title}</title></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f5f5;padding:24px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="background:#ffffff;border-radius:8px;padding:32px;max-width:600px;">
        <tr><td>
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#666;">Crafter Workflow · ${escapeHtml(siteId)}</p>
          <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#111;">${title}</h1>
          ${message ? "<p style=\"margin:0 0 16px;font-size:15px;line-height:1.5;color:#333;white-space:pre-wrap;\">${message}</p>" : ''}
          ${targetLine}
          ${openButton}
          <p style="margin:24px 0 0;font-size:12px;line-height:1.5;color:#888;">You received this because email notifications are enabled for your Crafter Workflow inbox on this site.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>"""
    }

    private static String buildTargetLine(Map notification) {
        def targetType = notification.targetType?.toString()
        def targetId = notification.targetId?.toString()
        if (!targetType || !targetId) {
            return ''
        }
        def label = targetTypeLabel(targetType)
        def display = escapeHtml(notification.targetTitle?.toString() ?: targetId)
        return "<p style=\"margin:0 0 8px;font-size:14px;color:#555;\"><strong>${label}:</strong> ${display}</p>"
    }

    /**
     * Names the kind of a notification's target in the email body.
     *
     * @param targetType the notification's target type.
     * @return the English label, a generic one for an unknown type.
     */
    private static String targetTypeLabel(String targetType) {
        switch (targetType) {
            case CommentTargetType.CONTENT: return 'Content'
            case CommentTargetType.WORKFLOW_PACKAGE: return 'Workflow package'
            default: return 'Related item'
        }
    }

    private static String escapeHtml(String value) {
        if (!value) {
            return ''
        }
        return value
            .replace('&', '&amp;')
            .replace('<', '&lt;')
            .replace('>', '&gt;')
            .replace('"', '&quot;')
    }

    private static String encode(String value) {
        if (!value) {
            return ''
        }
        return java.net.URLEncoder.encode(value, 'UTF-8')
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
}
