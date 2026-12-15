package plugins.de.xima.craftercms.plugin.crafterwf.rest

import org.slf4j.Logger
import org.slf4j.LoggerFactory

/**
 * Frame every REST script of the plugin runs in, so that HTTP status, error body, request ID and logging of a failure
 * are the same for all endpoints and no script handles them itself.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class RestEndpoint {

    // Not final, so a spec can replace it and check what gets logged.
    protected static Logger logger = LoggerFactory.getLogger(RestEndpoint)

    /**
     * Runs the work of a REST script and answers a failure with its status and an error body instead of letting it
     * reach Studio, which would turn every exception into a generic 500.
     *
     * @param response the script's {@code response} binding, its status is set only on failure.
     * @param params the script's {@code params} binding, read only for {@code siteId} in the log.
     * @param endpoint the script path below the plugin without verb, e.g. {@code workflow-package/get}, named in the log.
     * @param work the script's actual work, its return value becomes {@code result}.
     * @return the value of {@code work}, or on failure a map with the error body under {@code error}.
     */
    static Object handle(def response, Map params, String endpoint, Closure work) {
        try {
            return work.call()
        } catch (ApiException e) {
            return fail(response, params, endpoint, e.status, e.code, e.params, e.message, null)
        } catch (Exception e) {
            return fail(response, params, endpoint, 500, ApiErrorCode.INTERNAL_ERROR, [:], null, e)
        }
    }

    /**
     * Sets the status, logs the failure and builds the error body.
     *
     * @param response the script's {@code response} binding.
     * @param params the script's {@code params} binding.
     * @param endpoint the endpoint named in the log.
     * @param status the HTTP status.
     * @param code the error code.
     * @param errorParams the values the frontend message needs.
     * @param detail the English explanation for developers, null to leave it out.
     * @param cause the unexpected exception to log with its stack trace, null for an expected failure.
     * @return the map with the error body under {@code error}.
     */
    private static Map fail(def response, Map params, String endpoint, int status, String code, Map errorParams,
                            String detail, Exception cause) {
        def requestId = UUID.randomUUID().toString()
        response.setStatus(status)
        // Only these fields go into the log, so neither user data nor request values can end up there.
        def line = "[crafterwf] ${endpoint} failed: status=${status} code=${code} " +
            "site=${params?.siteId ?: '-'} requestId=${requestId}"
        if (cause) {
            logger.error(line.toString(), cause)
        } else {
            logger.warn(line.toString())
        }
        return [error: [status: status, code: code, params: errorParams, detail: detail, requestId: requestId]]
    }
}
