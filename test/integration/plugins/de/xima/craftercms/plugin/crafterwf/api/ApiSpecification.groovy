package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Shared
import spock.lang.Specification

/**
 * Base of the integration specs, which connects to Studio once per spec and removes the spec's fixtures afterwards,
 * also when features failed.
 */
abstract class ApiSpecification extends Specification {

    @Shared
    StudioApi api

    @Shared
    TestFixtures fixtures

    def setupSpec() {
        api = StudioApi.fromEnvironment()
        fixtures = new TestFixtures(api)
    }

    def cleanupSpec() {
        fixtures?.cleanup()
    }
}
