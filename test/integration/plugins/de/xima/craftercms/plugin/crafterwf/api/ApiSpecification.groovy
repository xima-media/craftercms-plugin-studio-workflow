package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Shared
import spock.lang.Specification

/**
 * Base of the integration specs, which connects to Studio once per spec and removes the spec's fixtures afterwards,
 * also when features failed.
 */
abstract class ApiSpecification extends Specification {

    /** Holds the token of an author without `read_users`, optional because creating it needs `manage_access_token`. */
    static final String AUTHOR_TOKEN_VARIABLE = 'CRAFTER_API_TOKEN_AUTHOR'

    @Shared
    StudioApi api

    /** Acts as the author, null when {@link #AUTHOR_TOKEN_VARIABLE} is not set. */
    @Shared
    StudioApi authorApi

    @Shared
    TestFixtures fixtures

    def setupSpec() {
        api = StudioApi.fromEnvironment()
        authorApi = hasAuthorToken() ? StudioApi.fromEnvironment(AUTHOR_TOKEN_VARIABLE) : null
        fixtures = new TestFixtures(api, authorApi)
    }

    def cleanupSpec() {
        fixtures?.cleanup()
    }

    /**
     * Tells whether the author token is set, as the condition of the features that act as the author.
     *
     * @return true when {@link #AUTHOR_TOKEN_VARIABLE} is set and not blank.
     */
    static boolean hasAuthorToken() {
        return System.getenv(AUTHOR_TOKEN_VARIABLE)?.trim() as boolean
    }
}
