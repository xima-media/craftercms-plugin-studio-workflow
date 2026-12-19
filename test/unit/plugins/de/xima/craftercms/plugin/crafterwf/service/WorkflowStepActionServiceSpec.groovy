package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.commons.security.exception.ActionDeniedException
import org.craftercms.studio.api.v2.service.publish.PublishService
import org.craftercms.studio.api.v2.service.workflow.WorkflowService
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.model.StepActionOutcome
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import spock.lang.Specification

import java.time.ZonedDateTime

class WorkflowStepActionServiceSpec extends Specification {

    static final String SITE = 'site'
    static final String PACKAGE = 'pkg-1'
    static final CurrentUser CURRENT_USER = new CurrentUser(7L, 'alice')
    static final Map PACKAGE_ROW = [id: PACKAGE, workflow_id: 'wf', workflow_step_id: 'live', title: 'Spring campaign']

    def definitionService = Mock(WorkflowDefinitionService)
    def attachmentDao = Mock(WorkflowPackageAttachmentDao)
    def auditLogService = Mock(AuditLogService)
    def workflowService = new WorkflowServiceStub()
    def studioWorkflowService = Stub(WorkflowService) {
        publish(*_) >> { List args -> workflowService.publish(*args) }
    }

    def service = new WorkflowStepActionService(
        definitionService, attachmentDao, auditLogService,
        new PublishingEnvironmentSupport(Stub(PublishService)), studioWorkflowService
    )

    def 'nothing follows on a step with action #actionType'() {
        when:
        def outcome = service.runEnteredStepAction(SITE, PACKAGE_ROW, [id: 'review', name: 'Review', actionType: actionType],
            CURRENT_USER)

        then:
        outcome.kind == StepActionOutcome.NONE
        0 * auditLogService._
        workflowService.calls.isEmpty()

        where:
        actionType << [null, 'none', 'request_publish_live']
    }

    def 'the remove action asks for the removal and records nothing itself'() {
        when:
        def outcome = service.runEnteredStepAction(SITE, PACKAGE_ROW, [id: 'done', name: 'Done', actionType: 'remove_package'],
            CURRENT_USER)

        then:
        outcome.kind == StepActionOutcome.REMOVE
        0 * auditLogService._
    }

    def 'a publish action without content fails without an audit entry of its own'() {
        given:
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/static-assets/images/logo.png']]

        when:
        def outcome = service.runEnteredStepAction(SITE, PACKAGE_ROW, liveStep(), CURRENT_USER)

        then:
        outcome.kind == StepActionOutcome.FAILED
        outcome.code == ApiErrorCode.STEP_ACTION_NO_CONTENT
        outcome.params == [workflowStepId: 'live']
        outcome.message == 'Package has no content attachments. Cannot run "Publish to live".'
        !outcome.alreadyAudited
        0 * auditLogService._
        workflowService.calls.isEmpty()
    }

    def 'publishing to staging fails when staging is not enabled'() {
        given:
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]

        when:
        def outcome = service.runEnteredStepAction(SITE, PACKAGE_ROW,
            [id: 'staging', name: 'Staging', actionType: 'publish_staging'], CURRENT_USER)

