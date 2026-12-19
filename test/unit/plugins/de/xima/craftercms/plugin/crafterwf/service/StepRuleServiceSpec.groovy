package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.studio.api.v2.service.config.ConfigurationService
import org.craftercms.studio.api.v2.service.security.UserService
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.util.ContentTypeSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.SiteRoleSupport
import spock.lang.Specification

class StepRuleServiceSpec extends Specification {

    static final String SITE = 'site'

    def userService = Mock(UserService)
    def service = new StepRuleService(new SiteRoleSupport(userService, Stub(ConfigurationService)),
        Stub(ContentTypeSupport), Mock(WorkflowPackageAttachmentDao))

    def 'a user with #userRoles is responsible for a step with #responsibleRoles'() {
        given:
        userService.getCurrentUserSiteRoles(SITE) >> userRoles

        when:
        service.requireResponsibleForStep(SITE, [id: 'review', responsibleRoles: responsibleRoles])

        then:
        noExceptionThrown()

        where:
        responsibleRoles          | userRoles
        ['reviewer']              | ['author', 'reviewer']
        ['reviewer', 'publisher'] | ['publisher']
        ['Reviewer']              | ['reviewer']
        ['reviewer']              | ['REVIEWER']
    }

    def 'a user with only #userRoles is not responsible for a step with reviewer'() {
        given:
        userService.getCurrentUserSiteRoles(SITE) >> userRoles

        when:
        service.requireResponsibleForStep(SITE, [id: 'review', responsibleRoles: ['reviewer']])

        then:
        def e = thrown(AccessDeniedException)
        e.code == ApiErrorCode.NOT_RESPONSIBLE_FOR_STEP
        e.status == 403
        e.params == [workflowStepId: 'review']

        where:
        userRoles << [['author'], ['admin'], []]
    }

    def 'a step without responsible roles lets everyone move on without loading roles'() {
        when:
        service.requireResponsibleForStep(SITE, step)

        then:
        noExceptionThrown()
        0 * userService._

        where:
        step << [[id: 'draft', responsibleRoles: []], [id: 'draft'], null]
    }
}
