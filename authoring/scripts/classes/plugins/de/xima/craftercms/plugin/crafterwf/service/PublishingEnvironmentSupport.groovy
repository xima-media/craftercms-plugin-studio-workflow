package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.studio.api.v2.service.publish.PublishService
import org.slf4j.Logger
import org.slf4j.LoggerFactory

/**
 * Resolves the publishing environments of a site from Studio's publish service.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class PublishingEnvironmentSupport {

    private static final Logger logger = LoggerFactory.getLogger(PublishingEnvironmentSupport)

    private final PublishService publishService

    PublishingEnvironmentSupport(PublishService publishService) {
        this.publishService = publishService
    }

    /**
     * Names the live and staging environment of a site from the publishing targets Studio offers, live first. When Studio
     * cannot name them, also for a user without the {@code publish} or {@code content_read} permission, the default is
     * live {@code live} without staging.
     *
     * @param siteId the site whose targets are read.
     * @return {@code live}, {@code staging} (null without staging) and {@code stagingEnabled}.
     */
    Map resolvePublishingEnvironments(String siteId) {
        try {
            def targets = publishService.getAvailablePublishingTargets(siteId) ?: []
            def names = targets.collect { it?.name }.findAll { it }.collect { it.toString() }
            if (!names.isEmpty()) {
                return [
                    live           : names[0],
                    staging        : names.size() > 1 ? names[1] : null,
                    stagingEnabled : names.size() > 1
                ]
            }
        } catch (Exception e) {
            logger.debug('Could not resolve publishing targets from publishService for site {}: {}', siteId, e.class.simpleName)
        }
        return [live: 'live', staging: null, stagingEnabled: false]
    }
}
