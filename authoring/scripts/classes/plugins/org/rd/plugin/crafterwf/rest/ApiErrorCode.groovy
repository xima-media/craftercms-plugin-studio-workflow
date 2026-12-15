package plugins.org.rd.plugin.crafterwf.rest

/**
 * Error codes the plugin's REST endpoints return in {@code result.error.code}, which the frontend maps to a translated
 * message and which therefore must not change once released.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class ApiErrorCode {

    /** A required parameter is absent or blank, its name in {@code params.name}. */
    static final String MISSING_PARAMETER = 'MISSING_PARAMETER'
    /** A parameter has a value of the wrong format, its name in {@code params.name}. */
    static final String INVALID_PARAMETER = 'INVALID_PARAMETER'
    /** No package with the given ID exists in the site, the ID in {@code params.workflowPackageId}. */
    static final String PACKAGE_NOT_FOUND = 'PACKAGE_NOT_FOUND'
    /** The request failed for a reason the endpoint does not expect, the cause is only in the log. */
    static final String INTERNAL_ERROR = 'INTERNAL_ERROR'
}
