package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import spock.lang.Specification

class WorkflowPackageServiceSpec extends Specification {

    static final String SITE = 'site'
    static final String WORKFLOW = 'wf'
    static final String PACKAGE = 'pkg-1'
    static final String CONTENT_PATH = '/site/website/index.xml'
    static final Long USER = 7L
    static final CurrentUser CURRENT_USER = new CurrentUser(USER, 'alice')

    def packageDao = Mock(WorkflowPackageDao)
    def attachmentDao = Mock(WorkflowPackageAttachmentDao)
    def definitionService = Mock(WorkflowDefinitionService)
    def auditLogService = Mock(AuditLogService)
    def stepRuleService = Mock(StepRuleService)

    def service = new WorkflowPackageService(
        packageDao, attachmentDao, Mock(CommentService), definitionService, auditLogService, stepRuleService
    )

    def reviewStep = [id: 'review', name: 'Review', responsibleRoles: ['reviewer']]
    def backlogStep = [id: 'backlog', name: 'Backlog', responsibleRoles: []]

    def setup() {
        definitionService.findStep(SITE, WORKFLOW, 'backlog') >> backlogStep
        definitionService.findStep(SITE, WORKFLOW, 'review') >> reviewStep
        definitionService.loadDefinition(SITE, WORKFLOW) >> [steps: [reviewStep, backlogStep]]
        stepRuleService.validateMoveToStep(*_) >> [allowed: true]
    }

    def 'removing a package without the acting user deletes nothing'() {
        given:
        packageDao.findById(SITE, PACKAGE) >> packageIn('review')

        when:
        service.removePackage(SITE, PACKAGE, null)

        then:
        thrown(IllegalArgumentException)
        0 * packageDao.delete(*_)
        0 * auditLogService.record(*_)
    }

    def 'creating a package without the acting user reads and writes nothing'() {
        when:
        service.createPackage(SITE, 'backlog', 'Title', '', null, null)

        then:
        thrown(IllegalArgumentException)
        0 * definitionService._
        0 * packageDao._
        0 * auditLogService._
    }

    def 'a user move out of a step requires responsibility for that step'() {
        given:
        packageDao.findById(SITE, PACKAGE) >> packageIn('review')
        stepRuleService.requireResponsibleForStep(SITE, reviewStep) >> {
            throw new AccessDeniedException(ApiErrorCode.NOT_RESPONSIBLE_FOR_STEP, [workflowStepId: 'review'], 'denied')
        }

        when:
        service.movePackage(SITE, PACKAGE, 'backlog', 0, CURRENT_USER)

        then:
        thrown(AccessDeniedException)
        0 * packageDao.moveIntoStepOrder(*_)
    }

    def 'a listener moves edited content back to its step whatever responsibility, transitions and content rule say'() {
        given:
        reviewStep.transitionStepIds = ['done']
        packageDao.findByWorkflowAndContentPath(SITE, WORKFLOW, CONTENT_PATH) >> packageIn('review')
        packageDao.findById(SITE, PACKAGE) >> packageIn('review')
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: CONTENT_PATH]]

        when:
        def result = service.enrollContentFromListener(
            SITE, WORKFLOW, [stepId: 'backlog', packageNamePrefix: 'Page: '], CONTENT_PATH, '/page/home', CURRENT_USER
        )

        then:
        0 * stepRuleService.requireResponsibleForStep(*_)
        0 * stepRuleService.validateMoveToStep(*_)
        1 * packageDao.moveIntoStepOrder(SITE, PACKAGE, 'backlog', 0, USER)
        result.moved
    }

    private static Map packageIn(String stepId) {
        [id: PACKAGE, workflow_id: WORKFLOW, workflow_step_id: stepId, title: 'Page: Home']
    }
}
