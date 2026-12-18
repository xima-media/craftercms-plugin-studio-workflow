package plugins.de.xima.craftercms.plugin.crafterwf.util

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

    private final def applicationContext

    RecycleBinPermissionSupport(def applicationContext) {
        this.applicationContext = applicationContext
    }

    /**
     * Checks whether the signed-in user may open the recycle bin, which takes write permission on its root folder.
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
     * Checks whether a user holds one of the given permissions on a path, admins always passing, by asking Studio's
     * permission services in turn until one answers.
     *
     * @param siteId the site of the path.
     * @param currentUser the user to check.
     * @param path the normalized content path.
     * @param permissionNames the permissions of which one suffices.
     * @return true when a service grants one of them, false when none answers, the user is null or any input is blank.
     */
    private boolean hasAnyPermission(String siteId, CurrentUser currentUser, String path, List<String> permissionNames) {
        if (!siteId?.trim() || currentUser == null || !path?.trim()) {
            return false
        }
        if (isSiteOrSystemAdmin(currentUser, siteId)) {
            return true
        }
        def fromHasPermission = resolveFromHasPermission(siteId, currentUser, path, permissionNames)
        if (fromHasPermission != null) {
            return fromHasPermission
        }
        def fromSecurity = resolveFromSecurityServicePermissions(siteId, currentUser, path, permissionNames)
        if (fromSecurity != null) {
            return fromSecurity
        }
        def fromLegacy = resolveFromLegacyPermissions(siteId, currentUser, path, permissionNames)
        if (fromLegacy != null) {
            return fromLegacy
        }
        logger.debug('Could not resolve {}, denying access', permissionNames)
        return false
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
                "Write permission on ${RECYCLE_BIN_ROOT} is required".toString())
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
     * Checks whether a user is system admin or admin of the site, through Studio's security service.
     *
     * @param currentUser the user to check.
     * @param siteId the site.
     * @return true for an admin, false otherwise and when the check fails.
     */
    private boolean isSiteOrSystemAdmin(CurrentUser currentUser, String siteId) {
        def securityService = WorkflowBeanLookup.resolve(applicationContext, 'securityService')
        if (!securityService) {
            return false
        }
        try {
            if (securityService.metaClass.respondsTo(securityService, 'isSystemAdmin', String)) {
                if (securityService.isSystemAdmin(currentUser.username)) {
                    return true
                }
            }
            if (securityService.metaClass.respondsTo(securityService, 'isSiteAdmin', String, String)) {
                return securityService.isSiteAdmin(currentUser.username, siteId) as boolean
            }
        } catch (Exception e) {
            logger.debug('Admin check failed: {}', e.message)
        }
        return false
    }

    /**
     * Asks Studio's security services for the user's permissions on a path.
     *
     * @param siteId the site of the path.
     * @param currentUser the user to check.
     * @param path the normalized content path.
     * @param permissionNames the permissions of which one suffices.
     * @return whether one of them is granted, null when no service could answer.
     */
    private Boolean resolveFromSecurityServicePermissions(String siteId, CurrentUser currentUser, String path,
                                                          List<String> permissionNames) {
        for (def beanName in ['cstudioSecurityService', 'securityService']) {
            def service = WorkflowBeanLookup.resolve(applicationContext, beanName)
            if (!service) {
                continue
            }
            try {
                if (service.metaClass.respondsTo(service, 'getUserPermissions', String, String, String)) {
                    def perms = service.getUserPermissions(siteId, path, currentUser.username)
                    def allowed = permissionGrantAllows(perms, permissionNames)
                    logger.debug('{} getUserPermissions => {}', beanName, allowed)
                    return allowed
                }
            } catch (Exception e) {
                logger.debug('{}.getUserPermissions failed: {}', beanName, e.message)
            }
        }
        return null
    }

    /**
     * Asks Studio's security and permission services whether the user holds one of the permissions on a path.
     *
     * @param siteId the site of the path.
     * @param currentUser the user to check.
     * @param path the normalized content path.
     * @param permissionNames the permissions of which one suffices.
     * @return true when a service grants one of them, null when none does or none could answer.
     */
    private Boolean resolveFromHasPermission(String siteId, CurrentUser currentUser, String path,
                                             List<String> permissionNames) {
        for (def beanName in ['cstudioSecurityService', 'securityService', 'permissionService', 'cstudioPermissionsService']) {
            def service = WorkflowBeanLookup.resolve(applicationContext, beanName)
            if (!service) {
                continue
            }
            for (def permName in permissionNames) {
                try {
                    if (service.metaClass.respondsTo(service, 'hasPermission', String, String, String, String)) {
                        if (service.hasPermission(siteId, path, currentUser.username, permName) as boolean) {
                            return true
                        }
                    }
                } catch (Exception e) {
                    logger.debug('{} hasPermission({}) failed: {}', beanName, permName, e.message)
                }
            }
        }
        return null
    }

    /**
     * Asks Studio's legacy permissions service for the user's permissions on a path, based on the user's site groups.
     *
     * @param siteId the site of the path.
     * @param currentUser the user to check.
     * @param path the normalized content path.
     * @param permissionNames the permissions of which one suffices.
     * @return whether one of them is granted, null when the service is missing or could not answer.
     */
    private Boolean resolveFromLegacyPermissions(String siteId, CurrentUser currentUser, String path,
                                                 List<String> permissionNames) {
        def service = WorkflowBeanLookup.resolve(applicationContext, 'cstudioPermissionsService')
        if (!service) {
            return null
        }
        try {
            def groupSupport = new SiteGroupSupport(applicationContext)
            def groups = groupSupport.getUserGroupNames(currentUser.username, siteId)
            if (service.metaClass.respondsTo(service, 'getPermissions', String, List, List, String)) {
                def perms = service.getPermissions(siteId, [path], groups ?: [], currentUser.username)
                def allowed = permissionGrantAllows(perms, permissionNames)
                return allowed
            }
        } catch (Exception e) {
            logger.debug('cstudioPermissionsService.getPermissions failed: {}', e.message)
        }
        return null
    }

    private static boolean permissionGrantAllows(def permissions, List<String> permissionNames) {
        return permissionGrantAllows(permissions, permissionNames, 0)
    }

    private static boolean permissionGrantAllows(def permissions, List<String> permissionNames, int depth) {
        if (!permissions || depth > 8) {
            return false
        }
        def wanted = permissionNames.collect { it?.toLowerCase() } as Set
        if (permissions instanceof Map) {
            return permissions.values()?.any { value ->
                permissionGrantAllows(value, permissionNames, depth + 1)
            } ?: false
        }
        if (permissions instanceof Collection) {
            return permissions.any { entry ->
                permissionNameMatches(entry, wanted) ||
                    permissionGrantAllows(entry, permissionNames, depth + 1)
            }
        }
        return permissionNameMatches(permissions, wanted)
    }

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
