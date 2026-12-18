package plugins.de.xima.craftercms.plugin.crafterwf.db

import java.sql.SQLException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ConflictException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ServiceUnavailableException
import spock.lang.Specification

class SchemaMigratorSpec extends Specification {

    WorkflowDb db = Mock()
    def sql = new Expando()

    def setup() {
        SchemaMigrator.schemaReady = false
        db.schemaName >> 'crafter-workflow'
        db.table(_) >> { String name -> "`crafter-workflow`.${name}".toString() }
        db.withSql(_) >> { Closure work -> work.call(sql) }
    }

    def cleanup() {
        SchemaMigrator.schemaReady = false
    }

    def 'an up-to-date schema is remembered and not checked again'() {
        given:
        SchemaMigrator migrator = Spy(constructorArgs: [db])

        when:
        migrator.requireReady()
        migrator.requireReady()

        then:
        1 * migrator.isSchemaReady(_) >> true
        SchemaMigrator.schemaReady
    }

    def 'a schema that is not up to date fails with 503 SCHEMA_NOT_READY and is checked again on the next call'() {
        given:
        SchemaMigrator migrator = Spy(constructorArgs: [db])

        when:
        migrator.requireReady()

        then:
        1 * migrator.isSchemaReady(_) >> false
        def e = thrown(ServiceUnavailableException)
        e.status == 503
        e.code == ApiErrorCode.SCHEMA_NOT_READY
        !SchemaMigrator.schemaReady

        when:
        migrator.requireReady()

        then:
        1 * migrator.isSchemaReady(_) >> true
        noExceptionThrown()
    }

    def 'a missing schema counts as not ready'() {
        given:
        sql.firstRow = { String query, List params -> [c: 0] }

        when:
        new SchemaMigrator(db).requireReady()

        then:
        def e = thrown(ServiceUnavailableException)
        e.code == ApiErrorCode.SCHEMA_NOT_READY
    }

    def 'a schema below the latest version counts as not ready'() {
        given:
        sql.firstRow = { String query, List params = [] -> query.contains('MAX(version)') ? [v: 20] : [c: 1] }

        when:
        new SchemaMigrator(db).requireReady()

        then:
        thrown(ServiceUnavailableException)
    }

    def 'a database failure during the check is no schema that is not ready'() {
        given:
        def failure = new SQLException('Connection refused')
        sql.firstRow = { String query, List params -> throw failure }

        when:
        new SchemaMigrator(db).requireReady()

        then:
        def e = thrown(SQLException)
        e.is(failure)
        !SchemaMigrator.schemaReady
    }

    def 'a database failure while reading the status is passed on'() {
        given:
        def failure = new SQLException('Connection refused')
        sql.firstRow = { String query, List params -> throw failure }

        when:
        new SchemaMigrator(db).getStatus()

        then:
        def e = thrown(SQLException)
        e.is(failure)
    }

    def 'the status of a missing schema reports nothing installed'() {
        given:
        sql.firstRow = { String query, List params -> [c: 0] }

        expect:
        new SchemaMigrator(db).getStatus() == [
            installed: false, upToDate: false, version: 0, latestVersion: 21, schemaName: 'crafter-workflow'
        ]
    }

    def 'a migration that cannot get the lock fails with 409 SCHEMA_MIGRATION_LOCKED while the schema is not ready'() {
        given:
        stubDatabase(false, Integer.MAX_VALUE)

        when:
        new SchemaMigrator(db).migrateIfNeeded()

        then:
        def e = thrown(ConflictException)
        e.status == 409
        e.code == ApiErrorCode.SCHEMA_MIGRATION_LOCKED
        sql.lockAttempts == 5
        !SchemaMigrator.schemaReady
    }

    def 'a migration that cannot get the lock returns quietly when the schema has become ready meanwhile'() {
        given:
        stubDatabase(false, 2)

        when:
        new SchemaMigrator(db).migrateIfNeeded()

        then:
        noExceptionThrown()
        SchemaMigrator.schemaReady
    }

    def 'a successful migration remembers the schema as ready'() {
        given:
        stubDatabase(true, 3)

        when:
        new SchemaMigrator(db).migrateIfNeeded()

        then:
        SchemaMigrator.schemaReady
        sql.released
    }

    def 'a migration after which the schema is still not ready is not remembered'() {
        given:
        stubDatabase(true, Integer.MAX_VALUE)

        when:
        new SchemaMigrator(db).migrateIfNeeded()

        then:
        !SchemaMigrator.schemaReady
        sql.released
    }

    /**
     * Answers the queries of a migration as for a schema whose structures are all in place, so no migration step runs,
     * and lets the schema itself appear only from a given check on, which decides what the readiness checks report.
     *
     * @param lockAcquired whether GET_LOCK succeeds.
     * @param schemaVisibleFromCheck the number of the schema existence check from which the schema exists.
     */
    private void stubDatabase(boolean lockAcquired, int schemaVisibleFromCheck) {
        def removed = ['wf_task', 'wf_workflow_package_link', 'wf_workflow', 'wf_workflow_step', 'status']
        int schemaChecks = 0
        sql.lockAttempts = 0
        sql.released = false
        sql.firstRow = { String query, List params = [] ->
            if (query.contains('GET_LOCK')) {
                sql.lockAttempts++
                return [acquired: lockAcquired ? 1 : 0]
            }
            if (query.contains('information_schema.schemata')) {
                return [c: ++schemaChecks >= schemaVisibleFromCheck ? 1 : 0]
            }
            if (query.contains('MAX(version)')) {
                return [v: 21]
            }
            return [c: params.any { it in removed } ? 0 : 1]
        }
        sql.execute = { String query, List params = [] ->
            if (query.contains('RELEASE_LOCK')) {
                sql.released = true
            }
            return true
        }
    }
}
