package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import spock.lang.Specification

class WorkflowBypassServiceSpec extends Specification {

    static final String SITE = 'site'
    static final String PATH = '/site/website/index.xml'

    static final Map PUBLISH_WORKFLOW = [
        id   : 'wf',
        name : 'Editorial',
        steps: [
            [id: 'draft', name: 'Draft', position: 1],
            [id: 'live', name: 'Go live', position: 2, actionType: 'publish_live']
        ]
    ]

    def definitionService = Mock(WorkflowDefinitionService)
    def attachmentDao = Mock(WorkflowPackageAttachmentDao)
    def service = new WorkflowBypassService(definitionService, attachmentDao)

    def 'action #action on package in step #stepId is a violation: #violation'() {
        given:
        attachmentDao.findPackagesByContentPath(SITE, PATH) >> [packageRow('pkg-1', stepId)]
        definitionService.tryLoadDefinition(SITE, 'wf') >> PUBLISH_WORKFLOW

        when:
        def result = service.check(SITE, [PATH], action)

        then:
        result.blocked == violation
        result.violations.size() == (violation ? 1 : 0)

        where:
        action               | stepId   || violation
        'request_publish'    | 'live'   || true
        'publish'            | 'live'   || false
        'reject'             | 'live'   || false
        'request_publish'    | 'draft'  || true
        'publish'            | 'draft'  || true
        'reject'             | 'draft'  || true
    }

    def 'a violation names content, package, workflow and current step'() {
        given:
        attachmentDao.findPackagesByContentPath(SITE, PATH) >> [packageRow('pkg-1', 'live')]
        definitionService.tryLoadDefinition(SITE, 'wf') >> PUBLISH_WORKFLOW

        expect:
        service.check(SITE, [PATH], 'request_publish') == [
            action    : 'request_publish',
            blocked   : true,
            violations: [[
                contentPath    : PATH,
                packageId      : 'pkg-1',
                packageTitle   : 'Spring campaign',
                workflowName   : 'Editorial',
                currentStepName: 'Go live'
            ]]
        ]
    }

    def 'a violation falls back to the ids when package title and workflow name are missing'() {
        given:
        attachmentDao.findPackagesByContentPath(SITE, PATH) >> [packageRow('pkg-1', 'draft') + [title: ' ']]
        definitionService.tryLoadDefinition(SITE, 'wf') >> PUBLISH_WORKFLOW + [name: null]

        when:
        def violation = service.check(SITE, [PATH], 'publish').violations[0]

        then:
        violation.packageTitle == 'pkg-1'
        violation.workflowName == 'wf'
    }

    def 'a workflow without publish step never blocks'() {
        given:
        attachmentDao.findPackagesByContentPath(SITE, PATH) >> [packageRow('pkg-1', 'draft')]
        definitionService.tryLoadDefinition(SITE, 'wf') >>
            [id: 'wf', steps: [[id: 'draft'], [id: 'done', actionType: 'remove_package']]]

        expect:
        !service.check(SITE, [PATH], 'request_publish').blocked
    }

    def 'a package whose workflow definition is missing never blocks'() {
        given:
        attachmentDao.findPackagesByContentPath(SITE, PATH) >> [packageRow('pkg-1', 'draft')]
        definitionService.tryLoadDefinition(SITE, 'wf') >> null

        expect:
        !service.check(SITE, [PATH], 'publish').blocked
    }

    def 'a package reached through two paths is reported once'() {
        given:
        attachmentDao.findPackagesByContentPath(SITE, PATH) >> [packageRow('pkg-1', 'draft')]
        attachmentDao.findPackagesByContentPath(SITE, '/site/website/about/index.xml') >> [packageRow('pkg-1', 'draft')]
        definitionService.tryLoadDefinition(SITE, 'wf') >> PUBLISH_WORKFLOW

        expect:
        service.check(SITE, [PATH, '/site/website/about/index.xml'], 'publish').violations*.packageId == ['pkg-1']
    }

    def 'blank paths are skipped without a lookup'() {
        when:
        def result = service.check(SITE, paths, 'publish')

        then:
        0 * attachmentDao.findPackagesByContentPath(*_)
        result == [action: 'publish', blocked: false, violations: []]

        where:
        paths << [null, [], ['  ', null]]
    }

    def 'the action is trimmed and read without regard to case'() {
        expect:
        service.check(SITE, [], ' Request_Publish ').action == 'request_publish'
    }

    def 'an unknown action is rejected'() {
        when:
        service.check(SITE, [PATH], action)

        then:
        def e = thrown(InvalidInputException)
        e.code == ApiErrorCode.INVALID_PARAMETER
        e.params == [name: 'action']

        where:
        action << ['delete', '', null]
    }

    private static Map packageRow(String packageId, String stepId) {
        return [workflow_package_id: packageId, workflow_id: 'wf', workflow_step_id: stepId, title: 'Spring campaign']
    }
}
