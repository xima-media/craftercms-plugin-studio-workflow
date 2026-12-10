package plugins.org.rd.plugin.crafterwf.util

/**
 * Reads and validates the parameters of the plugin's REST scripts, failing with an {@link IllegalArgumentException} that
 * names the offending parameter.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class RestParams {

    static String requireString(Map params, String name, String message = null) {
        def value = params[name]
        if (value == null || value.toString().trim().isEmpty()) {
            throw new IllegalArgumentException(message ?: "${name} is required")
        }
        return value.toString().trim()
    }

    static String optionalString(Map params, String name, String defaultValue = null) {
        def value = params[name]
        if (value == null || value.toString().trim().isEmpty()) {
            return defaultValue
        }
        return value.toString().trim()
    }

    /**
     * Reads a repeatable query parameter as a list, accepting one value, several, or a comma-separated one.
     *
     * @param params the request parameters.
     * @param name the parameter name.
     * @return the trimmed, deduplicated values in the order given, empty when the parameter is absent.
     */
    static List<String> optionalStringList(Map params, String name) {
        def raw = params[name]
        if (raw == null) {
            return []
        }
        def values = raw instanceof Object[] ? (raw as List) : (raw instanceof Collection ? raw.toList() : [raw])
        return values.collectMany { (it?.toString() ?: '').split(',').toList() }
                     .collect { it.trim() }
                     .findAll { it }
                     .unique()
    }

    static String requireOneOf(Map params, List<String> names, String message = null) {
        for (String name : names) {
            def value = params[name]
            if (value != null && value.toString().trim()) {
                return value.toString().trim()
            }
        }
        throw new IllegalArgumentException(message ?: "${names.join(' or ')} is required")
    }

    static Long parseLong(def value, String fieldName = 'value') {
        try {
            return Long.parseLong(value as String)
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Invalid ${fieldName}: must be a number")
        }
    }

    static Long optionalLong(Map params, String name) {
        if (!params.containsKey(name) || params[name] == null || params[name].toString().trim().isEmpty()) {
            return null
        }
        return parseLong(params[name], name)
    }

    static int parseInt(def value, String fieldName = 'value', int defaultValue = 0) {
        if (value == null || value.toString().trim().isEmpty()) {
            return defaultValue
        }
        try {
            return Integer.parseInt(value as String)
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Invalid ${fieldName}: must be an integer")
        }
    }

    static boolean parseBoolean(def value, boolean defaultValue = false) {
        if (value == null) {
            return defaultValue
        }
        return value == true || value == 'true' || value == 1 || value == '1'
    }

    static Date parseDueOn(String paramName, def value, Closure<Date> parser) {
        if (value == null || value.toString().trim().isEmpty()) {
            return null
        }
        try {
            return parser(value)
        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid ${paramName} format: ${value}")
        }
    }
}
