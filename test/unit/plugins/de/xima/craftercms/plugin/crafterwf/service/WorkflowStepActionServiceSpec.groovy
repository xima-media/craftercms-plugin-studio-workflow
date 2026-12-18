package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import spock.lang.Specification

import java.time.ZonedDateTime

class WorkflowStepActionServiceSpec extends Specification {

    static final String SITE = 'site'
    static final String PACKAGE = 'pkg-1'
    static final CurrentUser CURRENT_USER = new CurrentUser(7L, 'alice')

    def definitionService = Mock(WorkflowDefinitionService)
    def packageDao = Mock(WorkflowPackageDao)
    def attachmentDao = Mock(WorkflowPackageAttachmentDao)
    def auditLogService = Mock(AuditLogService)
    def packageService = Mock(WorkflowPackageService)
    def workflowService = new WorkflowServiceStub()

    def service = newService([workflowService: workflowService])

    def 'nothing happens for a package that does not exist'() {
        given:
        packageDao.findById(SITE, PACKAGE) >> null

        expect:
        service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'draft') == [stepActionFailed: false]
    }

    def 'nothing happens on a step with action #actionType'() {
        given:
        packageOnStep([id: 'review', name: 'Review', actionType: actionType])

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'draft')

        then:
        result == [stepActionFailed: false]
        0 * auditLogService._
        0 * packageService._
        workflowService.calls.isEmpty()

        where:
        actionType << [null, 'none', 'request_publish_live']
    }

    def 'nothing happens when the step cannot be found'() {
        given:
        packageDao.findById(SITE, PACKAGE) >> packageRow('review')
        definitionService.findStep(SITE, 'wf', 'review') >> { throw new IllegalArgumentException('WorkflowStep not found') }

        expect:
        service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'draft') == [stepActionFailed: false]
    }

    def 'the remove action removes the package and names the step'() {
        given:
        packageOnStep([id: 'done', name: 'Done', actionType: 'remove_package'])

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'review')

        then:
        1 * packageService.removePackage(SITE, PACKAGE, CURRENT_USER, 'Done')
        result == [stepActionFailed: false, stepActionSucceeded: true, removed: true]
    }

    def 'a failing remove action moves the package back and records the failure'() {
        given:
        packageOnStep([id: 'done', name: 'Done', actionType: 'remove_package'])
        packageService.removePackage(*_) >> { throw new IllegalStateException('Database unavailable') }

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'review')

        then:
        1 * packageService.movePackage(SITE, PACKAGE, 'review', 0, CURRENT_USER, false, false, true)
        1 * auditLogService.record(SITE, CURRENT_USER, 'package_step_action', 'package', PACKAGE,
            { it.contains('failed') && it.contains('Database unavailable') && it.contains('moved back') })
        result == [
            stepActionFailed: true,
            message         : 'Database unavailable The package was moved back to the previous step.',
            reverted        : true,
            workflowStepId  : 'review'
        ]
    }

    def 'a publish action without content fails and moves the package back'() {
        given:
        packageOnStep([id: 'live', name: 'Go live', actionType: 'publish_live'])
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/static-assets/images/logo.png']]

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'review')

        then:
        1 * packageService.movePackage(SITE, PACKAGE, 'review', 0, CURRENT_USER, false, false, true)
        result.stepActionFailed
        result.reverted
        result.message.startsWith('Package has no content attachments. Cannot run "Publish to live".')
        workflowService.calls.isEmpty()
    }

    def 'a failing action stays on its step when there is no previous step'() {
        given:
        packageOnStep([id: 'live', name: 'Go live', actionType: 'publish_live'])
        attachmentDao.findContentRefs(SITE, PACKAGE) >> []

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, previousStepId)

        then:
        0 * packageService.movePackage(*_)
        result == [
            stepActionFailed: true,
            message         : 'Package has no content attachments. Cannot run "Publish to live".',
            reverted        : false,
            workflowStepId  : 'live'
        ]

        where:
        previousStepId << [null, ' ', 'live']
    }

    def 'publishing to staging fails when staging is not enabled'() {
        given:
        packageOnStep([id: 'staging', name: 'Staging', actionType: 'publish_staging'])
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, null)

        then:
        result.stepActionFailed
        result.message == 'Staging is not enabled. Cannot run "Publish to staging".'
        workflowService.calls.isEmpty()
    }

    def 'a publish action publishes the site content of the package to live'() {
        given:
        packageOnStep([id: 'live', name: 'Go live', actionType: 'publish_live'])
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [
            [content_path: '/site/website/index.xml'],
            [content_path: '/static-assets/images/logo.png']
        ]

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'review')

        then:
        workflowService.calls == [[SITE, ['/site/website/index.xml'], 'live']]
        1 * auditLogService.record(SITE, CURRENT_USER, 'package_step_action', 'package', PACKAGE,
            'Automatically performed "Publish to live" for 1 content item(s) in step "Go live"')
        0 * packageService.movePackage(*_)
        result == [stepActionFailed: false, stepActionSucceeded: true]
    }

    def 'a successful action moves the package on to the success step'() {
        given:
        packageOnStep([id: 'live', name: 'Go live', actionType: 'publish_live', actionSuccessStepId: 'done'])
        definitionService.findStep(SITE, 'wf', 'done') >> [id: 'done', name: 'Done']
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'review')

        then:
        1 * packageService.movePackage(SITE, PACKAGE, 'done', 0, CURRENT_USER, true, true, true) >> [workflowStepId: 'done']
        result == [stepActionFailed: false, stepActionSucceeded: true]
    }

    def 'a success step that removes the package reports the removal'() {
        given:
        packageOnStep([id: 'live', name: 'Go live', actionType: 'publish_live', actionSuccessStepId: 'done'])
        definitionService.findStep(SITE, 'wf', 'done') >> [id: 'done', name: 'Done', actionType: 'remove_package']
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]
        packageService.movePackage(SITE, PACKAGE, 'done', 0, CURRENT_USER, true, true, true) >>
            [id: PACKAGE, removed: true, stepActionFailed: false, stepActionSucceeded: true]

        expect:
        service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'review') ==
            [stepActionFailed: false, stepActionSucceeded: true, removed: true]
    }

    def 'a blocked move to the success step is reported as failure'() {
        given:
        packageOnStep([id: 'live', name: 'Go live', actionType: 'publish_live', actionSuccessStepId: 'done'])
        definitionService.findStep(SITE, 'wf', 'done') >> [id: 'done', name: 'Done']
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]
        packageService.movePackage(SITE, PACKAGE, 'done', 0, CURRENT_USER, true, true, true) >>
            [moveBlocked: true, moveBlockedReason: 'Role not allowed', workflowStepId: 'live']

        expect:
        service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'review') == [
            stepActionFailed: true,
            message         : 'Role not allowed',
            reverted        : false,
            workflowStepId  : 'live'
        ]
    }

    def 'an invalid success step moves the package back without a second audit entry'() {
        given:
        packageOnStep([id: 'live', name: 'Go live', actionType: 'publish_live', actionSuccessStepId: 'gone'])
        definitionService.findStep(SITE, 'wf', 'gone') >> { throw new IllegalArgumentException('WorkflowStep not found') }
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'review')

        then:
        1 * auditLogService.record(*_)
        1 * packageService.movePackage(SITE, PACKAGE, 'review', 0, CURRENT_USER, false, false, true)
        result.stepActionFailed
        result.message.startsWith('Step action completed but the configured success step is invalid.')
    }

    def 'a failing publish moves the package back with the error of Studio'() {
        given:
        packageOnStep([id: 'live', name: 'Go live', actionType: 'publish_live'])
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]
        workflowService.failure = new IllegalStateException('Publisher is down')

        when:
        def result = service.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, 'review')

        then:
        1 * packageService.movePackage(SITE, PACKAGE, 'review', 0, CURRENT_USER, false, false, true)
        result.message == 'Publisher is down The package was moved back to the previous step.'
    }

    def 'a publish action fails when Studio offers no workflow service'() {
        given:
        def serviceWithoutStudio = newService(null)
        packageOnStep([id: 'live', name: 'Go live', actionType: 'publish_live'])
        attachmentDao.findContentRefs(SITE, PACKAGE) >> [[content_path: '/site/website/index.xml']]

        when:
        def result = serviceWithoutStudio.onPackageEnteredStep(SITE, PACKAGE, CURRENT_USER, null)

        then:
        result.stepActionFailed
        result.message == 'Publishing service is not available. Contact your administrator.'
    }

    private WorkflowStepActionService newService(def applicationContext) {
        return new WorkflowStepActionService(
            definitionService, packageDao, attachmentDao, auditLogService, applicationContext, packageService
        )
    }

    private void packageOnStep(Map step) {
        packageDao.findById(SITE, PACKAGE) >> packageRow(step.id as String)
        definitionService.findStep(SITE, 'wf', step.id as String) >> step
    }

    private static Map packageRow(String stepId) {
        return [id: PACKAGE, workflow_id: 'wf', workflow_step_id: stepId, title: 'Spring campaign']
    }

    /**
     * Stands in for Studio's workflow service, which the service under test calls dynamically, and records each publish.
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
