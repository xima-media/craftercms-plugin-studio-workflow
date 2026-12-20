package plugins.de.xima.craftercms.plugin.crafterwf.util

import org.craftercms.studio.api.v1.service.security.SecurityService
import org.slf4j.Logger
import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode

/**
 * Decides whether a user may open the recycle bin, move content into it or restore content from it.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class RecycleBinPermissionSupport {

    static final String RECYCLE_BIN_ROOT = '/recyclebin'

    /** Crafter Studio permission names (see StudioPermissionsConstants). */
    private static final List<String> WRITE_PERMISSION_NAMES = [
        'content_write',
        'write'
    ]

    private static final List<String> DELETE_PERMISSION_NAMES = [
        'content_delete',
        'delete',
        'content_write'
    ]

    private static final Logger logger = LoggerFactory.getLogger(RecycleBinPermissionSupport)

    private final SecurityService legacySecurityService

    RecycleBinPermissionSupport(SecurityService legacySecurityService) {
        this.legacySecurityService = legacySecurityService
    }

    /**
     * Checks whether the signed-in user may open the recycle bin, which takes a permission named {@code write} or ending in
     * {@code _write} or {@code _delete} on its root folder.
     *
     * @param siteId the site of the recycle bin.
     * @param currentUser the user to check, null is never allowed.
     * @return true when the user may open the recycle bin.
     */
    boolean canAccessRecycleBin(String siteId, CurrentUser currentUser) {
        return hasContentWritePermission(siteId, currentUser, RECYCLE_BIN_ROOT)
    }

    /**
     * Checks whether the signed-in user may move a content item into the recycle bin, which takes access to the
     * recycle bin and delete permission on the item.
     *
     * @param siteId the site of the content.
     * @param currentUser the user to check, null is never allowed.
     * @param contentPath the content path, normalized here.
     * @return true when the user may bin the item.
     */
    boolean canBinContent(String siteId, CurrentUser currentUser, String contentPath) {
        if (!canAccessRecycleBin(siteId, currentUser)) {
            return false
        }
        return hasContentDeletePermission(siteId, currentUser, normalizePath(contentPath))
    }

    /**
     * Checks whether the signed-in user may write a path.
     *
     * @param siteId the site of the path.
     * @param currentUser the user to check, null is never allowed.
     * @param path the content path, normalized here.
     * @return true when the user holds a write permission on the path.
     */
    boolean hasContentWritePermission(String siteId, CurrentUser currentUser, String path) {
        return hasAnyPermission(siteId, currentUser, normalizePath(path), WRITE_PERMISSION_NAMES)
    }

    /**
     * Checks whether the signed-in user may delete a path.
     *
     * @param siteId the site of the path.
     * @param currentUser the user to check, null is never allowed.
     * @param path the content path, normalized here.
     * @return true when the user holds a delete or write permission on the path.
     */
    boolean hasContentDeletePermission(String siteId, CurrentUser currentUser, String path) {
        return hasAnyPermission(siteId, currentUser, normalizePath(path), DELETE_PERMISSION_NAMES)
    }

    /**
     * Checks whether a user holds one of the given permissions on a path, as Studio's v1 security service resolves them
     * from the site's and the global permission mappings. Any permission ending in {@code _write} or {@code _delete}
     * counts as well.
     *
     * @param siteId the site of the path.
     * @param currentUser the user to check.
     * @param path the normalized content path.
     * @param permissionNames the permissions of which one suffices.
     * @return true when one of them is granted, false when none is, the call fails, the user is null or any input is blank.
     */
    private boolean hasAnyPermission(String siteId, CurrentUser currentUser, String path, List<String> permissionNames) {
        if (!siteId?.trim() || currentUser == null || !path?.trim()) {
            return false
        }
        try {
            def permissions = legacySecurityService.getUserPermissions(siteId, path, currentUser.username)
            def wanted = permissionNames.collect { it.toLowerCase() } as Set
            return (permissions ?: []).any { permissionNameMatches(it, wanted) }
        } catch (Exception e) {
            logger.debug('getUserPermissions failed, denying access: {}', e.class.simpleName)
            return false
        }
    }

    /**
     * Rejects a signed-in user who may not open the recycle bin.
     *
     * @param siteId the site of the recycle bin.
     * @param currentUser the user to check, null is never allowed.
     * @throws AccessDeniedException with {@link ApiErrorCode#RECYCLE_BIN_ACCESS_DENIED} when the user may not open it.
     */
    void requireRecycleBinAccess(String siteId, CurrentUser currentUser) {
        if (!canAccessRecycleBin(siteId, currentUser)) {
            throw new AccessDeniedException(ApiErrorCode.RECYCLE_BIN_ACCESS_DENIED, null,
                "A permission named write or ending in _write or _delete on ${RECYCLE_BIN_ROOT} is required".toString())
        }
    }

    /**
     * Rejects a signed-in user who may not delete a content item, which binning it and purging its binned copy both take.
     *
     * @param siteId the site of the content.
     * @param currentUser the user to check, null is never allowed.
     * @param contentPath the content path, returned as it is in {@code params.path}.
     * @throws AccessDeniedException with {@link ApiErrorCode#RECYCLE_BIN_CONTENT_DENIED} when the user may not delete it.
     */
    void requireBinContent(String siteId, CurrentUser currentUser, String contentPath) {
        if (!canBinContent(siteId, currentUser, contentPath)) {
            throw new AccessDeniedException(ApiErrorCode.RECYCLE_BIN_CONTENT_DENIED, [path: contentPath],
                'Delete permission on the content is required')
        }
    }

    /**
     * Checks a permission name Studio granted against the wanted ones.
     *
     * @param entry the granted permission, may be null.
     * @param wanted the wanted permission names in lower case.
     * @return true when the name is wanted or ends in {@code _write} or {@code _delete}.
     */
    private static boolean permissionNameMatches(def entry, Set<String> wanted) {
        def name = entry?.toString()?.trim()?.toLowerCase()
        if (!name) {
            return false
        }
        return wanted.contains(name) || name.endsWith('_write') || name.endsWith('_delete')
    }

    static String normalizePath(String path) {
        def trimmed = path?.trim()
        if (!trimmed) {
            return ''
        }
        return trimmed.startsWith('/') ? trimmed : "/${trimmed}"
    }
}
