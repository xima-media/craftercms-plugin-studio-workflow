package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * States of a recycle bin entry: binned, restored or purged.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class RecycleBinState {

    static final String BINNED = 'binned'
    static final String RESTORED = 'restored'
    static final String PURGED = 'purged'

    static String normalize(String value) {
        def trimmed = value?.trim()?.toLowerCase()
        if (!trimmed) {
            return BINNED
        }
        switch (trimmed) {
            case BINNED:
            case RESTORED:
            case PURGED:
                return trimmed
            default:
                throw new IllegalArgumentException("Invalid recycle bin state: ${value}")
        }
    }
}
