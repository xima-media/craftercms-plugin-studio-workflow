package plugins.de.xima.craftercms.plugin.crafterwf.service

import java.sql.SQLException
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.db.WorkflowDb
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ConflictException
import spock.lang.Specification

class WorkflowAdminServiceSpec extends Specification {

    WorkflowDb db = Mock()
    def service = new WorkflowAdminService(db, Mock(WorkflowPackageDao), Mock(WorkflowDefinitionService),
        Mock(PublishingEnvironmentSupport))

    def 'installing the schema migrates it and returns its status'() {
        given:
        def status = [installed: true, upToDate: true, version: 21, latestVersion: 21, schemaName: 'crafter-workflow']

        when:
        def result = service.installSchema()

        then:
        1 * db.migrate()
        1 * db.getSchemaStatus() >> status
        result == status
    }

    def 'a missing database grant becomes 409 SCHEMA_PRIVILEGES_MISSING'() {
        given:
        db.migrate() >> { throw failure }

        when:
        service.installSchema()

        then:
        def e = thrown(ConflictException)
        e.status == 409
        e.code == ApiErrorCode.SCHEMA_PRIVILEGES_MISSING

        where:
        failure << [
            new SQLException("Access denied for user 'crafter'@'%' to database 'crafter-workflow'"),
            new RuntimeException('Migration failed', new SQLException('Error 1044 (42000)')),
            new RuntimeException('Outer', new IllegalStateException('Inner', new SQLException('ACCESS DENIED')))
        ]
    }

    def 'a held migration lock is passed through'() {
        given:
        def locked = new ConflictException(ApiErrorCode.SCHEMA_MIGRATION_LOCKED, [:], 'Locked')
        db.migrate() >> { throw locked }

        when:
        service.installSchema()

        then:
        def e = thrown(ConflictException)
        e.is(locked)
    }

    def 'any other failure stays unchanged'() {
        given:
        def failure = new SQLException('Table wf_comment is full')
        db.migrate() >> { throw failure }

        when:
        service.installSchema()

        then:
        def e = thrown(SQLException)
        e.is(failure)
    }
}
