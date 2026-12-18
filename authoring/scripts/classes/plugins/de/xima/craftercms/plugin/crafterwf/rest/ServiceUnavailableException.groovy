package plugins.de.xima.craftercms.plugin.crafterwf.rest

/**
 * The plugin cannot serve the request until an administrator intervenes, for example because its database schema is
 * missing or outdated. Answered with HTTP 503.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class ServiceUnavailableException extends ApiException {

    /**
     * Creates the failure.
     *
     * @param code one of the {@link ApiErrorCode} constants.
     * @param params the values the frontend message needs, null for none.
     * @param detail an English explanation for developers, never shown to users.
     */
    ServiceUnavailableException(String code, Map params, String detail) {
        super(503, code, params, detail)
    }
}
