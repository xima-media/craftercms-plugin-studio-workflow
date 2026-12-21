package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import plugins.de.xima.craftercms.plugin.crafterwf.util.SiteRoleSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport
import spock.lang.Specification

class WorkflowBoardServiceSpec extends Specification {

    def definitionService = Mock(WorkflowDefinitionService)
    def packageDao = Mock(WorkflowPackageDao)
    def attachmentDao = Mock(WorkflowPackageAttachmentDao)
    def studioUserSupport = Mock(StudioUserSupport)
    def service = new WorkflowBoardService(definitionService, packageDao, attachmentDao,
        Mock(StepRuleService), Mock(SiteRoleSupport), studioUserSupport)

    def 'a site without any workflow is answered with NO_WORKFLOW'() {
        given:
        definitionService.resolveWorkflow('site', null) >> null

        when:
        service.getBoard('site', null, new CurrentUser(7L, 'alice'))

        then:
        def e = thrown(NotFoundException)
        e.code == ApiErrorCode.NO_WORKFLOW
        0 * packageDao._
    }

    def 'the content of a package with mixed attachments keeps each path aligned with its type'() {
        given:
        attachmentDao.findContentRefs('site', 'p1') >> [
            [content_path: '/static-assets/images/logo.png', content_type: null],
            [content_path: '/site/website/index.xml', content_type: '/page/home'],
            [content_path: '  ', content_type: '/page/ignored'],
            [content_path: '/site/components/teaser.xml', content_type: '']
        ]

        when:
        def summary = service.buildPackageAttachmentSummary('site', [[id: 'p1']])

        then:
        summary.p1 == [
            contentPaths: ['/static-assets/images/logo.png', '/site/website/index.xml', '/site/components/teaser.xml'],
            contentTypes: ['', '/page/home', '']
        ]
    }

    def 'each package carries its creator as a person, resolved once for the whole board'() {
        given:
        definitionService.resolveWorkflow('site', 'wf') >> [id: 'wf', name: 'Workflow', steps: [[id: 's1', name: 'Draft']]]
        packageDao.findByWorkflow('site', 'wf') >> [
            [id: 'p1', workflow_step_id: 's1', created_by_username: 'jdoe'],
            [id: 'p2', workflow_step_id: 's1', created_by_username: 'jdoe'],
            [id: 'p3', workflow_step_id: 's1', created_by_username: null]
        ]
        packageDao.countAttachments(*_) >> [attachments: 0, comments: 0]
        attachmentDao.findContentRefs(*_) >> []

        when:
        def board = service.getBoard('site', 'wf', new CurrentUser(7L, 'alice'))

        then:
        1 * studioUserSupport.resolvePersons(['jdoe', 'jdoe', null]) >> [
            jdoe: [username: 'jdoe', firstName: 'Jane', lastName: 'Doe']
        ]
        board.workflowSteps[0].workflowPackages*.createdBy == [
            [username: 'jdoe', firstName: 'Jane', lastName: 'Doe'],
            [username: 'jdoe', firstName: 'Jane', lastName: 'Doe'],
            null
        ]
    }
}
