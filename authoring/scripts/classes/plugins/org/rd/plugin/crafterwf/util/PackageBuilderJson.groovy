package plugins.org.rd.plugin.crafterwf.util

import java.util.regex.Pattern
import java.util.regex.PatternSyntaxException
import plugins.org.rd.plugin.crafterwf.model.AssetCategory

/**
 * Reads, validates and matches the {@code packageBuilder} block of a workflow definition, the configuration behind
 * the "My unpublished work" dashlet.
 *
 * The block carries two OR-joined rule lists with their own matching: {@code contentTypeFilters} catch content
 * under {@code /site/} by content type, {@code assetFilters} catch uploaded files by MIME category. A workflow
 * without the block takes no part in the package builder.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.12
 */
class PackageBuilderJson {

    /** Path prefix holding the content of a site, the only place a content type rule looks at. */
    static final String CONTENT_PATH_PREFIX = '/site/'

    /** System type of an uploaded file. */
    static final String ASSET_SYSTEM_TYPE = 'asset'

    /**
     * Validates a raw package builder block and returns it with its fields normalized, or null when the workflow
     * does not configure one.
     *
     * @param raw the block as read from the definition or sent by the editor, anything but a filled map counting
     *        as "not configured".
     * @param steps the normalized steps of the same workflow, used to check the target step.
     * @param fieldName field name used in error messages.
     * @return the normalized block with {@code stepId}, {@code titlePrefix}, {@code contentTypeFilters} and
     *         {@code assetFilters}, or null.
     * @throws IllegalArgumentException if the block is started but incomplete.
     */
    static Map normalizePackageBuilder(def raw, List<Map> steps, String fieldName) {
        if (!(raw instanceof Map) || isBlank(raw)) {
            return null
        }
        def stepIds = (steps ?: []).collect { it?.id?.toString()?.trim() }.findAll { it } as Set
        def titlePrefix = raw.titlePrefix?.toString()?.trim() ?: ''
        def stepId = raw.stepId?.toString()?.trim()
        if (!titlePrefix) {
            throw new IllegalArgumentException("${fieldName}: titlePrefix is required")
        }
        if (!stepId || !stepIds.contains(stepId)) {
            throw new IllegalArgumentException("${fieldName}: stepId must reference a workflow step")
        }
        def contentTypeFilters = []
        asList(raw.contentTypeFilters).eachWithIndex { item, index ->
            contentTypeFilters << normalizeContentTypeFilter(item as Map, index, fieldName)
        }
        def assetFilters = []
        asList(raw.assetFilters).eachWithIndex { item, index ->
            assetFilters << normalizeAssetFilter(item as Map, index, fieldName)
        }
        if (!contentTypeFilters && !assetFilters) {
            throw new IllegalArgumentException("${fieldName}: at least one content type or static asset is required")
        }
        return [stepId            : stepId,
                titlePrefix       : titlePrefix,
                contentTypeFilters: contentTypeFilters,
                assetFilters      : assetFilters]
    }

    /**
     * Normalizes one content type rule.
     *
     * @param item the raw rule; an empty contentType stands for every content item.
     * @param index position in the list, used in error messages.
     * @param fieldName field name used in error messages.
     * @return the rule with {@code contentType} and {@code pathRegex}, both defaulted to an empty string.
     * @throws IllegalArgumentException if the pathRegex does not compile.
     */
    private static Map normalizeContentTypeFilter(Map item, int index, String fieldName) {
        def contentType = item.contentType?.toString()?.trim() ?: ''
        return [contentType: contentType,
                pathRegex  : normalizePathRegex(item, index, fieldName, 'contentTypeFilters')]
    }

    /**
     * Normalizes one static asset rule.
     *
     * @param item the raw rule; an empty category stands for any static asset.
     * @param index position in the list, used in error messages.
     * @param fieldName field name used in error messages.
     * @return the rule with {@code category} and {@code pathRegex}, both defaulted to an empty string.
     * @throws IllegalArgumentException if the category is unknown or the pathRegex does not compile.
     */
    private static Map normalizeAssetFilter(Map item, int index, String fieldName) {
        def category = item.category?.toString()?.trim() ?: ''
        if (category && !AssetCategory.isKnown(category)) {
            throw new IllegalArgumentException("${fieldName}.assetFilters[${index}]: unknown static asset category")
        }
        return [category : category,
                pathRegex: normalizePathRegex(item, index, fieldName, 'assetFilters')]
    }

    /**
     * Reads the optional path pattern of a rule and checks that Java can compile it.
     *
     * @param item the raw rule.
     * @param index position in the list, used in error messages.
     * @param fieldName field name used in error messages.
     * @param listName name of the list the rule sits in, used in error messages.
     * @return the trimmed pattern, or an empty string when the rule sets none.
     * @throws IllegalArgumentException if the pattern does not compile.
     */
    private static String normalizePathRegex(Map item, int index, String fieldName, String listName) {
        def pathRegex = item.pathRegex?.toString()?.trim() ?: ''
        if (pathRegex && !PathRegexMatcher.isValidPattern(pathRegex)) {
            throw new IllegalArgumentException(
                "${fieldName}.${listName}[${index}]: pathRegex is not a valid regular expression")
        }
        return pathRegex
    }

