package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.model.StepActionOutcome
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import plugins.de.xima.craftercms.plugin.crafterwf.util.ContentTypeSupport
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
    def stepActionService = Mock(WorkflowStepActionService)

    def service = new WorkflowPackageService(
        packageDao, attachmentDao, Mock(CommentService), definitionService, auditLogService, stepRuleService,
        Mock(ContentTypeSupport), stepActionService
    )

    def reviewStep = [id: 'review', name: 'Review', responsibleRoles: ['reviewer']]
    def backlogStep = [id: 'backlog', name: 'Backlog', responsibleRoles: []]
    def stepA = [id: 'a', name: 'A', actionType: 'publish_live']
    def stepB = [id: 'b', name: 'B', actionType: 'publish_live']
    def stepC = [id: 'c', name: 'C']

    String packageStep = 'backlog'
    List<List<String>> auditNotes = []
    List<List<String>> recordedFailures = []
    List<String> actionsRun = []

    def setup() {
        [backlogStep, reviewStep, stepA, stepB, stepC].each { step ->
            definitionService.findStep(SITE, WORKFLOW, step.id) >> step
            definitionService.findStepName(SITE, WORKFLOW, step.id) >> step.name
        }
        definitionService.loadDefinition(SITE, WORKFLOW) >> [steps: [reviewStep, backlogStep, stepA, stepB, stepC]]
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

    def 'a move to a step the transitions of its step exclude is blocked with MOVE_TRANSITION_NOT_ALLOWED'() {
        given:
        backlogStep.transitionStepIds = ['review']
        packageDao.findById(SITE, PACKAGE) >> packageIn('backlog')

        when:
        def result = service.movePackage(SITE, PACKAGE, 'c', 0, CURRENT_USER)

        then:
        result.moveBlocked == [code: ApiErrorCode.MOVE_TRANSITION_NOT_ALLOWED, params: [workflowStepId: 'c']]
        result.workflowStepId == 'backlog'
        0 * stepRuleService.validateMoveToStep(*_)
        0 * packageDao.moveIntoStepOrder(*_)
        0 * auditLogService.record(*_)
    }

    def 'a move the content rule of the target step rejects is blocked with its code and params'() {
        given:
        def params = [workflowStepId: 'c', contentPath: CONTENT_PATH]
        packageDao.findById(SITE, PACKAGE) >> packageIn('backlog')

        when:
        def result = service.movePackage(SITE, PACKAGE, 'c', 0, CURRENT_USER)

        then:
        1 * stepRuleService.validateMoveToStep(SITE, stepC, PACKAGE) >>
            [allowed: false, code: ApiErrorCode.MOVE_CONTENT_NOT_ALLOWED, params: params]
        result.moveBlocked == [code: ApiErrorCode.MOVE_CONTENT_NOT_ALLOWED, params: params]
        result.workflowStepId == 'backlog'
        0 * packageDao.moveIntoStepOrder(*_)
    }

    def 'a listener moves edited content back to its step whatever responsibility, transitions and content rule say'() {
        given:
        reviewStep.transitionStepIds = ['done']
        packageDao.findByWorkflowAndContentPath(SITE, WORKFLOW, CONTENT_PATH) >> packageIn('review')
        packageDao.findById(SITE, PACKAGE) >> packageIn('review')
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: CONTENT_PATH]]
        stepActionService.runEnteredStepAction(*_) >> StepActionOutcome.none()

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

    def 'renaming to #description is rejected with #code and changes nothing'() {
        given:
        packageDao.findById(SITE, PACKAGE) >> packageIn('review')

        when:
        service.updatePackageTitle(SITE, PACKAGE, title, CURRENT_USER)

        then:
        def e = thrown(InvalidInputException)
        e.code == code
        e.params == [name: 'title']
        0 * packageDao.updateTitle(*_)
        0 * auditLogService.record(*_)

        where:
        description         | title       | code
        'a blank title'     | '   '       | ApiErrorCode.MISSING_PARAMETER
        'a too long title'  | 'x' * 513   | ApiErrorCode.INVALID_PARAMETER
    }

    def 'a too long description is rejected with INVALID_PARAMETER and changes nothing'() {
        given:
        packageDao.findById(SITE, PACKAGE) >> packageIn('review')

        when:
        service.updatePackageDescription(SITE, PACKAGE, 'x' * 10001, CURRENT_USER)

        then:
        def e = thrown(InvalidInputException)
        e.code == ApiErrorCode.INVALID_PARAMETER
        e.params == [name: 'description']
        0 * packageDao.updateDescription(*_)
        0 * auditLogService.record(*_)
    }

    def 'removing an attachment the package does not have deletes and records nothing'() {
        given:
        packageDao.findById(SITE, PACKAGE) >> packageIn('review')
        attachmentDao.findContentRefInPackage(SITE, PACKAGE, 'ref-of-other') >> null

        when:
        service.removeAttachment(SITE, PACKAGE, 'ref-of-other', CURRENT_USER)

        then:
        def e = thrown(NotFoundException)
        e.code == ApiErrorCode.ATTACHMENT_NOT_FOUND
        e.params == [attachmentId: 'ref-of-other']
        0 * attachmentDao.deleteContentRefInPackage(*_)
        0 * auditLogService.record(*_)
    }

    def 'removing an attachment of the package deletes it within the package and records its name'() {
        given:
        packageDao.findById(SITE, PACKAGE) >> packageIn('review')
        attachmentDao.findContentRefInPackage(SITE, PACKAGE, 'ref-1') >>
            [id: 'ref-1', display_name: 'Home', content_path: CONTENT_PATH]

        when:
        service.removeAttachment(SITE, PACKAGE, 'ref-1', CURRENT_USER)

        then:
        1 * attachmentDao.deleteContentRefInPackage(SITE, PACKAGE, 'ref-1') >> true
        1 * auditLogService.record(SITE, CURRENT_USER, _, _, PACKAGE, 'Removed content "Home" from package "Page: Home"')
    }

    def 'listing the attachments of an unknown package is rejected with PACKAGE_NOT_FOUND'() {
        when:
        service.getAttachmentsForUi(SITE, 'unknown', '')

        then:
        def e = thrown(NotFoundException)
        e.code == ApiErrorCode.PACKAGE_NOT_FOUND
        0 * attachmentDao.findContentRefs(*_)
    }

    def 'a failing step action records the failure and moves the package back to where the user took it from'() {
        given:
        trackPackageMoves()
        stepActionsReturn(a: [publishFailed('a')])

        when:
        def result = service.movePackage(SITE, PACKAGE, 'a', 0, CURRENT_USER)

        then:
        packageStep == 'backlog'
        auditNotes == [['package_step_changed', 'Moved package "Page: Home" from "Backlog" to "A"']]
        recordedFailures == [['a', 'Publisher is down The package was moved back to the previous step.']]
        result.stepActionError == [code: ApiErrorCode.STEP_ACTION_PUBLISH_FAILED, params: [workflowStepId: 'a']]
        result.reverted
        result.workflowStepId == 'backlog'
    }

    def 'a failure the step action has already recorded gets no second audit entry'() {
        given:
        trackPackageMoves()
        def params = [workflowStepId: 'a', successStepId: 'gone']
        stepActionsReturn(a: [StepActionOutcome.failed(ApiErrorCode.STEP_ACTION_INVALID_SUCCESS_STEP, params,
            'Invalid success step', true)])

        when:
        def result = service.movePackage(SITE, PACKAGE, 'a', 0, CURRENT_USER)

        then:
        recordedFailures.isEmpty()
        packageStep == 'backlog'
        result.stepActionError == [code: ApiErrorCode.STEP_ACTION_INVALID_SUCCESS_STEP, params: params]
        result.reverted
    }

    def 'a failing step action on a new package leaves it in its step'() {
        given:
        packageStep = 'a'
        trackPackageMoves()
        packageDao.insertAtEnd(*_) >> packageIn('a')
        stepA.allowAddPackage = true
        stepActionsReturn(a: [publishFailed('a')])

        when:
        def result = service.createPackageInWorkflow(SITE, WORKFLOW, 'a', 'Page: Home', '', null, CURRENT_USER)

        then:
        0 * packageDao.moveIntoStepOrder(*_)
        recordedFailures == [['a', 'Publisher is down']]
        result.stepActionError == [code: ApiErrorCode.STEP_ACTION_PUBLISH_FAILED, params: [workflowStepId: 'a']]
        !result.reverted
        result.workflowStepId == 'a'
    }

    def 'a new package in two steps that lead to each other stops when its first step is entered the third time'() {
        given:
        packageStep = 'a'
        trackPackageMoves()
        packageDao.insertAtEnd(*_) >> packageIn('a')
        stepA.allowAddPackage = true
        stepActionsReturn(a: [StepActionOutcome.advance(stepB)], b: [StepActionOutcome.advance(stepA)])

        when:
        def result = service.createPackageInWorkflow(SITE, WORKFLOW, 'a', 'Page: Home', '', null, CURRENT_USER)

        then:
        actionsRun == ['a', 'b', 'a', 'b']
        packageStep == 'b'
        recordedFailures == [['a', 'Stopped the step actions because the package entered step "A" more than 2 times. ' +
            'The package was moved back to the previous step.']]
        result.stepActionError == [code: ApiErrorCode.STEP_ACTION_LOOP, params: [workflowStepId: 'a']]
        result.reverted
        result.workflowStepId == 'b'
    }

    def 'a failure later in the chain of a new package moves it back to the step before'() {
        given:
        packageStep = 'a'
        trackPackageMoves()
        packageDao.insertAtEnd(*_) >> packageIn('a')
        stepA.allowAddPackage = true
        stepActionsReturn(a: [StepActionOutcome.advance(stepB)], b: [publishFailed('b')])

        when:
        def result = service.createPackageInWorkflow(SITE, WORKFLOW, 'a', 'Page: Home', '', null, CURRENT_USER)

        then:
        packageStep == 'a'
        recordedFailures == [['b', 'Publisher is down The package was moved back to the previous step.']]
        result.stepActionError == [code: ApiErrorCode.STEP_ACTION_PUBLISH_FAILED, params: [workflowStepId: 'b']]
        result.reverted
        result.workflowStepId == 'a'
    }

    def 'a chain over two steps runs both actions and records both moves'() {
        given:
        trackPackageMoves()
        stepActionsReturn(a: [StepActionOutcome.advance(stepB)], b: [StepActionOutcome.advance(stepC)],
            c: [StepActionOutcome.none()])

        when:
        def result = service.movePackage(SITE, PACKAGE, 'a', 0, CURRENT_USER)

        then:
        actionsRun == ['a', 'b', 'c']
        packageStep == 'c'
        auditNotes == [
            ['package_step_changed', 'Moved package "Page: Home" from "Backlog" to "A"'],
            ['package_step_changed', 'Moved package "Page: Home" from "A" to "B"'],
            ['package_step_changed', 'Moved package "Page: Home" from "B" to "C"']
        ]
        !result.stepActionError
        result.workflowStepId == 'c'
    }

    def 'a failure in the follow-up step moves the package back to the step before it'() {
        given:
        trackPackageMoves()
        stepActionsReturn(a: [StepActionOutcome.advance(stepB)], b: [publishFailed('b')])

        when:
        def result = service.movePackage(SITE, PACKAGE, 'a', 0, CURRENT_USER)

        then:
        packageStep == 'a'
        recordedFailures == [['b', 'Publisher is down The package was moved back to the previous step.']]
        auditNotes.size() == 2
        result.stepActionError == [code: ApiErrorCode.STEP_ACTION_PUBLISH_FAILED, params: [workflowStepId: 'b']]
        result.reverted
        result.workflowStepId == 'a'
    }

    def 'a remove step as follow-up step removes the package'() {
        given:
        trackPackageMoves()
        stepActionsReturn(a: [StepActionOutcome.advance(stepB)], b: [StepActionOutcome.remove()])

        when:
        def result = service.movePackage(SITE, PACKAGE, 'a', 0, CURRENT_USER)

        then:
        1 * packageDao.delete(SITE, PACKAGE) >> true
        auditNotes.last() == ['package_removed', 'Removed package "Page: Home" automatically in step "B"']
        result == [id: PACKAGE, removed: true]
    }

    def 'a failing removal records the failure and moves the package back'() {
        given:
        trackPackageMoves()
        stepActionsReturn(b: [StepActionOutcome.remove()])
        packageDao.delete(SITE, PACKAGE) >> { throw new IllegalStateException('Database unavailable') }

        when:
        def result = service.movePackage(SITE, PACKAGE, 'b', 0, CURRENT_USER)

        then:
        packageStep == 'backlog'
        recordedFailures == [['b', 'Database unavailable The package was moved back to the previous step.']]
        result.stepActionError == [code: ApiErrorCode.STEP_ACTION_REMOVE_FAILED, params: [workflowStepId: 'b']]
        result.reverted
        !result.removed
    }

    def 'two steps that lead to each other stop when a step is entered the third time'() {
        given:
        trackPackageMoves()
        stepActionsReturn(a: [StepActionOutcome.advance(stepB)], b: [StepActionOutcome.advance(stepA)])

        when:
        def result = service.movePackage(SITE, PACKAGE, 'a', 0, CURRENT_USER)

        then:
        actionsRun == ['a', 'b', 'a', 'b']
        packageStep == 'b'
        auditNotes == [
            ['package_step_changed', 'Moved package "Page: Home" from "Backlog" to "A"'],
            ['package_step_changed', 'Moved package "Page: Home" from "A" to "B"'],
            ['package_step_changed', 'Moved package "Page: Home" from "B" to "A"'],
            ['package_step_changed', 'Moved package "Page: Home" from "A" to "B"'],
            ['package_step_changed', 'Moved package "Page: Home" from "B" to "A"']
        ]
        recordedFailures == [['a', 'Stopped the step actions because the package entered step "A" more than 2 times. ' +
            'The package was moved back to the previous step.']]
        result.stepActionError == [code: ApiErrorCode.STEP_ACTION_LOOP, params: [workflowStepId: 'a']]
        result.reverted
        result.workflowStepId == 'b'
    }

    def 'a step entered twice in one move does not stop the chain'() {
        given:
        trackPackageMoves()
        stepActionsReturn(a: [StepActionOutcome.advance(stepB), StepActionOutcome.advance(stepC)],
            b: [StepActionOutcome.advance(stepA)], c: [StepActionOutcome.none()])

        when:
        def result = service.movePackage(SITE, PACKAGE, 'a', 0, CURRENT_USER)

        then:
        actionsRun == ['a', 'b', 'a', 'c']
        packageStep == 'c'
        recordedFailures.isEmpty()
        !result.stepActionError
        result.workflowStepId == 'c'
    }

    /**
     * Lets the package DAO keep the step of the package across moves and collects every audit entry and every failure
     * recorded through the step action service.
     */
    private void trackPackageMoves() {
        packageDao.findById(SITE, PACKAGE) >> { packageIn(packageStep) }
        packageDao.moveIntoStepOrder(SITE, PACKAGE, _, _, USER) >> { args ->
            packageStep = args[2]
            return packageIn(packageStep)
        }
        auditLogService.record(*_) >> { args ->
            auditNotes << [args[2] as String, args[5] as String]
            return null
        }
        stepActionService.recordFailure(*_) >> { args ->
            recordedFailures << [args[3].id as String, args[4] as String]
        }
    }

    /**
     * Lets the step action service answer for each step with its outcomes in turn, repeating the last one, and collects
     * the steps whose action ran.
     *
     * @param outcomes the outcomes per step ID, a step without an entry needs no follow-up.
     */
    private void stepActionsReturn(Map<String, List<StepActionOutcome>> outcomes) {
        stepActionService.runEnteredStepAction(SITE, _, _, CURRENT_USER) >> { args ->
            def stepId = args[2].id as String
            actionsRun << stepId
            def queue = outcomes[stepId]
            if (!queue) {
                return StepActionOutcome.none()
            }
            return queue.size() > 1 ? queue.remove(0) : queue[0]
        }
    }

    private static StepActionOutcome publishFailed(String stepId) {
        return StepActionOutcome.failed(ApiErrorCode.STEP_ACTION_PUBLISH_FAILED, [workflowStepId: stepId], 'Publisher is down')
    }

    private static Map packageIn(String stepId) {
        [id: PACKAGE, workflow_id: WORKFLOW, workflow_step_id: stepId, title: 'Page: Home']
    }
}
