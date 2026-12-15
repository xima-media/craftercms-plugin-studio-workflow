package plugins.de.xima.craftercms.plugin.crafterwf.util

/**
 * Name an attached content item is shown under, for every path that puts content into a package.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class AttachmentDisplayName {

    /**
     * Cleans a display name and falls back to the last segment of the path when none is usable.
     *
     * @param displayName the name the caller offers, blank and the strings "undefined" and "null" counting as none.
     * @param contentPath the content path the fallback is derived from, its "/index.xml" or "/index.html" segment
     *        dropped so a page reads as its folder.
     * @return the name to store, never blank.
     */
    static String normalize(String displayName, String contentPath) {
        def name = displayName?.trim()
        if (!name || name.equalsIgnoreCase('undefined') || name.equalsIgnoreCase('null')) {
            name = null
        }
        if (!name && contentPath) {
            def segments = contentPath.tokenize('/')
            if (segments && segments.last() in ['index.xml', 'index.html']) {
                segments = segments[0..-2]
            }
            name = segments ? segments.last() : contentPath
        }
        return name ?: 'Attachment'
    }
}
