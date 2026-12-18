package plugins.de.xima.craftercms.plugin.crafterwf.rest

import groovy.json.JsonSlurper

/**
 * Reads and validates the input of the plugin's REST scripts, their parameters and JSON body, failing with an
 * {@link InvalidInputException} that names the offending parameter in {@code params.name}.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class RequestInput {

    /**
     * Reads the site every plugin endpoint needs.
     *
     * @param params the request parameters, or a map holding {@code siteId} from a JSON body.
     * @return the trimmed site ID.
     * @throws InvalidInputException with {@link ApiErrorCode#MISSING_PARAMETER} when {@code siteId} is absent or blank.
     */
    static String requireSiteId(Map params) {
        return requireString(params, 'siteId', 'siteId is required')
    }

    /**
     * Reads the JSON body of a request for an endpoint following the REST contract.
     *
     * @param request the servlet request.
     * @return the body, an empty map for an empty body.
     * @throws InvalidInputException with {@link ApiErrorCode#INVALID_PARAMETER} for {@code body} when it is no JSON object.
     */
    static Map requireJsonBody(def request) {
        def text = request?.reader?.text
        if (!text?.trim()) {
            return [:]
        }
        def body
        try {
            body = new JsonSlurper().parseText(text)
        } catch (Exception ignored) {
            body = null
        }
        if (!(body instanceof Map)) {
            throw new InvalidInputException(ApiErrorCode.INVALID_PARAMETER, [name: 'body'], 'The body is no JSON object')
        }
        return body as Map
    }

    /**
     * Reads a parameter that must have a non-blank value.
     *
     * @param params the request parameters.
     * @param name the parameter name.
     * @param message the English detail of the failure, null for a generic one naming the parameter.
     * @return the trimmed value, a number as its text.
     * @throws InvalidInputException with MISSING_PARAMETER if absent or blank, INVALID_PARAMETER for an object, list or boolean.
     */
    static String requireString(Map params, String name, String message = null) {
        def value = textValue(params, name)
        if (value == null || value.trim().isEmpty()) {
            throw missing(name, message ?: "${name} is required")
        }
        return value.trim()
    }

    /**
     * Checks that a JSON body names a field whose value may be null or empty, for fields where that clears a value, so a
     * forgotten field does not clear it by accident.
     *
     * @param body the JSON body.
     * @param name the field name.
     * @throws InvalidInputException with {@link ApiErrorCode#MISSING_PARAMETER} when the body lacks the field.
     */
    static void requireField(Map body, String name) {
        if (!body.containsKey(name)) {
            throw missing(name, "${name} is required")
        }
    }

    /**
     * Reads a parameter that may be absent or blank.
     *
     * @param params the request parameters or the JSON body.
     * @param name the parameter name.
     * @param defaultValue the result for an absent, null or blank value.
     * @return the trimmed value, a number as its text, or the default.
     * @throws InvalidInputException with {@link ApiErrorCode#INVALID_PARAMETER} for a JSON object, list or boolean.
     */
    static String optionalString(Map params, String name, String defaultValue = null) {
        def value = textValue(params, name)
        if (value == null || value.trim().isEmpty()) {
            return defaultValue
        }
        return value.trim()
    }

    /**
     * Reads a value as text, refusing the JSON types that have no meaningful text form.
     *
     * @param params the request parameters or the JSON body.
     * @param name the parameter name.
     * @return the value as text, null when it is absent or null.
     * @throws InvalidInputException with {@link ApiErrorCode#INVALID_PARAMETER} for a JSON object, list or boolean.
     */
    private static String textValue(Map params, String name) {
        def value = params[name]
        if (value instanceof Map || value instanceof List || value instanceof Boolean) {
            throw invalid(name, "Invalid ${name}: must be a text")
        }
        return value?.toString()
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

    /**
     * Parses a parameter value as a long.
     *
     * @param value the raw value.
     * @param fieldName the parameter name for the failure.
     * @return the parsed number.
     * @throws InvalidInputException with {@link ApiErrorCode#INVALID_PARAMETER} when the value is no whole number.
     */
    static Long parseLong(def value, String fieldName = 'value') {
        try {
            return Long.parseLong(value as String)
        } catch (NumberFormatException e) {
            throw invalid(fieldName, "Invalid ${fieldName}: must be a number")
        }
    }

    static Long optionalLong(Map params, String name) {
        if (!params.containsKey(name) || params[name] == null || params[name].toString().trim().isEmpty()) {
            return null
        }
        return parseLong(params[name], name)
    }

    /**
     * Parses a parameter value as an int.
     *
     * @param value the raw value.
     * @param fieldName the parameter name for the failure.
     * @param defaultValue the result for an absent or blank value.
     * @return the parsed number or the default.
     * @throws InvalidInputException with {@link ApiErrorCode#INVALID_PARAMETER} when the value is no whole number.
     */
    static int parseInt(def value, String fieldName = 'value', int defaultValue = 0) {
        if (value == null || value.toString().trim().isEmpty()) {
            return defaultValue
        }
        try {
            return Integer.parseInt(value as String)
        } catch (NumberFormatException e) {
            throw invalid(fieldName, "Invalid ${fieldName}: must be an integer")
        }
    }

    static boolean parseBoolean(def value, boolean defaultValue = false) {
        if (value == null) {
            return defaultValue
        }
        return value == true || value == 'true' || value == 1 || value == '1'
    }

    /**
     * Reads a JSON body field that must hold a boolean.
     *
     * @param params the JSON body.
     * @param name the field name.
     * @return the value.
     * @throws InvalidInputException with MISSING_PARAMETER when the field is absent or null, INVALID_PARAMETER for no boolean.
     */
    static boolean requireBoolean(Map params, String name) {
        def value = params[name]
        if (value == null) {
            throw missing(name, "${name} is required")
        }
        if (!(value instanceof Boolean)) {
            throw invalid(name, "Invalid ${name}: must be true or false")
        }
        return value as boolean
    }

    /**
     * Reads a JSON body field that may hold a boolean.
     *
     * @param params the JSON body.
     * @param name the field name.
     * @param defaultValue the result for an absent or null field.
     * @return the value or the default.
     * @throws InvalidInputException with {@link ApiErrorCode#INVALID_PARAMETER} for a value that is no boolean.
     */
    static boolean optionalBoolean(Map params, String name, boolean defaultValue) {
        def value = params[name]
        if (value == null) {
            return defaultValue
        }
        if (!(value instanceof Boolean)) {
            throw invalid(name, "Invalid ${name}: must be true or false")
        }
        return value as boolean
    }

    /**
     * Reads a JSON body field that may hold a list of IDs, each a positive whole number.
     *
     * @param params the JSON body.
     * @param name the field name.
     * @return the IDs in the order given, empty when the field is absent or null.
     * @throws InvalidInputException with INVALID_PARAMETER when the field is no list or an entry no positive whole number.
     */
    static List<Long> optionalPositiveLongList(Map params, String name) {
        def value = params[name]
        if (value == null) {
            return []
        }
        if (!(value instanceof List)) {
            throw invalid(name, "Invalid ${name}: must be a list")
        }
        return (value as List).collect { entry ->
            def wholeNumber = entry instanceof Integer || entry instanceof Long || entry instanceof BigInteger
            if (!wholeNumber || entry <= 0 || entry > Long.MAX_VALUE) {
                throw invalid(name, "Invalid ${name}: every entry must be a positive whole number")
            }
            return entry as Long
        }
    }

    /**
     * Reads a JSON body field that must hold a non-empty list of IDs, each a non-blank text.
     *
     * @param params the JSON body.
     * @param name the field name.
     * @return the trimmed IDs in the order given, duplicates kept.
     * @throws InvalidInputException with MISSING_PARAMETER if absent or empty, INVALID_PARAMETER for no list or an invalid entry.
     */
    static List<String> requireStringList(Map params, String name) {
        def value = params[name]
        if (value == null || (value instanceof List && (value as List).isEmpty())) {
            throw missing(name, "${name} is required")
        }
        if (!(value instanceof List)) {
            throw invalid(name, "Invalid ${name}: must be a list")
        }
        return (value as List).collect { entry ->
            if (!(entry instanceof String) || entry.trim().isEmpty()) {
                throw invalid(name, "Invalid ${name}: every entry must be a non-blank text")
            }
            return entry.trim()
        }
    }

    /**
     * Reads a date or timestamp parameter in one of the formats {@link #parseDateTime} accepts.
     *
     * @param params the request parameters.
     * @param name the parameter name.
     * @return the parsed date, null when the parameter is absent or empty.
     * @throws InvalidInputException with {@link ApiErrorCode#INVALID_PARAMETER} when the value matches none of the formats.
     */
    static Date optionalDateTime(Map params, String name) {
        def value = params[name]
        if (value == null || value.toString().trim().isEmpty()) {
            return null
        }
        def text = value.toString().trim()
        def parsed = parseDateTime(text)
        if (parsed == null) {
            throw invalid(name, "Invalid ${name} format: ${text}")
        }
        return parsed
    }

    /**
     * Builds the failure for a parameter without value.
     *
     * @param name the parameter name, returned in {@code params.name}.
     * @param detail the English detail.
     * @return the exception to throw.
     */
    private static InvalidInputException missing(String name, String detail) {
        return new InvalidInputException(ApiErrorCode.MISSING_PARAMETER, [name: name], detail)
    }

    /**
     * Builds the failure for a parameter with a value of the wrong format.
     *
     * @param name the parameter name, returned in {@code params.name}.
     * @param detail the English detail.
     * @return the exception to throw.
     */
    private static InvalidInputException invalid(String name, String detail) {
        return new InvalidInputException(ApiErrorCode.INVALID_PARAMETER, [name: name], detail)
    }

    /**
     * Parses {@code yyyy-MM-dd} or an ISO timestamp from minutes on, optionally with seconds, fraction and a zone
     * ({@code Z} or {@code ±hh:mm}), reading values without a zone as UTC regardless of the server's time zone.
     *
     * @param text the trimmed value.
     * @return the parsed instant, midnight UTC for a date alone, null when the value has none of these formats.
     */
    private static Date parseDateTime(String text) {
        def normalized = text.matches(/\d{4}-\d{2}-\d{2}/) ? text + 'T00:00' : text
        if (!normalized.matches(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?/)) {
            return null
        }
        // xsd:dateTime requires seconds and reads a value without a zone in the server's time zone.
        normalized = normalized.replaceFirst(/^(.{10}T\d{2}:\d{2})(?!:)/, '$1:00')
        if (!normalized.matches(/.*(Z|[+-]\d{2}:\d{2})/)) {
            normalized += 'Z'
        }
        try {
            return javax.xml.bind.DatatypeConverter.parseDateTime(normalized).time
        } catch (Exception ignored) {
            return null
        }
    }
}
