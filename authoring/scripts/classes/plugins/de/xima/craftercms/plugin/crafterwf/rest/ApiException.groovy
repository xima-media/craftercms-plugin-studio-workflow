package plugins.de.xima.craftercms.plugin.crafterwf.rest

/**
 * Failure of a REST request that {@link RestEndpoint} answers with its HTTP status and error code instead of Studio's
 * generic 500, so services and helpers can report it without knowing about HTTP.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
abstract class ApiException extends RuntimeException {

    // Protected rather than private, because Groovy cannot reliably resolve private base members from subclasses. The names
    // differ from the getters, since in Studio's sandbox a field read named like its getter calls the getter endlessly.
    protected final int errorStatus
    protected final String errorCode
    protected final Map errorParams

    /**
     * Creates the failure with everything the error body needs.
     *
     * @param status the HTTP status, set by the subclass.
     * @param code one of the {@link ApiErrorCode} constants.
     * @param params the values the frontend message needs, null for none.
     * @param detail an English explanation for developers, returned to the client but never shown to users.
     */
    protected ApiException(int status, String code, Map params, String detail) {
        super(detail)
        this.errorStatus = status
        this.errorCode = code
        this.errorParams = params ?: [:]
    }

    int getStatus() {
        return errorStatus
    }

    String getCode() {
        return errorCode
    }

    Map getParams() {
        return errorParams
    }
}
