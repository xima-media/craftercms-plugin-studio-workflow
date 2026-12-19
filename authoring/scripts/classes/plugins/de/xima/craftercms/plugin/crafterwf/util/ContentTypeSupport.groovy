package plugins.de.xima.craftercms.plugin.crafterwf.util

import org.craftercms.studio.api.v2.service.content.ContentService
import org.slf4j.Logger
import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowDefinitionService

/**
 * Resolves the content type of a content path from the stored content XML or else from the path itself.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class ContentTypeSupport {

    private static final Logger logger = LoggerFactory.getLogger(ContentTypeSupport)

    private final ContentService contentService

    ContentTypeSupport(ContentService contentService) {
        this.contentService = contentService
    }

    static boolean isUnknownPlaceholder(String contentType) {
        def value = contentType?.trim()
        return value in ['/page/unknown', '/component/unknown']
    }

    /**
     * Resolves the content type of a content path: static assets by their folder, other items by the
     * {@code content-type} element of their XML and, when that is missing, by the folder they live in, which yields only
     * an unknown placeholder for pages and components.
     *
     * @param siteId the site of the content, null or blank yields null.
     * @param contentPath the content path, null or blank yields null.
     * @return the content type, null when nothing tells it.
     */
    String resolveContentType(String siteId, String contentPath) {
        if (!siteId?.trim() || !contentPath?.trim()) {
            return null
        }
        def path = contentPath.trim()
        if (path.startsWith('/static-assets/')) {
            return '/asset/static'
        }
        def fromXml = resolveFromContentXml(siteId, path)
        if (fromXml) {
            return fromXml
        }
        return inferFromPath(path)
    }

    private String resolveFromContentXml(String siteId, String contentPath) {
        if (!contentPath?.trim()?.endsWith('.xml')) {
            return null
        }
        def text = readContentXmlText(siteId, contentPath.trim())
        if (!text?.trim()) {
            return null
        }
        def matcher = (text =~ /<content-type>\s*([^<\s]+)\s*<\/content-type>/)
        if (matcher.find()) {
            def type = matcher.group(1).trim()
            if (type && !isUnknownPlaceholder(type)) {
                return type
            }
        }
        return null
    }

    /**
     * Reads the XML of a content item through Studio's content service, also for a user who may not run the existence
     * check, which needs {@code content_read} while reading the resource does not.
     *
     * @param siteId the site of the item.
     * @param path the content path.
     * @return the XML, null when the item does not exist or cannot be read.
     */
    private String readContentXmlText(String siteId, String path) {
        try {
            if (!contentService.contentExists(siteId, path)) {
                return null
            }
        } catch (Exception e) {
            logger.debug('contentExists failed, reading anyway: {}', e.class.simpleName)
        }
        try {
            def resource = contentService.getContentAsResource(siteId, path)
            return WorkflowDefinitionService.readUtf8FromResource(resource, 'getContentAsResource')
        } catch (Exception e) {
            logger.debug('Could not read content xml via getContentAsResource: {}', e.class.simpleName)
            return null
        }
    }

    private static String inferFromPath(String contentPath) {
        if (!contentPath?.contains('/')) {
            return null
        }
        if (contentPath.contains('/site/website/')) {
            return '/page/unknown'
        }
        if (contentPath.contains('/site/components/')) {
            return '/component/unknown'
        }
        return null
    }
}