        then:
        outcome.kind == StepActionOutcome.FAILED
        outcome.code == ApiErrorCode.STEP_ACTION_STAGING_DISABLED
        outcome.params == [workflowStepId: 'staging']
        outcome.message == 'Staging is not enabled. Cannot run "Publish to staging".'
        workflowService.calls.isEmpty()
    }

    def 'a publish action publishes the site content of the package to live'() {
        given:
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [
            [content_path: '/site/website/index.xml'],
            [content_path: '/static-assets/images/logo.png']
        ]

        when:
        def outcome = service.runEnteredStepAction(SITE, PACKAGE_ROW, liveStep(), CURRENT_USER)

        then:
        workflowService.calls == [[SITE, ['/site/website/index.xml'], 'live']]
        1 * auditLogService.record(SITE, CURRENT_USER, 'package_step_action', 'package', PACKAGE,
            'Automatically performed "Publish to live" for 1 content item(s) in step "Go live"')
        outcome.kind == StepActionOutcome.NONE
    }

    def 'a success step that is the step itself needs no follow-up'() {
        given:
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]

        expect:
        service.runEnteredStepAction(SITE, PACKAGE_ROW, liveStep(actionSuccessStepId: 'live'), CURRENT_USER).kind ==
            StepActionOutcome.NONE
    }

    def 'a successful action names the success step to move on to'() {
        given:
        def doneStep = [id: 'done', name: 'Done']
        definitionService.findStep(SITE, 'wf', 'done') >> doneStep
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]

        when:
        def outcome = service.runEnteredStepAction(SITE, PACKAGE_ROW, liveStep(actionSuccessStepId: 'done'), CURRENT_USER)

        then:
        outcome.kind == StepActionOutcome.ADVANCE
        outcome.targetStep == doneStep
    }

    def 'an invalid success step fails without a second audit entry'() {
        given:
        definitionService.findStep(SITE, 'wf', 'gone') >> { throw new IllegalArgumentException('WorkflowStep not found') }
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]

        when:
        def outcome = service.runEnteredStepAction(SITE, PACKAGE_ROW, liveStep(actionSuccessStepId: 'gone'), CURRENT_USER)

        then:
        1 * auditLogService.record(*_)
        outcome.kind == StepActionOutcome.FAILED
        outcome.code == ApiErrorCode.STEP_ACTION_INVALID_SUCCESS_STEP
        outcome.params == [workflowStepId: 'live', successStepId: 'gone']
        outcome.message == 'Step action completed but the configured success step is invalid.'
        outcome.alreadyAudited
    }

    def 'a publish that fails with #failure.class.simpleName fails with #code and the error of Studio for the audit log'() {
        given:
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]
        workflowService.failure = failure

        when:
        def outcome = service.runEnteredStepAction(SITE, PACKAGE_ROW, liveStep(), CURRENT_USER)

        then:
        outcome.kind == StepActionOutcome.FAILED
        outcome.code == code
        outcome.params == [workflowStepId: 'live']
        outcome.message == failure.message
        0 * auditLogService._

        where:
        failure << [
            new IllegalStateException('Publisher is down'),
            new ActionDeniedException('Publisher is down'),
            new IllegalStateException('Publisher is down', new ActionDeniedException('denied'))
        ]
        code << [
            ApiErrorCode.STEP_ACTION_PUBLISH_FAILED,
            ApiErrorCode.STEP_ACTION_PUBLISH_NOT_PERMITTED,
            ApiErrorCode.STEP_ACTION_PUBLISH_NOT_PERMITTED
        ]
    }

    def 'an action the publish does not know fails with STEP_ACTION_FAILED without publishing'() {
        when:
        def result = service.executeAction(SITE, 'unknown_action', ['/site/website/index.xml'],
            [live: 'live', staging: 'staging'])

        then:
        result.success == false
        result.errorCode == ApiErrorCode.STEP_ACTION_FAILED
        result.errorMessage == 'Unsupported step action: unknown_action'
        workflowService.calls.isEmpty()
    }

    def 'running an action without the acting user is rejected'() {
        when:
        service.runEnteredStepAction(SITE, PACKAGE_ROW, liveStep(), null)

        then:
        thrown(IllegalArgumentException)
        workflowService.calls.isEmpty()
    }

    def 'a failure is recorded with the action and the name of the step'() {
        when:
        service.recordFailure(SITE, CURRENT_USER, PACKAGE, liveStep(), 'Publisher is down')

        then:
        1 * auditLogService.record(SITE, CURRENT_USER, 'package_step_action', 'package', PACKAGE,
            'Automatic step action "Publish to live" failed in step "Go live": Publisher is down')
    }

    private static Map liveStep(Map extra = [:]) {
        return [id: 'live', name: 'Go live', actionType: 'publish_live'] + extra
    }

    /**
     * Stands in for the publish of Studio's workflow service and records each publish.
     */
    static class WorkflowServiceStub {

        List<List> calls = []
        Exception failure

        /**
         * Records the site, paths and target of a publish, or throws the configured failure instead.
         *
         * @param siteId the site.
         * @param paths the content paths to publish.
         * @param dependencies the dependencies, ignored.
         * @param target the publishing target.
         * @param schedule the publish time, ignored.
         * @param comment the publish comment, ignored.
         * @throws Exception the configured failure, when one is set.
         */
        void publish(String siteId, List<String> paths, List<String> dependencies, String target, ZonedDateTime schedule,
                     String comment) {
            if (failure) {
                throw failure
            }
            calls << [siteId, paths, target]
        }
    }
}