    /**
     * Reads a raw package builder block without validating it.
     *
     * @param raw the block as stored in the definition.
     * @return the block with its fields defaulted, or null when the workflow does not configure one.
     */
    static Map toPackageBuilderDto(def raw) {
        if (!(raw instanceof Map) || isBlank(raw)) {
            return null
        }
        return [
            stepId            : raw.stepId?.toString() ?: '',
            titlePrefix       : raw.titlePrefix?.toString() ?: '',
            contentTypeFilters: asList(raw.contentTypeFilters).collect {
                [contentType: it.contentType ?: '', pathRegex: it.pathRegex ?: '']
            },
            assetFilters      : asList(raw.assetFilters).collect {
                [category: it.category ?: '', pathRegex: it.pathRegex ?: '']
            }
        ]
    }

    /**
     * Tells whether a content item is picked up by a package builder configuration.
     *
     * @param config a normalized block, null counting as no match.
     * @param item the item as Studio holds it, with {@code path}, {@code systemType}, {@code contentTypeId} and
     *        {@code mimeType}.
     * @return true if at least one rule of either list matches.
     */
    static boolean matchesAnyRule(Map config, Map item) {
        if (!config || !item) {
            return false
        }
        def path = item.path?.toString()
        def matchesContent = asList(config.contentTypeFilters).any { filter ->
            matchesContentTypeRule(filter, item) && matchesPath(filter, path)
        }
        if (matchesContent) {
            return true
        }
        return asList(config.assetFilters).any { filter ->
            matchesAssetRule(filter, item) && matchesPath(filter, path)
        }
    }

    /**
     * Matches a content type rule: an item under {@code /site/} carrying the configured type, or carrying any type
     * when the rule sets none.
     *
     * Everything below that prefix is content and carries a content type, the level descriptor included. Bounding
     * the rule by path rather than by a list of system types keeps it whole when Studio adds one.
     *
     * @param filter the rule; an empty contentType matches every content item.
     * @param item the item as Studio holds it.
     * @return true if the item is content this rule catches.
     */
    private static boolean matchesContentTypeRule(Map filter, Map item) {
        def path = item.path?.toString()
        if (!path?.startsWith(CONTENT_PATH_PREFIX)) {
            return false
        }
        def contentTypeId = item.contentTypeId?.toString()?.trim()
        def configuredType = filter.contentType?.toString()?.trim()
        if (configuredType) {
            return configuredType == contentTypeId
        }
        return contentTypeId as boolean
    }

    /**
     * Matches a static asset rule: an uploaded file whose MIME type falls under the category of the rule, or under
     * any category when the rule sets none.
     *
     * @param filter the rule; an empty category matches any category.
     * @param item the item as Studio holds it.
     * @return true if the item is an uploaded file this rule catches, false for a category
     *         {@link plugins.org.rd.plugin.crafterwf.model.AssetCategory} does not know.
     */
    private static boolean matchesAssetRule(Map filter, Map item) {
        if (item.systemType?.toString() != ASSET_SYSTEM_TYPE) {
            return false
        }
        def pattern = AssetCategory.mimePattern(filter.category?.toString())
        if (!pattern) {
            // Saving an unknown key is refused, so this only guards a hand-edited definition.
            return false
        }
        def mimeType = item.mimeType?.toString()
        return mimeType ? matchesMimePattern(mimeType, pattern) : false
    }

    /**
     * Matches a MIME type against a category pattern, whole value, no path normalization.
     *
     * @param mimeType the MIME type Studio derived from the file extension.
     * @param pattern the category pattern from {@link plugins.org.rd.plugin.crafterwf.model.AssetCategory}.
     * @return false for an unparseable pattern, which only a hand-edited vocabulary could produce.
     */
    private static boolean matchesMimePattern(String mimeType, String pattern) {
        try {
            return mimeType ==~ Pattern.compile(pattern)
        } catch (PatternSyntaxException ignored) {
            return false
        }
    }

    /**
     * Matches the optional path pattern of a rule.
     *
     * @param filter the rule; without a pathRegex every path passes.
     * @param path the content path.
     * @return true if the rule admits this path.
     */
    private static boolean matchesPath(Map filter, String path) {
        def pathRegex = filter.pathRegex?.toString()?.trim()
        return pathRegex ? PathRegexMatcher.matches(path, pathRegex) : true
    }

    /**
     * Reads a raw rule list, keeping the entries that are maps.
     *
     * @param value the raw value from the definition, anything but a list yielding an empty list.
     * @return the usable entries.
     */
    private static List<Map> asList(def value) {
        if (!(value instanceof List)) {
            return []
        }
        return value.findAll { it instanceof Map }
    }

    /**
     * Tells whether a block carries nothing at all, which is how an untouched editor section arrives.
     *
     * @param raw the block as read from the definition or sent by the editor.
     * @return true if neither a prefix, nor a step, nor a rule is set.
     */
    private static boolean isBlank(Map raw) {
        return !raw.titlePrefix?.toString()?.trim() && !raw.stepId?.toString()?.trim() &&
            asList(raw.contentTypeFilters).isEmpty() && asList(raw.assetFilters).isEmpty()
    }
}
