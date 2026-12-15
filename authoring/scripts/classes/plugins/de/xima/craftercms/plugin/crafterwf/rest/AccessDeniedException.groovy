package plugins.de.xima.craftercms.plugin.crafterwf.rest

/**
 * The caller lacks the permission the request needs. Answered with HTTP 403.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class AccessDeniedException extends ApiException {

    /**
     * Creates the failure.
     *
     * @param code one of the {@link ApiErrorCode} constants.
     * @param params the values the frontend message needs, null for none.
     * @param detail an English explanation for developers, never shown to users.
     */
    AccessDeniedException(String code, Map params, String detail) {
        super(403, code, params, detail)
    }
}
