package plugins.org.rd.plugin.crafterwf.model

/**
 * Static asset categories a package builder rule can narrow to, each a pattern on the MIME type of an item.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.12
 */
class AssetCategory {

    /**
     * Category key to MIME type pattern, in the order the editor form offers them.
     *
     * Configurations store the key, never the pattern, so entries can be added here without touching what is
     * saved. Studio derives the MIME type from the file extension alone, so a file whose extension it does not
     * know counts as {@code application/octet-stream} and falls under no category.
     */
    private static final Map<String, String> MIME_PATTERNS = [
        'image'   : '^image/.*$',
        'video'   : '^video/.*$',
        'audio'   : '^audio/.*$',
        'document': '^application/(pdf|rtf|vnd\\.ms-word.*|vnd\\.ms-excel.*|vnd\\.ms-powerpoint.*|' +
            'vnd\\.openxmlformats-officedocument\\..*|vnd\\.oasis\\.opendocument\\..*)$'
    ].asImmutable()

    /** Pattern behind "any static asset", the union of the categories, built from the same map so there is one source. */
    private static final String ANY_PATTERN =
        MIME_PATTERNS.values().collect { '(?:' + it + ')' }.join('|')

    static boolean isKnown(String category) {
        return MIME_PATTERNS.containsKey(category?.trim())
    }

    /**
     * MIME type pattern of a category, or of all of them together.
     *
     * @param category the stored key, empty or null meaning any static asset.
     * @return the pattern of the category, the union pattern when no category is given, or null for an unknown key.
     */
    static String mimePattern(String category) {
        def key = category?.trim()
        if (!key) {
            return ANY_PATTERN
        }
        return MIME_PATTERNS[key]
    }

    static List<String> keys() {
        return MIME_PATTERNS.keySet().toList()
    }
}
