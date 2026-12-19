package plugins.de.xima.craftercms.plugin.crafterwf

import org.craftercms.studio.api.v1.service.configuration.ServicesConfig
import org.craftercms.studio.api.v1.service.security.SecurityService
import org.craftercms.studio.api.v2.service.config.ConfigurationService
import org.craftercms.studio.api.v2.service.publish.PublishService
import org.craftercms.studio.api.v2.service.security.UserService
import org.craftercms.studio.api.v2.service.security.internal.UserServiceInternal
import org.craftercms.studio.api.v2.service.workflow.WorkflowService
import org.craftercms.studio.api.v2.utils.StudioConfiguration
import org.springframework.beans.BeansException
import org.springframework.context.ApplicationContext
import org.springframework.mail.javamail.JavaMailSender

import javax.sql.DataSource

/**
 * Gives access to the Studio beans the plugin uses, each looked up once by its name in Studio 4.7.2 and kept afterwards.
 * It is the only class that reads Studio's Spring context, every other class gets its beans through its constructor.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class StudioBeans {

    private final def applicationContext
    private final Map<String, Object> resolvedBeans = [:]

    /**
     * Wraps Studio's Spring context without looking up any bean yet, either the script binding's
     * {@code ApplicationContextAccessor} or, from the content lifecycle bridge, Studio's raw {@code ApplicationContext}.
     *
     * @param applicationContext Studio's Spring context, never null.
     * @throws IllegalArgumentException when applicationContext is null.
     */
    StudioBeans(def applicationContext) {
        if (applicationContext == null) {
            throw new IllegalArgumentException('applicationContext is required')
        }
        this.applicationContext = applicationContext
    }

    /**
     * Returns Studio's JDBC pool, which also serves the plugin schema.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code dataSource}.
     */
    DataSource getDataSource() {
        return (DataSource) requireBean('dataSource')
    }

    /**
     * Returns Studio's v2 content service.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code contentService}.
     */
    org.craftercms.studio.api.v2.service.content.ContentService getContentService() {
        return (org.craftercms.studio.api.v2.service.content.ContentService) requireBean('contentService')
    }

    /**
     * Returns Studio's v1 content service, for the folder and move operations v2 does not offer and for the existence
     * check, which unlike v2 needs no {@code content_read}.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code cstudioContentService}.
     */
    org.craftercms.studio.api.v1.service.content.ContentService getLegacyContentService() {
        return (org.craftercms.studio.api.v1.service.content.ContentService) requireBean('cstudioContentService')
    }

    /**
     * Returns Studio's v2 configuration service.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code configurationService}.
     */
    ConfigurationService getConfigurationService() {
        return (ConfigurationService) requireBean('configurationService')
    }

    /**
     * Returns Studio's v1 security service, the only one that resolves a user's permissions on a path.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code cstudioSecurityService}.
     */
    SecurityService getLegacySecurityService() {
        return (SecurityService) requireBean('cstudioSecurityService')
    }

    /**
     * Returns Studio's v2 user service.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code userService}.
     */
    UserService getUserService() {
        return (UserService) requireBean('userService')
    }

    /**
     * Looks up Studio's internal user service, which reads users without checking the signed-in user's permissions.
     * Unlike every other bean it may be missing, because whether the plugin reads other users' data this way is still
     * open and the notification email only falls back to it.
     *
     * @return the internal user service, null when Studio does not provide it.
     */
    UserServiceInternal getUserServiceInternal() {
        if (!resolvedBeans.containsKey('userServiceInternal')) {
            def bean = null
            try {
                bean = lookup('userServiceInternal')
            } catch (BeansException ignored) {
                // A missing bean is reported as null, see the doc above.
            }
            resolvedBeans.userServiceInternal = bean
        }
        return (UserServiceInternal) resolvedBeans.userServiceInternal
    }

    /**
     * Returns Studio's v2 publish service.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code publishService}.
     */
    PublishService getPublishService() {
        return (PublishService) requireBean('publishService')
    }

    /**
     * Returns Studio's v2 workflow service, which publishes content.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code studio.workflowService}.
     */
    WorkflowService getWorkflowService() {
        return (WorkflowService) requireBean('studio.workflowService')
    }

    /**
     * Returns Studio's configuration properties from {@code studio-config.yaml} and its overrides.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code studioConfiguration}.
     */
    StudioConfiguration getStudioConfiguration() {
        return (StudioConfiguration) requireBean('studioConfiguration')
    }

    /**
     * Returns Studio's mail sender for SMTP with authentication.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code mailSender}.
     */
    JavaMailSender getMailSender() {
        return (JavaMailSender) requireBean('mailSender')
    }

    /**
     * Returns Studio's mail sender for SMTP without authentication.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code mailSenderNoAuth}.
     */
    JavaMailSender getMailSenderNoAuth() {
        return (JavaMailSender) requireBean('mailSenderNoAuth')
    }

    /**
     * Returns Studio's v1 services configuration of a site, with its authoring URL.
     *
     * @return the bean, never null.
     * @throws IllegalStateException when Studio does not provide {@code cstudioServicesConfig}.
     */
    ServicesConfig getServicesConfig() {
        return (ServicesConfig) requireBean('cstudioServicesConfig')
    }

    /**
     * Returns a bean the plugin cannot work without, looking it up on the first call.
     *
     * @param beanName the bean name in Studio 4.7.2.
     * @return the bean, never null.
     * @throws IllegalStateException naming the bean when Studio does not provide it.
     */
    private Object requireBean(String beanName) {
        def bean = resolvedBeans[beanName]
        if (bean != null) {
            return bean
        }
        try {
            bean = lookup(beanName)
        } catch (BeansException e) {
            throw missingBean(beanName, e)
        }
        // With studio.scripting.restrictBeans enabled, the binding answers a bean it does not allow with null.
        if (bean == null) {
            throw missingBean(beanName, null)
        }
        resolvedBeans[beanName] = bean
        return bean
    }

    /**
     * Asks Studio's Spring context for a bean through the call its kind of context offers.
     *
     * @param beanName the bean name.
     * @return the bean, null when the script binding withholds it.
     * @throws BeansException when Studio has no such bean.
     */
    private Object lookup(String beanName) {
        if (applicationContext instanceof ApplicationContext) {
            return applicationContext.getBean(beanName)
        }
        return applicationContext.get(beanName)
    }

    /**
     * Builds the error for a bean Studio does not provide.
     *
     * @param beanName the bean name.
     * @param cause Studio's failure, null when the bean was withheld.
     * @return the exception to throw.
     */
    private static IllegalStateException missingBean(String beanName, Exception cause) {
        return new IllegalStateException(
            "Studio bean '${beanName}' is not available. If studio.scripting.restrictBeans is enabled, add it to " +
                'studio.scripting.allowedBeans.', cause)
    }
}
