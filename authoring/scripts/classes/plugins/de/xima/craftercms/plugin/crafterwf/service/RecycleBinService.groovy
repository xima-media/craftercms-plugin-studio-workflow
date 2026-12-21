package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.studio.api.v2.service.content.ContentService
import org.slf4j.Logger
import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.RecycleBinDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.model.RecycleBinState
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ConflictException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import plugins.de.xima.craftercms.plugin.crafterwf.util.RecycleBinPermissionSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport

/**
 * Moves sandbox content into the recycle bin under `/recyclebin/{uuid}/` and restores or purges it again, keeping one
 * record per binned item and an audit entry per action.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class RecycleBinService {

    /** Upper bound of {@code pageSize} in {@link #listItems}, so a list request cannot read the whole table. */
    static final int MAX_PAGE_SIZE = 100

    private static final List<String> SORT_ORDERS = ['asc', 'desc'].asImmutable()

    private static final Logger logger = LoggerFactory.getLogger(RecycleBinService)

    private final RecycleBinDao recycleBinDao
    private final WorkflowPackageAttachmentDao attachmentDao
    private final AuditLogService auditLogService
    private final ContentService contentService
    private final org.craftercms.studio.api.v1.service.content.ContentService legacyContentService
    private final RecycleBinPermissionSupport permissionSupport
    private final StudioUserSupport studioUserSupport

    /**
     * Takes the plugin's storage and the Studio services that move, check and delete the content.
     *
     * @param recycleBinDao the recycle bin records.
     * @param attachmentDao the package attachments, from which binned content is dropped.
     * @param auditLogService the audit log every action is recorded in.
     * @param contentService Studio's v2 content service, which deletes content.
     * @param legacyContentService Studio's v1 content service, which checks, creates folders and moves content.
     * @param permissionSupport decides who may use the recycle bin and bin an item.
     * @param studioUserSupport resolves the users an entry names to persons.
     */
    RecycleBinService(RecycleBinDao recycleBinDao, WorkflowPackageAttachmentDao attachmentDao,
                      AuditLogService auditLogService, ContentService contentService,
                      org.craftercms.studio.api.v1.service.content.ContentService legacyContentService,
                      RecycleBinPermissionSupport permissionSupport, StudioUserSupport studioUserSupport) {
        this.recycleBinDao = recycleBinDao
        this.attachmentDao = attachmentDao
        this.auditLogService = auditLogService
        this.contentService = contentService
        this.legacyContentService = legacyContentService
        this.permissionSupport = permissionSupport
        this.studioUserSupport = studioUserSupport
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
        CurrentUser.require(currentUser)
        return [allowed: permissionSupport.canAccessRecycleBin(siteId, currentUser)]
    }

    /**
     * Lists recycle bin entries in one state, paged, sorted and optionally filtered by a search term. A sort by user
     * follows the shown name across all pages, see {@link StudioUserSupport#sortByDisplayName}.
     *
     * @param siteId the site of the recycle bin.
     * @param currentUser the user who opens the recycle bin, required.
     * @param state the state of the listed entries, one of {@link RecycleBinState#VALUES}.
     * @param page the 1-based page, at least 1.
     * @param pageSize the entries per page, from 1 to {@link #MAX_PAGE_SIZE}.
     * @param sortBy the field to sort by, a key of {@link RecycleBinDao#SORT_COLUMNS}.
     * @param sortOrder {@code asc} or {@code desc}.
     * @param q a search term, null or blank for no filter.
     * @return the entries under {@code items}, their users resolved once for the page, with {@code total}, {@code page},
     *     {@code pageSize} and {@code totalPages}.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws AccessDeniedException with RECYCLE_BIN_ACCESS_DENIED when the user may not open the recycle bin.
     * @throws InvalidInputException with INVALID_PARAMETER naming the first value outside its allowed range.
     */
    Map listItems(String siteId, CurrentUser currentUser, String state = RecycleBinState.BINNED,
                  int page = 1, int pageSize = 10, String sortBy = 'binnedOn',
                  String sortOrder = 'desc', String q = null) {
        CurrentUser.require(currentUser)
        permissionSupport.requireRecycleBinAccess(siteId, currentUser)
        requireAllowed('state', state, RecycleBinState.VALUES)
        if (page < 1) {
            throw invalid('page', 'page must be at least 1')
        }
        if (pageSize < 1 || pageSize > MAX_PAGE_SIZE) {
            throw invalid('pageSize', "pageSize must be from 1 to ${MAX_PAGE_SIZE}".toString())
        }
        requireAllowed('sortBy', sortBy, RecycleBinDao.SORT_COLUMNS.keySet())
        requireAllowed('sortOrder', sortOrder, SORT_ORDERS)
        List<String> userOrder = null
        Map<String, Map> sortUsers = [:]
        if (sortBy in RecycleBinDao.USER_SORT_FIELDS) {
            def usernames = recycleBinDao.findDistinctUsers(siteId, state, sortBy, q)
            sortUsers = studioUserSupport.resolvePersons(usernames)
            userOrder = StudioUserSupport.sortByDisplayName(usernames, sortUsers)
        }
        def result = recycleBinDao.listPaged(siteId, state, page, pageSize, sortBy, sortOrder, q, userOrder)
        return [
            items      : toDtos(result.items, sortUsers),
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
     * @param paths the content paths, normalized to a leading slash, blank entries ignored and duplicates binned once.
     * @param currentUser the user who bins the items, required.
     * @return the binned items under {@code items}, their users resolved once for the call, the failed paths under
     *     {@code errors} with their code and params.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws AccessDeniedException with RECYCLE_BIN_ACCESS_DENIED when the user may not open the recycle bin.
     * @throws InvalidInputException with MISSING_PARAMETER for {@code paths} when no path is given.
     * @throws ApiException the failure of the first path when no path could be binned, any other exception unchanged.
     */
    Map binPaths(String siteId, List<String> paths, CurrentUser currentUser) {
        CurrentUser.require(currentUser)
        permissionSupport.requireRecycleBinAccess(siteId, currentUser)
        def normalized = normalizePaths(paths)
        if (!normalized) {
            throw new InvalidInputException(ApiErrorCode.MISSING_PARAMETER, [name: 'paths'], 'paths is required')
        }
        def results = []
        def errors = []
        Exception firstFailure = null
        normalized.each { originalPath ->
            try {
                results << binSinglePath(siteId, originalPath, currentUser)
            } catch (ApiException e) {
                firstFailure = firstFailure ?: e
                errors << [path: originalPath, code: e.code, params: e.params]
            } catch (Exception e) {
                firstFailure = firstFailure ?: e
                logger.warn('[crafterwf] Failed to recycle an item site={}: {}', siteId, e.class.simpleName)
                errors << [path: originalPath, code: ApiErrorCode.INTERNAL_ERROR, params: [:]]
            }
        }
        if (!results && firstFailure) {
            throw firstFailure
        }
        return [items: toDtos(results), errors: errors]
    }

    /**
     * Tells whether restoring an entry would overwrite content that now exists at its original path.
     *
     * @param siteId the site of the entry.
     * @param id the recycle bin entry.
     * @param currentUser the user who wants to restore the entry, required.
     * @return {@code collision}, {@code originalPath} and, on a collision, {@code existingPath}.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws AccessDeniedException with RECYCLE_BIN_ACCESS_DENIED when the user may not open the recycle bin.
     * @throws NotFoundException with RECYCLE_BIN_ITEM_NOT_FOUND when the entry does not exist in the site.
     * @throws ConflictException with RECYCLE_BIN_ITEM_NOT_BINNED when the entry was already restored or purged.
     */
    Map checkRestore(String siteId, String id, CurrentUser currentUser) {
        CurrentUser.require(currentUser)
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
     * @throws AccessDeniedException with RECYCLE_BIN_ACCESS_DENIED when the user may not open the recycle bin.
     * @throws NotFoundException with RECYCLE_BIN_ITEM_NOT_FOUND when the entry does not exist in the site.
     * @throws ConflictException with RECYCLE_BIN_ITEM_NOT_BINNED, RESTORE_PATH_TAKEN or BINNED_CONTENT_MISSING.
     */
    Map restoreItem(String siteId, String id, CurrentUser currentUser, boolean confirmCollision = false) {
        CurrentUser.require(currentUser)
        permissionSupport.requireRecycleBinAccess(siteId, currentUser)
        def row = requireBinnedItem(siteId, id)
        if (contentExists(siteId, row.originalPath) && !confirmCollision) {
            throw new ConflictException(ApiErrorCode.RESTORE_PATH_TAKEN, [originalPath: row.originalPath],
                'Content exists at the original path, restoring needs confirmCollision')
        }
        if (!contentExists(siteId, row.binPath)) {
            throw new ConflictException(ApiErrorCode.BINNED_CONTENT_MISSING, [id: row.id],
                'The binned content no longer exists')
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
     * @throws AccessDeniedException with RECYCLE_BIN_ACCESS_DENIED or, for the binned content, RECYCLE_BIN_CONTENT_DENIED.
     * @throws NotFoundException with RECYCLE_BIN_ITEM_NOT_FOUND when the entry does not exist in the site.
     * @throws ConflictException with RECYCLE_BIN_ITEM_NOT_BINNED when the entry was already restored or purged.
     */
    Map purgeItem(String siteId, String id, CurrentUser currentUser) {
        CurrentUser.require(currentUser)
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
     * Moves one content item into its own folder under the recycle bin root, stores the entry named after the last path
     * segment, drops the item from package attachments and records the action.
     *
     * @param siteId the site of the content.
     * @param originalPath the normalized content path.
     * @param currentUser the user who bins the item.
     * @return the stored entry as the DAO returns it.
     * @throws ConflictException with RECYCLE_BIN_ALREADY_BINNED when the path lies in the recycle bin or is binned.
     * @throws AccessDeniedException with RECYCLE_BIN_CONTENT_DENIED when the user may not delete the item.
     * @throws NotFoundException with CONTENT_NOT_FOUND when no content exists at the path.
     */
    private Map binSinglePath(String siteId, String originalPath, CurrentUser currentUser) {
        def root = RecycleBinPermissionSupport.RECYCLE_BIN_ROOT
        if (originalPath == root || originalPath.startsWith(root + '/')
            || recycleBinDao.findActiveByOriginalPath(siteId, originalPath)) {
            throw new ConflictException(ApiErrorCode.RECYCLE_BIN_ALREADY_BINNED, [path: originalPath],
                'The content lies in the recycle bin already')
        }
        permissionSupport.requireBinContent(siteId, currentUser, originalPath)
        if (!contentExists(siteId, originalPath)) {
            throw new NotFoundException(ApiErrorCode.CONTENT_NOT_FOUND, [path: originalPath], 'No content exists at the path')
        }
        def binId = UUID.randomUUID().toString()
        def binPath = "${RecycleBinPermissionSupport.RECYCLE_BIN_ROOT}/${binId}${originalPath}".toString()
        ensureBinUuidFolder(siteId, binId)
        moveContent(siteId, originalPath, binPath)
        def row = recycleBinDao.insert([
            id                    : binId,
            siteId                : siteId,
            binPath               : binPath,
            internalName          : originalPath.substring(originalPath.lastIndexOf('/') + 1),
            originalPath          : originalPath,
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
        return row
    }

    /**
     * Loads an entry that still lies in the recycle bin.
     *
     * @param siteId the site of the entry.
     * @param id the entry's ID, returned as it is in {@code params.id}.
     * @return the entry.
     * @throws NotFoundException with RECYCLE_BIN_ITEM_NOT_FOUND when the entry does not exist in the site.
     * @throws ConflictException with RECYCLE_BIN_ITEM_NOT_BINNED when the entry was already restored or purged.
     */
    private Map requireBinnedItem(String siteId, String id) {
        def row = recycleBinDao.findById(siteId, id)
        if (!row) {
            throw new NotFoundException(ApiErrorCode.RECYCLE_BIN_ITEM_NOT_FOUND, [id: id], 'No recycle bin entry with this ID')
        }
        if (row.state != RecycleBinState.BINNED) {
            throw new ConflictException(ApiErrorCode.RECYCLE_BIN_ITEM_NOT_BINNED, [id: id, state: row.state],
                'The entry is no longer in the recycle bin')
        }
        return row
    }

    /**
     * Normalizes content paths to a leading slash, keeping paths inside the recycle bin so they fail individually.
     *
     * @param paths the paths as given, may be null.
     * @return the non-blank paths in the order given, each once.
     */
    private static List<String> normalizePaths(List<String> paths) {
        def seen = [] as LinkedHashSet<String>
        paths?.each { raw ->
            def path = RecycleBinPermissionSupport.normalizePath(raw?.toString())
            if (path) {
                seen << path
            }
        }
        return seen.toList()
    }

    /**
     * Rejects a list parameter whose value is not one of its allowed values, compared exactly.
     *
     * @param name the parameter name, returned in {@code params.name}.
     * @param value the value given.
     * @param allowed the allowed values.
     * @throws InvalidInputException with INVALID_PARAMETER when the value is not allowed.
     */
    private static void requireAllowed(String name, String value, Collection<String> allowed) {
        if (!(value in allowed)) {
            throw invalid(name, "${name} must be one of ${allowed.join(', ')}".toString())
        }
    }

    /**
     * Builds the failure for a list parameter outside its allowed range.
     *
     * @param name the parameter name, returned in {@code params.name}.
     * @param detail the English detail.
     * @return the exception to throw.
     */
    private static InvalidInputException invalid(String name, String detail) {
        return new InvalidInputException(ApiErrorCode.INVALID_PARAMETER, [name: name], detail)
    }

    /**
     * Creates the recycle bin root folder unless it exists, accepting a failed creation when the folder exists afterwards.
     *
     * @param siteId the site that gets the folder.
     * @throws IllegalStateException when the folder cannot be created.
     */
    private void ensureRecycleBinRoot(String siteId) {
        def root = RecycleBinPermissionSupport.RECYCLE_BIN_ROOT
        if (contentExists(siteId, root)) {
            return
        }
        try {
            legacyContentService.createFolder(siteId, '/', 'recyclebin')
        } catch (Exception e) {
            logger.debug('createFolder recyclebin: {}', e.class.simpleName)
            if (!contentExists(siteId, root)) {
                throw new IllegalStateException('Unable to create /recyclebin folder')
            }
        }
    }

    /**
     * Creates the folder of one recycle bin entry below the root, creating the root first when it is missing.
     *
     * @param siteId the site that gets the folder.
     * @param binId the ID of the entry, which names the folder.
     * @throws IllegalStateException when a folder cannot be created.
     */
    private void ensureBinUuidFolder(String siteId, String binId) {
        ensureRecycleBinRoot(siteId)
        def uuidPath = "${RecycleBinPermissionSupport.RECYCLE_BIN_ROOT}/${binId}".toString()
        if (contentExists(siteId, uuidPath)) {
            return
        }
        try {
            legacyContentService.createFolder(siteId, RecycleBinPermissionSupport.RECYCLE_BIN_ROOT, binId)
        } catch (Exception e) {
            logger.debug('createFolder recycle bin uuid {}: {}', binId, e.class.simpleName)
            if (!contentExists(siteId, uuidPath)) {
                throw new IllegalStateException("Unable to create recycle bin folder ${uuidPath}")
            }
        }
    }

    /**
     * Checks through Studio's v1 content service whether content exists at a path, which unlike v2 needs no
     * {@code content_read}, so a collision is found whatever the user may read.
     *
     * @param siteId the site of the content.
     * @param path the content path.
     * @return true when it exists, false when it does not or the check fails.
     */
    private boolean contentExists(String siteId, String path) {
        try {
            return legacyContentService.contentExists(siteId, path)
        } catch (Exception e) {
            logger.debug('contentExists failed: {}', e.class.simpleName)
            return false
        }
    }

    /**
     * Moves content through Studio's v1 content service, the only one that offers a move.
     *
     * @param siteId the site of the content.
     * @param fromPath the current path.
     * @param toPath the new path.
     * @throws IllegalStateException when Studio reports no result for the move.
     */
    private void moveContent(String siteId, String fromPath, String toPath) {
        def result = legacyContentService.moveContent(siteId, fromPath, toPath)
        if (!result) {
            throw new IllegalStateException("Failed to move ${fromPath} to ${toPath}")
        }
    }

    /**
     * Deletes content for good through Studio's v2 content service.
     *
     * @param siteId the site of the content.
     * @param path the content path.
     */
    private void deleteContent(String siteId, String path) {
        contentService.deleteContent(siteId, path, 'Permanently deleted from recycle bin')
    }

    /**
     * Turns one stored entry into the entry a response carries, see {@link #toDtos}.
     *
     * @param row the stored entry.
     * @return the entry with its users as persons.
     */
    private Map toDto(Map row) {
        return toDtos([row]).first()
    }

    /**
     * Turns stored entries into the entries a response carries, resolving the users they name that are not yet known
     * in one go, without a Studio call when all are known.
     *
     * @param rows the stored entries.
     * @param knownPersons persons the response has already resolved, by trimmed username, empty for none.
     * @return the entries in the same order, each user as a person, null where the entry names none.
     */
    private List<Map> toDtos(List<Map> rows, Map<String, Map> knownPersons = [:]) {
        def usernames = rows.collectMany { row ->
            [row.originalCreatedBy, row.originalLastModifier, row.binnedByUsername, row.restoredByUsername,
             row.purgedByUsername].collect { it as String }
        }
        if (!knownPersons) {
            def persons = studioUserSupport.resolvePersons(usernames)
            return rows.collect { toDto(it, persons) }
        }
        def missing = usernames.findAll { it?.trim() && !knownPersons.containsKey(it.trim()) }
        def persons = missing ? knownPersons + studioUserSupport.resolvePersons(missing) : knownPersons
        return rows.collect { toDto(it, persons) }
    }

    private static Map toDto(Map row, Map<String, Map> persons) {
        return [
            id                    : row.id,
            siteId                : row.siteId,
            binPath               : row.binPath,
            internalName          : row.internalName,
            originalPath          : row.originalPath,
            originalLastModifier  : StudioUserSupport.personOf(persons, row.originalLastModifier),
            originalModifiedOn    : row.originalModifiedOn,
            originalCreatedOn     : row.originalCreatedOn,
            originalCreatedBy     : StudioUserSupport.personOf(persons, row.originalCreatedBy),
            originalSandboxState  : row.originalSandboxState,
            state                 : row.state,
            binnedOn              : row.binnedOn,
            binnedByUserId        : row.binnedByUserId,
            binnedBy              : StudioUserSupport.personOf(persons, row.binnedByUsername),
            restoredOn            : row.restoredOn,
            restoredByUserId      : row.restoredByUserId,
            restoredBy            : StudioUserSupport.personOf(persons, row.restoredByUsername),
            purgedOn              : row.purgedOn,
            purgedByUserId        : row.purgedByUserId,
            purgedBy              : StudioUserSupport.personOf(persons, row.purgedByUsername)
        ]
    }
}
