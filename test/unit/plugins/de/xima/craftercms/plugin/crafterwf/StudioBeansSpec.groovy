package plugins.de.xima.craftercms.plugin.crafterwf

import org.craftercms.commons.spring.context.ApplicationContextAccessor
import org.craftercms.studio.api.v2.service.security.UserService
import org.craftercms.studio.api.v2.service.security.internal.UserServiceInternal
import org.craftercms.studio.api.v2.service.workflow.WorkflowService
import org.springframework.beans.factory.NoSuchBeanDefinitionException
import org.springframework.context.ApplicationContext
import spock.lang.Specification

class StudioBeansSpec extends Specification {

    def springContext = Mock(ApplicationContext)
    def userService = Stub(UserService)

    def 'a bean is looked up by its name through the script binding'() {
        given:
        def beans = new StudioBeans(new ApplicationContextAccessor(springContext))

        when:
        def bean = beans.userService

        then:
        1 * springContext.getBean('userService') >> userService
        bean.is(userService)
    }

    def 'a bean is looked up by its name in the raw ApplicationContext of the lifecycle bridge'() {
        given:
        def beans = new StudioBeans(springContext)

        when:
        def bean = beans.workflowService

        then:
        1 * springContext.getBean('studio.workflowService') >> Stub(WorkflowService)
        bean != null
    }

    def 'a bean is kept after the first lookup'() {
        given:
        def beans = new StudioBeans(springContext)

        when:
        beans.userService
        def bean = beans.userService

        then:
        1 * springContext.getBean('userService') >> userService
        bean.is(userService)
    }

    def 'a bean Studio does not have fails with its name'() {
        given:
        springContext.getBean('cstudioSecurityService') >> { throw new NoSuchBeanDefinitionException('cstudioSecurityService') }
        def beans = new StudioBeans(springContext)

        when:
        beans.legacySecurityService

        then:
        def e = thrown(IllegalStateException)
        e.message.contains("'cstudioSecurityService'")
        e.message.contains('studio.scripting.allowedBeans')
        e.cause instanceof NoSuchBeanDefinitionException
    }

    def 'a bean the script binding withholds fails with its name'() {
        given:
        def binding = Stub(ApplicationContextAccessor) {
            get('dataSource') >> null
        }

        when:
        new StudioBeans(binding).dataSource

        then:
        def e = thrown(IllegalStateException)
        e.message.contains("'dataSource'")
    }

    def 'the internal user service is null when Studio does not have it'() {
        given:
        springContext.getBean('userServiceInternal') >> { throw new NoSuchBeanDefinitionException('userServiceInternal') }

        expect:
        new StudioBeans(springContext).userServiceInternal == null
    }

    def 'the internal user service is returned when Studio has it'() {
        given:
        def internal = Stub(UserServiceInternal)
        springContext.getBean('userServiceInternal') >> internal

        expect:
        new StudioBeans(springContext).userServiceInternal.is(internal)
    }

    def 'a context is required'() {
        when:
        new StudioBeans(null)

        then:
        thrown(IllegalArgumentException)
    }
}
