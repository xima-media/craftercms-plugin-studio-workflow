package plugins.de.xima.craftercms.plugin.crafterwf.api

class SchemaApiSpec extends ApiSpecification {

    def 'the schema status reports installation, version and whether the schema is up to date'() {
        when:
        def response = api.get('admin/schema/status')

        then:
        response.status == 200
        response.result.keySet() == ['installed', 'upToDate', 'version', 'latestVersion', 'schemaName'] as Set
        response.result.schemaName == 'crafter-workflow'
    }

    def 'the installed schema is up to date at the latest version'() {
        when:
        def response = api.get('admin/schema/status')

        then:
        response.status == 200
        response.result.installed == true
        response.result.upToDate == true
        response.result.version == response.result.latestVersion
    }

    def 'installing an up-to-date schema again succeeds and leaves its version unchanged'() {
        given:
        def before = api.get('admin/schema/status').result.version

        when:
        def install = api.postJson('admin/schema/install', [:])

        then:
        install.status == 200
        install.result.installed == true
        install.result.upToDate == true
        install.result.version == before
    }
}
