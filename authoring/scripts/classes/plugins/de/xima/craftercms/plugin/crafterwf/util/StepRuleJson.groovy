package plugins.de.xima.craftercms.plugin.crafterwf.util

/**
 * Reads the role and content rules of a workflow step and normalizes their modes and value lists.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class StepRuleJson {

    static String normalizeRoleMode(def raw) {
        def mode = raw?.toString()?.trim()?.toLowerCase()
        if (mode in ['include', 'exclude']) {
            return mode
        }
        return 'all'
    }

    static String normalizeContentMode(def raw) {
        def mode = raw?.toString()?.trim()?.toLowerCase()
        if (mode in ['any', 'restricted']) {
            return 'any'
        }
        return 'all'
    }

    /**
     * Reads the role rule from the `roleRule` object of a step.
     *
     * @param step the step of a workflow definition, may be null.
     * @return mode and roles, mode `all` with no roles when the step has no `roleRule` object.
     */
    static Map parseRoleRule(Map step) {
        if (step?.roleRule instanceof Map) {
            return [
                mode : normalizeRoleMode(step.roleRule.mode),
                roles: normalizeRoleList(step.roleRule.roles)
            ]
        }
        return [mode: 'all', roles: []]
    }

    /**
     * Reads the content rule from the `contentRule` object of a step.
     *
     * @param step the step of a workflow definition, may be null.
     * @return mode, path patterns and content types, mode `all` with empty lists when the step has no `contentRule` object.
     */
    static Map parseContentRule(Map step) {
        if (step?.contentRule instanceof Map) {
            return [
                mode        : normalizeContentMode(step.contentRule.mode),
                pathPatterns: normalizeStringList(step.contentRule.pathPatterns),
                contentTypes: normalizeStringList(step.contentRule.contentTypes)
            ]
        }
        return [mode: 'all', pathPatterns: [], contentTypes: []]
    }

    private static List<String> normalizeRoleList(def raw) {
        if (raw instanceof List) {
            return raw.collect { it?.toString()?.trim() }.findAll { it }.unique()
        }
        return []
    }

    private static List<String> normalizeStringList(def raw) {
        if (raw instanceof List) {
            return raw.collect { it?.toString()?.trim() }.findAll { it }.unique()
        }
        return []
    }

    static Map toRoleRuleDto(Map step) {
        def rule = parseRoleRule(step)
        return [
            mode : rule.mode,
            roles: rule.roles
        ]
    }

    static Map toContentRuleDto(Map step) {
        def rule = parseContentRule(step)
        return [
            mode        : rule.mode,
            pathPatterns: rule.pathPatterns,
            contentTypes: rule.contentTypes
        ]
    }
}
