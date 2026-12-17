package plugins.de.xima.craftercms.plugin.crafterwf.util

/**
 * Resolves the Studio roles of a site exactly as Studio does, from a user's groups through the site's role mapping.
 * Unlike {@link SiteGroupSupport} it has no fallback and throws on a missing bean or a failing call, because an empty
 * role list would silently grant or deny step responsibility.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class SiteRoleSupport {

    private final def applicationContext

    SiteRoleSupport(def applicationContext) {
        this.applicationContext = applicationContext
    }

    /**
     * Lists the roles the signed-in user has in a site, all roles of the site's role mapping for a system admin, through
     * the one Studio call that needs no `read_users` permission, since it never looks up another user.
     *
     * @param siteId the site whose role mapping applies.
     * @return the trimmed role names in Studio's order, empty when no group of the user is mapped.
     * @throws IllegalStateException when Studio's {@code userService} bean is not available.
     */
    List<String> getCurrentUserRoleNames(String siteId) {
        def roles = requireBean('userService').getCurrentUserSiteRoles(siteId)
        return (roles ?: []).collect { it?.toString()?.trim() }.findAll { it }
    }

    /**
     * Lists every role the site's role mapping assigns to any group.
     *
     * @param siteId the site whose role mapping is read.
     * @return the role names, each once and sorted alphabetically.
     * @throws IllegalStateException when Studio's {@code configurationService} bean is not available.
     */
    List<String> getSiteRoleNames(String siteId) {
        Map mappings = requireBean('configurationService').getRoleMappings(siteId) ?: [:]
        return toRoleNames(mappings.values().flatten()).unique().sort()
    }

    /**
     * Looks up a Studio bean that role resolution cannot do without.
     *
     * @param beanName the bean name.
     * @return the bean, never null.
     * @throws IllegalStateException when the bean is not available.
     */
    private def requireBean(String beanName) {
        def bean = WorkflowBeanLookup.resolve(applicationContext, beanName)
        if (bean == null) {
            throw new IllegalStateException("${beanName} bean is not available")
        }
        return bean
    }

    /**
     * Reads the names of Studio's {@code NormalizedRole} records.
     *
     * @param roles the roles, may be null.
     * @return the trimmed, non-blank names in the given order.
     */
    private static List<String> toRoleNames(def roles) {
        return (roles ?: []).collect { it?.name()?.toString()?.trim() }.findAll { it }
    }
}
