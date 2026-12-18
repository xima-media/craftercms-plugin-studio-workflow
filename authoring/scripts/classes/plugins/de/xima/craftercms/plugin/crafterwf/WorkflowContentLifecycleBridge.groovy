package plugins.de.xima.craftercms.plugin.crafterwf

import org.slf4j.Logger
import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ServiceUnavailableException

/**
 * Invoked from site content-type controller.groovy scripts on content lifecycle events.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowContentLifecycleBridge {

    private static final Logger logger = LoggerFactory.getLogger(WorkflowContentLifecycleBridge)

    /**
     * Passes a created or edited content item to the plugin's content listeners on behalf of the signed-in user and
     * logs any failure as a warning, so saving the content never fails, and creates no package while the schema is not
     * up to date.
     *
     * @param applicationContext Studio's raw {@code ApplicationContext}.
     * @param site the site ID, the event is skipped when blank.
     * @param path the content path, the event is skipped when blank.
     * @param contentType the content type of the item.
     * @param contentLifecycleOperation Studio's lifecycle operation, skipped unless it creates or updates.
     * @param user the user Studio names in the event, unused because the signed-in user of the request is taken.
     */
    static void handle(def applicationContext, String site, String path, String contentType,
                       def contentLifecycleOperation, def user) {
        if (!site?.trim() || !path?.trim()) {
            return
        }
        def eventType = resolveEventType(contentLifecycleOperation)
        if (!eventType) {
            logger.debug(
                "Skipping workflow lifecycle on {} (operation={})",
                site, contentLifecycleOperation
            )
            return
        }
        logger.info(
            "Workflow lifecycle event: site={} operation={} eventType={} contentType={}",
            site, contentLifecycleOperation, eventType, contentType
        )
        logger.info(
            "[crafterwf] bridge event site={} op={} eventType={} type={}",
            site, contentLifecycleOperation, eventType, contentType
        )
        try {
            def ctx = WorkflowContext.create(applicationContext)
            def currentUser = ctx.studioUserSupport.getCurrentUser()
            def results = ctx.contentEventService.processContentEvent(
                site, eventType, path, contentType, currentUser.id, currentUser.username
            )
            logger.info(
                "Workflow lifecycle processed on {}: {} listener result(s)",
                site, results?.size() ?: 0
            )
        } catch (ServiceUnavailableException e) {
            // An outdated schema is an expected state until an administrator updates it, so no stack trace.
            logger.warn("Workflow content lifecycle skipped on {}: {}", site, e.code)
        } catch (Exception e) {
            logger.warn(
                "Workflow content lifecycle bridge failed on {}",
                site, e
            )
        }
    }

    private static String resolveEventType(def contentLifecycleOperation) {
        if (!contentLifecycleOperation) {
            return null
        }
        def opName = null
        try {
            if (contentLifecycleOperation.metaClass?.respondsTo(contentLifecycleOperation, 'name')) {
                opName = contentLifecycleOperation.name()?.toString()?.trim()?.toUpperCase()
            }
        } catch (Exception ignored) {
        }
        def value = (opName ?: contentLifecycleOperation?.toString()?.trim()?.toUpperCase())
        if (value in ['NEW', 'CREATE', 'CREATED', 'DUPLICATE', 'COPY']) {
            return 'create'
        }
        if (value in ['UPDATE', 'EDIT', 'UPDATED']) {
            return 'edit'
        }
        return null
    }
}
