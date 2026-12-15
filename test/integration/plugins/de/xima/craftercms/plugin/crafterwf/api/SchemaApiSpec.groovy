package plugins.de.xima.craftercms.plugin.crafterwf.api

class SchemaApiSpec extends ApiSpecification {

    def 'schema status reports whether the schema is installed'() {
        when:
        def response = api.get('admin/schema/status')

        then:
        response.success
        response.result.installed instanceof Boolean
        response.result.schemaName == 'crafter-workflow'
    }

    def 'the installed schema has version 21'() {
        when:
        def response = api.get('admin/schema/status')

        then:
        response.success
        response.result.installed == true
        response.result.version == 21
    }

    def 'installing the schema again succeeds and leaves it installed'() {
        when:
        def install = api.get('admin/schema/install')

        then:
        install.success
        install.result.installed == true
        !install.result.error

        and:
        api.get('admin/schema/status').result.version == install.result.version
    }
}
