package plugins.de.xima.craftercms.plugin.crafterwf.api

import groovy.json.JsonOutput
import groovy.json.JsonSlurper

import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import java.time.Duration

/**
 * Calls the plugin's REST scripts in the running Studio as the user of the API token, adding the site to every request.
 */
class StudioApi {

    static final String PLUGIN_PATH = '/studio/api/2/plugin/script/plugins/de/xima/craftercms/plugin/crafterwf'

    final String baseUrl
    final String siteId
    private final String token
    private final HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build()

    /**
     * Keeps the connection settings, dropping trailing slashes of the base URL so paths can be appended as they are.
     *
     * @param baseUrl the base URL of Studio.
     * @param siteId the site every request is sent for.
     * @param token the API token.
     */
    private StudioApi(String baseUrl, String siteId, String token) {
        this.baseUrl = baseUrl.replaceAll('/+$', '')
        this.siteId = siteId
        this.token = token
    }

    /**
     * Creates a client from `CRAFTER_BASE_URL`, `CRAFTER_SITE_ID` and the given token variable and checks that Studio
     * accepts the token, so a broken setup fails once with a clear message instead of in every feature.
     *
     * @param tokenVariable the environment variable holding the API token of the user the client acts as.
     * @return a client for the configured site.
     * @throws IllegalStateException when a variable is missing or Studio rejects the token or cannot be reached.
     */
    static StudioApi fromEnvironment(String tokenVariable = 'CRAFTER_API_TOKEN') {
        def missing = ['CRAFTER_BASE_URL', 'CRAFTER_SITE_ID', tokenVariable].findAll { !System.getenv(it)?.trim() }
        if (missing) {
            throw new IllegalStateException(
                "Missing ${missing.join(', ')}. Set them in the plugin's .env or the environment, see .env.example.")
        }
        def api = new StudioApi(System.getenv('CRAFTER_BASE_URL').trim(), System.getenv('CRAFTER_SITE_ID').trim(),
            System.getenv(tokenVariable).trim())
        ApiResponse me
        try {
            me = api.me()
        } catch (IOException e) {
            throw new IllegalStateException("Studio at ${api.baseUrl} cannot be reached: ${e.message}", e)
        }
        if (!me.success) {
            throw new IllegalStateException("Studio at ${api.baseUrl} rejects the API token in ${tokenVariable}, ${me}")
        }
        return api
    }

    /**
     * Reads the Studio user ID of the token's user from Studio's own profile endpoint, which needs no `read_users`.
     *
     * @return the user ID.
     * @throws IllegalStateException when Studio answers without the user.
     */
    long currentUserId() {
        return currentUser().id as long
    }

    /**
     * Reads the profile of the token's user from Studio's own profile endpoint, which needs no `read_users`.
     *
     * @return the user with `id`, `username`, `firstName`, `lastName` and `email` as Studio returns them.
     * @throws IllegalStateException when Studio answers without the user.
     */
    Map currentUser() {
        def me = me()
        def user = me.success ? (me.body as Map)?.authenticatedUser : null
        if (user?.id == null) {
            throw new IllegalStateException("Studio returned no user for the API token, ${me}")
        }
        return user as Map
    }

    /**
     * Reads the permissions the token's user holds in the site from Studio's own endpoint, which needs no `read_users`.
     *
     * @return the permission names, such as `publish`, null when Studio answers without a list of them.
     */
    List<String> sitePermissions() {
        def uri = URI.create("${baseUrl}/studio/api/2/users/me/sites/${encode(siteId)}/permissions")
        def response = send(HttpRequest.newBuilder(uri).GET())
        def permissions = response.success ? (response.body as Map)?.permissions : null
        return permissions instanceof List ? permissions as List<String> : null
    }

    /**
     * Calls a plugin script with GET, for the scripts that exist as `*.get.groovy`.
     *
     * @param endpoint the script path below the plugin, without `.json`, e.g. `workflow/board`.
     * @param params the query parameters, null values are left out.
     * @return the response, also for an error status.
     */
    ApiResponse get(String endpoint, Map params = [:]) {
        return send(HttpRequest.newBuilder(pluginUri(endpoint, params)).GET())
    }

    /**
     * Calls a plugin script with POST and a JSON body, for the scripts that exist as `*.post.groovy`.
     *
     * @param endpoint the script path below the plugin, without `.json`.
     * @param body the request body, sent as JSON.
     * @return the response, also for an error status.
     */
    ApiResponse postJson(String endpoint, Map body) {
        return postRaw(endpoint, JsonOutput.toJson(body))
    }

    /**
     * Calls a plugin script with POST and a body sent as it is, declared as JSON, to check how a script treats a body
     * that is no JSON object.
     *
     * @param endpoint the script path below the plugin, without `.json`.
     * @param body the request body.
     * @return the response, also for an error status.
     */
    ApiResponse postRaw(String endpoint, String body) {
        def request = HttpRequest.newBuilder(pluginUri(endpoint, [:]))
            .header('Content-Type', 'application/json')
            .POST(HttpRequest.BodyPublishers.ofString(body))
        return send(request)
    }

    /**
     * Builds the URL of a plugin script with `siteId`, leaving out parameters without value.
     *
     * @param endpoint the script path below the plugin, without `.json`.
     * @param params the query parameters.
     * @return the URL.
     */
    private URI pluginUri(String endpoint, Map params) {
        def query = [siteId: siteId] + params.findAll { it.value != null }
        def queryString = query.collect { key, value -> "${encode(key as String)}=${encode(value as String)}" }.join('&')
        return URI.create("${baseUrl}${PLUGIN_PATH}/${endpoint}.json" + (queryString ? "?${queryString}" : ''))
    }

    /**
     * Sends a request with the token and parses the body as JSON where it is JSON.
     *
     * @param builder the request without authentication.
     * @return the response, with `body` null when the body is empty or no JSON.
     * @throws IOException when Studio cannot be reached.
     */
    private ApiResponse send(HttpRequest.Builder builder) {
        def request = builder
            .header('Authorization', "Bearer ${token}")
            .header('Accept', 'application/json')
            .timeout(Duration.ofSeconds(60))
            .build()
        def response = client.send(request, HttpResponse.BodyHandlers.ofString())
        def text = response.body() ?: ''
        Object body = null
        try {
            body = text.trim() ? new JsonSlurper().parseText(text) : null
        } catch (Exception ignored) {
            // Tomcat answers some errors with HTML, the raw text stays available for the failure message.
        }
        return new ApiResponse(status: response.statusCode(), body: body, text: text)
    }

    private ApiResponse me() {
        return send(HttpRequest.newBuilder(URI.create("${baseUrl}/studio/api/2/users/me")).GET())
    }

    private static String encode(String value) {
        return URLEncoder.encode(value, 'UTF-8')
    }
}
