package plugins.de.xima.craftercms.plugin.crafterwf

import org.craftercms.commons.spring.context.ApplicationContextAccessor
import org.craftercms.studio.api.v1.service.configuration.ServicesConfig
import org.craftercms.studio.api.v1.service.security.SecurityService
import org.craftercms.studio.api.v2.service.config.ConfigurationService
import org.craftercms.studio.api.v2.service.publish.PublishService
import org.craftercms.studio.api.v2.service.security.UserService
import org.craftercms.studio.api.v2.service.security.internal.UserServiceInternal
import org.craftercms.studio.api.v2.service.workflow.WorkflowService
import org.craftercms.studio.api.v2.utils.StudioConfiguration
import org.springframework.beans.factory.NoSuchBeanDefinitionException
import org.springframework.context.ApplicationContext
import org.springframework.mail.javamail.JavaMailSender
import plugins.de.xima.craftercms.plugin.crafterwf.db.SchemaMigrator
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ServiceUnavailableException
import spock.lang.Specification

import java.sql.Connection
import javax.sql.DataSource

class WorkflowContextSpec extends Specification {

    def beans = [
        dataSource: Stub(DataSource),
        contentService: Stub(org.craftercms.studio.api.v2.service.content.ContentService),
        cstudioContentService: Stub(org.craftercms.studio.api.v1.service.content.ContentService),
        configurationService: Stub(ConfigurationService),
        cstudioSecurityService: Stub(SecurityService),
        userService: Stub(UserService),
        userServiceInternal: Stub(UserServiceInternal),
        publishService: Stub(PublishService),
        'studio.workflowService': Stub(WorkflowService),
        studioConfiguration: Stub(StudioConfiguration),
        mailSender: Stub(JavaMailSender),
        mailSenderNoAuth: Stub(JavaMailSender),
        cstudioServicesConfig: Stub(ServicesConfig)
    ]
    def springContext = Mock(ApplicationContext)

    def setup() {
        WorkflowContext.resetShared()
        SchemaMigrator.schemaReady = true
    }

    def cleanup() {
        WorkflowContext.resetShared()
        SchemaMigrator.schemaReady = false
    }

    def 'all calls share the services built on the first call'() {
        when:
        def first = WorkflowContext.create(springContext)
        def second = WorkflowContext.create(new ApplicationContextAccessor(springContext))
        def forSchemaSetup = WorkflowContext.createForSchemaSetup(springContext)

        then:
        1 * springContext.getBean('userService') >> beans.userService
        _ * springContext.getBean(_) >> { String name -> beans[name] }
        second.is(first)
        forSchemaSetup.is(first)
    }

    def 'create checks the schema on every call and fails with 503 SCHEMA_NOT_READY while it is not ready'() {
        given:
        def dataSource = Mock(DataSource)
        beans.dataSource = dataSource
        springContext.getBean(_) >> { String name -> beans[name] }
        def shared = WorkflowContext.createForSchemaSetup(springContext)
        SchemaMigrator.schemaReady = false

        when:
        WorkflowContext.create(springContext)

        then:
        (1.._) * dataSource.getConnection() >> Stub(Connection)
        def first = thrown(ServiceUnavailableException)
        first.status == 503
        first.code == ApiErrorCode.SCHEMA_NOT_READY

        when:
        WorkflowContext.create(springContext)

        then:
        (1.._) * dataSource.getConnection() >> Stub(Connection)
        def second = thrown(ServiceUnavailableException)
        second.code == ApiErrorCode.SCHEMA_NOT_READY

        when:
        SchemaMigrator.schemaReady = true
        def context = WorkflowContext.create(springContext)

        then:
        context.is(shared)
    }

    def 'createForSchemaSetup does not check the schema'() {
        given:
        def dataSource = Mock(DataSource)
        beans.dataSource = dataSource
        springContext.getBean(_) >> { String name -> beans[name] }
        SchemaMigrator.schemaReady = false

        when:
        def context = WorkflowContext.createForSchemaSetup(springContext)

        then:
        0 * dataSource.getConnection()
        context != null
    }

    def 'resetShared discards the services, so the next call builds them anew'() {
        given:
        springContext.getBean(_) >> { String name -> beans[name] }
        def first = WorkflowContext.create(springContext)

        when:
        WorkflowContext.resetShared()
        def second = WorkflowContext.create(springContext)

        then:
        !second.is(first)
    }

    def 'a failed build is not kept, so the next call tries again'() {
        when:
        WorkflowContext.create(springContext)

        then:
        springContext.getBean(_) >> { String name ->
            if (name == 'publishService') {
                throw new NoSuchBeanDefinitionException(name)
            }
            return beans[name]
        }
        thrown(IllegalStateException)

        when:
        def context = WorkflowContext.create(springContext)

        then:
        springContext.getBean(_) >> { String name -> beans[name] }
        context != null
    }
}
