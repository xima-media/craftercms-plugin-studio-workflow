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

    static final String PACKAGE = 'pkg-1'
    static final String HOME = '/site/website/index.xml'
    static final String LOGO = '/static-assets/images/logo.png'

    def userService = Mock(UserService)
    def attachmentDao = Mock(WorkflowPackageAttachmentDao)
    def service = new StepRuleService(new SiteRoleSupport(userService, Stub(ConfigurationService)),
        Stub(ContentTypeSupport), attachmentDao)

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

    def 'a content rule that one of the paths does not match blocks with MOVE_CONTENT_NOT_ALLOWED and that path'() {
        given:
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: LOGO], [content_path: HOME]]

        when:
        def result = service.validateMoveToStep(SITE, assetsStep(), PACKAGE)

        then:
        result == [allowed: false, code: ApiErrorCode.MOVE_CONTENT_NOT_ALLOWED,
                   params: [workflowStepId: 'assets', contentPath: HOME]]
    }

    def 'a content rule allows content matching #description'() {
        given:
        attachmentDao.findContentRefs(SITE, PACKAGE) >> refs

        expect:
        service.validateMoveToStep(SITE, assetsStep(), PACKAGE) == [allowed: true]

        where:
        description            | refs
        'its path patterns'    | [[content_path: LOGO]]
        'its content types'    | [[content_path: HOME, content_type: '/page/home']]
        'nothing, no content'  | []
    }

    def 'a step whose content rule is #description allows every content without reading it'() {
        when:
        def result = service.validateMoveToStep(SITE, [id: 'open', contentRule: contentRule], PACKAGE)

        then:
        result == [allowed: true]
        0 * attachmentDao._

        where:
        description         | contentRule
        'missing'           | null
        'all'               | [mode: 'all', pathPatterns: ['/static-assets/**']]
        'without any entry' | [mode: 'any', pathPatterns: [], contentTypes: []]
    }

    private static Map assetsStep() {
        return [id: 'assets', contentRule: [mode: 'any', pathPatterns: ['/static-assets/**'], contentTypes: ['/page/home']]]
    }
}
