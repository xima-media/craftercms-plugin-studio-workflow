package plugins.de.xima.craftercms.plugin.crafterwf.rest

/**
 * A parameter is missing or has a value the endpoint cannot accept. Answered with HTTP 400.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class InvalidInputException extends ApiException {

    /**
     * Creates the failure.
     *
     * @param code one of the {@link ApiErrorCode} constants.
     * @param params the values the frontend message needs, null for none.
     * @param detail an English explanation for developers, never shown to users.
     */
    InvalidInputException(String code, Map params, String detail) {
        super(400, code, params, detail)
    }
}
