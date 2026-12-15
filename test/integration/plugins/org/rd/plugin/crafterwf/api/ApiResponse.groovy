package plugins.org.rd.plugin.crafterwf.api

/**
 * Status and body of a call to Studio, kept also for error statuses so a feature can assert on them.
 */
class ApiResponse {

    int status

    /** The parsed JSON body, null when the body is empty or no JSON. */
    Object body

    /** The raw body, for failure messages. */
    String text

    /**
     * Tells whether Studio answered with a 2xx status, which the plugin's scripts only do when they did not throw.
     *
     * @return true for a 2xx status.
     */
    boolean isSuccess() {
        return status >= 200 && status < 300
    }

    /**
     * Returns the payload of a plugin response, which Studio wraps under `result`.
     *
     * @return the payload, null for a failed request or a response without payload.
     */
    Object getResult() {
        return body instanceof Map ? body.result : null
    }

    @Override
    String toString() {
        return "HTTP ${status}: ${text}"
    }
}
