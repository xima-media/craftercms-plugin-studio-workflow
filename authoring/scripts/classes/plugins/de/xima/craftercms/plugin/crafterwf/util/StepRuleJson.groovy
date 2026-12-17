package plugins.de.xima.craftercms.plugin.crafterwf.util

/**
 * Reads the responsible roles and the content rule of a workflow step and normalizes their value lists.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class StepRuleJson {

    static String normalizeContentMode(def raw) {
        def mode = raw?.toString()?.trim()?.toLowerCase()
        if (mode in ['any', 'restricted']) {
            return 'any'
        }
        return 'all'
    }

    /**
     * Reads the Studio roles responsible for a step from its `responsibleRoles` list.
     *
     * @param step the step of a workflow definition, may be null.
     * @return the trimmed names without blanks or duplicates, spelling kept, empty when `responsibleRoles` is no list.
     */
    static List<String> parseResponsibleRoles(Map step) {
        return normalizeStringList(step?.responsibleRoles)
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

    private static List<String> normalizeStringList(def raw) {
        if (raw instanceof List) {
            return raw.collect { it?.toString()?.trim() }.findAll { it }.unique()
        }
        return []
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
