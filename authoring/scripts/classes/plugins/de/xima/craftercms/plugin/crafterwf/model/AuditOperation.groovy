package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * Operations the plugin records in its audit log, as stored in {@code wf_audit_log.operation}.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class AuditOperation {

    /** A package was created, by a user or by enrolling content. */
    static final String PACKAGE_CREATED = 'package_created'
    /** A package was moved to another step. */
    static final String PACKAGE_STEP_CHANGED = 'package_step_changed'
    /** The automatic action of a step ran for a package, successfully or not. */
    static final String PACKAGE_STEP_ACTION = 'package_step_action'
    /** A field of a package or its attached content changed. */
    static final String PACKAGE_MODIFIED = 'package_modified'
    /** A package was removed with its dependent data, the note keeps its title. */
    static final String PACKAGE_REMOVED = 'package_removed'
    /** Content was moved to the recycle bin. */
    static final String RECYCLE_BIN_ITEM_BINNED = 'recycle_bin_item_binned'
    /** Content was restored from the recycle bin. */
    static final String RECYCLE_BIN_ITEM_RESTORED = 'recycle_bin_item_restored'
    /** Content was deleted from the recycle bin for good. */
    static final String RECYCLE_BIN_ITEM_PURGED = 'recycle_bin_item_purged'

    /** Every operation, in the spelling stored and accepted as filter by the API. */
    static final List<String> VALUES = [
        PACKAGE_CREATED, PACKAGE_STEP_CHANGED, PACKAGE_STEP_ACTION, PACKAGE_MODIFIED, PACKAGE_REMOVED,
        RECYCLE_BIN_ITEM_BINNED, RECYCLE_BIN_ITEM_RESTORED, RECYCLE_BIN_ITEM_PURGED
    ].asImmutable()
}
