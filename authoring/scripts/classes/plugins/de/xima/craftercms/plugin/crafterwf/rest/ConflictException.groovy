package plugins.de.xima.craftercms.plugin.crafterwf.rest

/**
 * The request cannot be carried out in the current state, for example because a rule blocks it. Answered with HTTP 409.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class ConflictException extends ApiException {

    /**
     * Creates the failure.
     *
     * @param code one of the {@link ApiErrorCode} constants.
     * @param params the values the frontend message needs, null for none.
     * @param detail an English explanation for developers, never shown to users.
     */
    ConflictException(String code, Map params, String detail) {
        super(409, code, params, detail)
    }
}
