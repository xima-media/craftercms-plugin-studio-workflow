package plugins.de.xima.craftercms.plugin.crafterwf.rest

/**
 * The resource the request names does not exist. Answered with HTTP 404.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class NotFoundException extends ApiException {

    /**
     * Creates the failure.
     *
     * @param code one of the {@link ApiErrorCode} constants.
     * @param params the values the frontend message needs, null for none.
     * @param detail an English explanation for developers, never shown to users.
     */
    NotFoundException(String code, Map params, String detail) {
        super(404, code, params, detail)
    }
}
