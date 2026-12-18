package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * States of a recycle bin entry: binned, restored or purged.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class RecycleBinState {

    /** The content lies in the recycle bin and can be restored or purged. */
    static final String BINNED = 'binned'
    /** The content was moved back to its original path, the entry only remains as record. */
    static final String RESTORED = 'restored'
    /** The binned content was deleted for good, the entry only remains as record. */
    static final String PURGED = 'purged'

    /** Every state, in the spelling stored and accepted by the API. */
    static final List<String> VALUES = [BINNED, RESTORED, PURGED].asImmutable()
}
