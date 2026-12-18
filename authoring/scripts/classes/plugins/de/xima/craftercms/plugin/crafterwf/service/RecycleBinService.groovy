package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.slf4j.Logger
import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.RecycleBinDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.model.RecycleBinState
import plugins.de.xima.craftercms.plugin.crafterwf.util.RecycleBinPermissionSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.WorkflowBeanLookup

/**
 * Moves sandbox content into the recycle bin under `/recyclebin/{uuid}/` and restores or purges it again, keeping one
 * record per binned item and an audit entry per action.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class RecycleBinService {

    private static final Logger logger = LoggerFactory.getLogger(RecycleBinService)

    private final RecycleBinDao recycleBinDao
    private final WorkflowPackageAttachmentDao attachmentDao
    private final AuditLogService auditLogService
    private final RecycleBinPermissionSupport permissionSupport
    private final def applicationContext

    RecycleBinService(RecycleBinDao recycleBinDao, WorkflowPackageAttachmentDao attachmentDao,
                      AuditLogService auditLogService, def applicationContext) {
        this.recycleBinDao = recycleBinDao
        this.attachmentDao = attachmentDao
        this.auditLogService = auditLogService
        this.applicationContext = applicationContext
        this.permissionSupport = new RecycleBinPermissionSupport(applicationContext)
    }

    /**
     * Tells whether the signed-in user may open the recycle bin.
     *
     * @param siteId the site of the recycle bin.
     * @param currentUser the user to check, required.
     * @return the answer under {@code allowed}.
     * @throws IllegalArgumentException when currentUser is null.
     */
    Map canAccess(String siteId, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        return [allowed: permissionSupport.canAccessRecycleBin(siteId, currentUser)]
    }

    /**
     * Lists recycle bin entries in one state, paged, sorted and optionally filtered by a search term.
     *
     * @param siteId the site of the recycle bin.
     * @param currentUser the user who opens the recycle bin, required.
     * @param state the state of the listed entries, one of {@link RecycleBinState}.
     * @param page the 1-based page, defaults to 1.
     * @param pageSize the entries per page, defaults to 10.
     * @param sortBy the field to sort by, defaults to {@code binnedOn}.
     * @param sortOrder {@code asc} or {@code desc}, defaults to {@code desc}.
     * @param q a search term, may be null.
     * @return the entries under {@code items} with {@code total}, {@code page}, {@code pageSize} and {@code totalPages}.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws SecurityException when the user may not open the recycle bin.
     */
    Map listItems(String siteId, CurrentUser currentUser, String state = RecycleBinState.BINNED,
                  Integer page = 1, Integer pageSize = 10, String sortBy = 'binnedOn',
                  String sortOrder = 'desc', String q = null) {
        requireCurrentUser(currentUser)
        permissionSupport.requireRecycleBinAccess(siteId, currentUser)
        def result = recycleBinDao.listPaged(
            siteId,
            state,
            page ?: 1,
            pageSize ?: 10,
            sortBy ?: 'binnedOn',
            sortOrder ?: 'desc',
            q
        )
        return [
            items      : result.items.collect { toDto(it) },
            total      : result.total,
            page       : result.page,
            pageSize   : result.pageSize,
            totalPages : result.totalPages
        ]
    }

    /**
     * Moves content items into the recycle bin one by one, so a failing item does not stop the others.
     *
     * @param siteId the site the content belongs to.
     * @param paths the content paths, blank entries ignored.
     * @param currentUser the user who bins the items, required.
     * @return the binned items under {@code items} and the failed paths with their reason under {@code errors}.
     * @throws IllegalArgumentException when currentUser is null or no path is given.
     * @throws SecurityException when the user may not open the recycle bin.
     * @throws IllegalStateException when no item could be binned, with the reason of the first failure.
     */
    Map binPaths(String siteId, List<String> paths, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        permissionSupport.requireRecycleBinAccess(siteId, currentUser)
        def normalized = normalizePaths(paths)
        if (!normalized) {
            throw new IllegalArgumentException('At least one content path is required')
        }
        ensureRecycleBinRoot(siteId)
        def results = []
        def errors = []
        normalized.each { originalPath ->
            try {
                results << binSinglePath(siteId, originalPath, currentUser)
            } catch (Exception e) {
                logger.warn('[crafterwf] Failed to recycle an item site={}: {}', siteId, e.class.simpleName)
                errors << [path: originalPath, message: e.message ?: 'Unable to recycle item']
            }
        }
        if (!results && errors) {
            throw new IllegalStateException(errors[0].message)
        }
        return [items: results, errors: errors]
    }

    /**
     * Tells whether restoring an entry would overwrite content that now exists at its original path.
     *
     * @param siteId the site of the entry.
     * @param id the recycle bin entry.
     * @param currentUser the user who wants to restore the entry, required.
     * @return {@code collision}, {@code originalPath} and, on a collision, {@code existingPath}.
     * @throws IllegalArgumentException when currentUser is null or the entry does not exist.
     * @throws SecurityException when the user may not open the recycle bin.
     * @throws IllegalStateException when the entry is not binned.
     */
    Map checkRestore(String siteId, String id, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        permissionSupport.requireRecycleBinAccess(siteId, currentUser)
        def row = requireBinnedItem(siteId, id)
        def collision = contentExists(siteId, row.originalPath)
        return [
            collision    : collision,
            originalPath : row.originalPath,
            existingPath : collision ? row.originalPath : null
        ]
    }

    /**
     * Moves a binned item back to its original path and records who restored it.
     *
     * @param siteId the site of the item.
     * @param id the recycle bin entry.
     * @param currentUser the user who restores the entry, required.
     * @param confirmCollision true to restore over content that now exists at the original path.
     * @return the updated entry under {@code item}.
     * @throws IllegalArgumentException when currentUser is null, before anything moves.
     * @throws SecurityException when the user may not open the recycle bin.
     * @throws IllegalStateException when the original path is taken without confirmation or the binned content is gone.
     */
    Map restoreItem(String siteId, String id, CurrentUser currentUser, boolean confirmCollision = false) {
        requireCurrentUser(currentUser)
        permissionSupport.requireRecycleBinAccess(siteId, currentUser)
        def row = requireBinnedItem(siteId, id)
        if (contentExists(siteId, row.originalPath) && !confirmCollision) {
            throw new IllegalStateException(
                "Path already exists: ${row.originalPath}. Confirm collision to restore."
            )
        }
        if (!contentExists(siteId, row.binPath)) {
            throw new IllegalStateException("Binned content no longer exists at ${row.binPath}")
        }
        moveContent(siteId, row.binPath, row.originalPath)
        recycleBinDao.markRestored(siteId, id, currentUser.id, currentUser.username)
        auditLogService.record(
            siteId, currentUser, AuditOperation.RECYCLE_BIN_ITEM_RESTORED,
            AuditTargetType.CONTENT, row.originalPath, "Restored from ${row.binPath}"
        )
        def updated = recycleBinDao.findById(siteId, id)
        return [item: toDto(updated)]
    }

    /**
     * Deletes a binned item for good and records who purged it.
     *
     * @param siteId the site of the item.
     * @param id the recycle bin entry.
     * @param currentUser the user who purges the entry, required.
     * @return the updated entry under {@code item}.
     * @throws IllegalArgumentException when currentUser is null, before anything is deleted.
     * @throws SecurityException when the user may not open the recycle bin or delete the binned content.
     */
    Map purgeItem(String siteId, String id, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        permissionSupport.requireRecycleBinAccess(siteId, currentUser)
        def row = requireBinnedItem(siteId, id)
        permissionSupport.requireBinContent(siteId, currentUser, row.binPath)
        if (contentExists(siteId, row.binPath)) {
            deleteContent(siteId, row.binPath)
        }
        recycleBinDao.markPurged(siteId, id, currentUser.id, currentUser.username)
        auditLogService.record(
            siteId, currentUser, AuditOperation.RECYCLE_BIN_ITEM_PURGED,
            AuditTargetType.CONTENT, row.originalPath, "Permanently deleted from ${row.binPath}"
        )
        def updated = recycleBinDao.findById(siteId, id)
        return [item: toDto(updated)]
    }

    /**
     * Rejects a recycle bin request without the signed-in user, checked before any content changes, because the entry
     * and the audit log cannot be written without it.
     *
     * @param currentUser the user to check.
     * @throws IllegalArgumentException when currentUser is null.
     */
    private static void requireCurrentUser(CurrentUser currentUser) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
    }

    /**
     * Moves one content item into its own folder under the recycle bin root, stores the entry with the item's metadata,
     * drops the item from package attachments and records the action.
     *
     * @param siteId the site of the content.
     * @param originalPath the normalized content path.
     * @param currentUser the user who bins the item.
     * @return the stored entry.
     * @throws IllegalArgumentException when the path lies in the recycle bin or the content does not exist.
     * @throws IllegalStateException when the item is already binned.
     * @throws SecurityException when the user may not bin the item.
     */
    private Map binSinglePath(String siteId, String originalPath, CurrentUser currentUser) {
        if (originalPath.startsWith(RecycleBinPermissionSupport.RECYCLE_BIN_ROOT + '/')) {
            throw new IllegalArgumentException('Item is already in the recycle bin')
        }
        if (recycleBinDao.findActiveByOriginalPath(siteId, originalPath)) {
            throw new IllegalStateException("Item is already in the recycle bin: ${originalPath}")
        }
        permissionSupport.requireBinContent(siteId, currentUser, originalPath)
        if (!contentExists(siteId, originalPath)) {
            throw new IllegalArgumentException("Content not found: ${originalPath}")
        }
        def metadata = readContentMetadata(siteId, originalPath)
        def binId = UUID.randomUUID().toString()
        def binPath = "${RecycleBinPermissionSupport.RECYCLE_BIN_ROOT}/${binId}${originalPath}".toString()
        ensureBinUuidFolder(siteId, binId)
        moveContent(siteId, originalPath, binPath)
        def row = recycleBinDao.insert([
            id                    : binId,
            siteId                : siteId,
            binPath               : binPath,
            internalName          : metadata.internalName,
            originalPath          : originalPath,
            originalLastModifier  : metadata.lastModifier,
            originalModifiedOn    : metadata.modifiedOn,
            originalCreatedOn     : metadata.createdOn,
            originalCreatedBy     : metadata.createdBy,
            originalSandboxState  : metadata.sandboxState,
            state                 : RecycleBinState.BINNED,
            binnedOn              : new Date(),
            binnedByUserId        : currentUser.id,
            binnedByUsername      : currentUser.username
        ])
        attachmentDao.deleteContentRefsByPath(siteId, originalPath)
        auditLogService.record(
            siteId, currentUser, AuditOperation.RECYCLE_BIN_ITEM_BINNED,
            AuditTargetType.CONTENT, originalPath, "Moved to ${binPath}"
        )
        return toDto(row)
    }

    private Map requireBinnedItem(String siteId, String id) {
        def row = recycleBinDao.findById(siteId, id?.trim())
        if (!row) {
            throw new IllegalArgumentException('Recycle bin item not found')
        }
        if (row.state != RecycleBinState.BINNED) {
            throw new IllegalStateException("Item is not in binned state (state=${row.state})")
        }
        return row
    }

    private static List<String> normalizePaths(List<String> paths) {
        if (!paths) {
            return []
        }
        def seen = [] as LinkedHashSet
        paths.each { raw ->
            def path = RecycleBinPermissionSupport.normalizePath(raw?.toString())
            if (path && !path.startsWith(RecycleBinPermissionSupport.RECYCLE_BIN_ROOT)) {
                seen << path
            }
        }
        return seen.toList()
    }

    private void ensureRecycleBinRoot(String siteId) {
        def legacy = requireLegacyContentService()
        def root = RecycleBinPermissionSupport.RECYCLE_BIN_ROOT
        if (contentExists(siteId, root)) {
            return
        }
        try {
            legacy.createFolder(siteId, '/', 'recyclebin')
        } catch (Exception e) {
            logger.debug('createFolder recyclebin: {}', e.message)
            if (!contentExists(siteId, root)) {
                throw new IllegalStateException('Unable to create /recyclebin folder')
            }
        }
    }

    private void ensureBinUuidFolder(String siteId, String binId) {
        ensureRecycleBinRoot(siteId)
        def uuidPath = "${RecycleBinPermissionSupport.RECYCLE_BIN_ROOT}/${binId}".toString()
        if (contentExists(siteId, uuidPath)) {
            return
        }
        def legacy = requireLegacyContentService()
        try {
            legacy.createFolder(siteId, RecycleBinPermissionSupport.RECYCLE_BIN_ROOT, binId)
        } catch (Exception e) {
            logger.debug('createFolder recycle bin uuid {}: {}', binId, e.message)
            if (!contentExists(siteId, uuidPath)) {
                throw new IllegalStateException("Unable to create recycle bin folder ${uuidPath}")
            }
        }
    }

    private boolean contentExists(String siteId, String path) {
        try {
            def v2 = WorkflowBeanLookup.resolve(applicationContext, 'contentService')
            if (v2?.metaClass?.respondsTo(v2, 'contentExists', String, String)) {
                return v2.contentExists(siteId, path) as boolean
            }
        } catch (Exception ignored) {
        }
        try {
            def legacy = requireLegacyContentService()
            if (legacy.metaClass.respondsTo(legacy, 'contentExists', String, String)) {
                return legacy.contentExists(siteId, path) as boolean
            }
        } catch (Exception ignored) {
        }
        return false
    }

    private void moveContent(String siteId, String fromPath, String toPath) {
        def legacy = requireLegacyContentService()
        if (!legacy.metaClass.respondsTo(legacy, 'moveContent', String, String, String)) {
            throw new IllegalStateException('Studio content move is not available')
        }
        def result = legacy.moveContent(siteId, fromPath, toPath)
        if (!result) {
            throw new IllegalStateException("Failed to move ${fromPath} to ${toPath}")
        }
    }

    private void deleteContent(String siteId, String path) {
        def v2 = WorkflowBeanLookup.resolve(applicationContext, 'contentService')
        if (v2?.metaClass?.respondsTo(v2, 'deleteContent', String, String, String)) {
            v2.deleteContent(siteId, path, 'Permanently deleted from recycle bin')
            return
        }
        def legacy = requireLegacyContentService()
        if (legacy.metaClass.respondsTo(legacy, 'deleteContent', String, String, String)) {
            legacy.deleteContent(siteId, path, 'Permanently deleted from recycle bin')
            return
        }
        throw new IllegalStateException('Studio content delete is not available')
    }

    /**
     * Reads what the recycle bin keeps about a content item before it moves, falling back to the path's last segment as
     * name when Studio cannot provide the item.
     *
     * @param siteId the site of the item.
     * @param path the content path.
     * @return the metadata, with null for every value Studio does not provide.
     */
    private Map readContentMetadata(String siteId, String path) {
        def metadata = [
            internalName  : path.substring(path.lastIndexOf('/') + 1),
            lastModifier  : null,
            modifiedOn    : null,
            createdOn     : null,
            createdBy     : null,
            sandboxState  : null
        ]
        try {
            def legacy = requireLegacyContentService()
            if (!legacy.metaClass.respondsTo(legacy, 'getContent', String, String)) {
                return metadata
            }
            def item = legacy.getContent(siteId, path)
            if (!item) {
                return metadata
            }
            metadata.internalName = item.internalName ?: item.name ?: item.label ?: metadata.internalName
            metadata.lastModifier = item.userLastModifier ?: item.lastModifier ?: item.user ?: item.modifier
            metadata.createdBy = item.userCreate ?: item.userCreator ?: item.creator ?: item.createdBy ?: item.owner
            metadata.modifiedOn = parseDate(item.dateModified ?: item.lastModifiedDate ?: item.modifiedDate)
            metadata.createdOn = parseDate(item.dateCreated ?: item.createdDate ?: item.createDate)
            metadata.sandboxState = resolveSandboxStateSnapshot(item)
        } catch (Exception e) {
            logger.debug('Could not read content metadata: {}', e.class.simpleName)
        }
        return metadata
    }

    private static String resolveSandboxStateSnapshot(def item) {
        if (!item) {
            return null
        }
        def flags = [
            deleted            : item.deleted,
            systemProcessing   : item.systemProcessing,
            locked             : item.locked,
            disabled           : item.disabled,
            submittedToLive    : item.submittedToLive,
            submittedToStaging : item.submittedToStaging,
            submitted          : item.submitted,
            scheduled          : item.scheduled,
            new                : item.new,
            modified           : item.modified,
            publishing         : item.publishing,
            staged             : item.staged,
            live               : item.live
        ]
        def active = flags.find { key, value -> value == true || value?.toString() == 'true' }
        if (active) {
            return active.key.toString()
        }
        if (item.state) {
            return item.state.toString()
        }
        return 'unpublished'
    }

    private static Date parseDate(value) {
        if (!value) {
            return null
        }
        if (value instanceof Date) {
            return value
        }
        try {
            return javax.xml.bind.DatatypeConverter.parseDateTime(value.toString()).time
        } catch (Exception ignored) {
        }
        return null
    }

    private def requireLegacyContentService() {
        def service = WorkflowBeanLookup.resolve(applicationContext, 'cstudioContentService')
        if (!service) {
            throw new IllegalStateException('cstudioContentService bean is not available')
        }
        return service
    }

    private static Map toDto(Map row) {
        return [
            id                    : row.id,
            siteId                : row.siteId,
            binPath               : row.binPath,
            internalName          : row.internalName,
            originalPath          : row.originalPath,
            originalLastModifier  : row.originalLastModifier,
            originalModifiedOn    : row.originalModifiedOn,
            originalCreatedOn     : row.originalCreatedOn,
            originalCreatedBy     : row.originalCreatedBy,
            originalSandboxState  : row.originalSandboxState,
            state                 : row.state,
            binnedOn              : row.binnedOn,
            binnedByUserId        : row.binnedByUserId,
            binnedByUsername      : row.binnedByUsername,
            restoredOn            : row.restoredOn,
            restoredByUserId      : row.restoredByUserId,
            restoredByUsername    : row.restoredByUsername,
            purgedOn              : row.purgedOn,
            purgedByUserId        : row.purgedByUserId,
            purgedByUsername      : row.purgedByUsername
        ]
    }
}
