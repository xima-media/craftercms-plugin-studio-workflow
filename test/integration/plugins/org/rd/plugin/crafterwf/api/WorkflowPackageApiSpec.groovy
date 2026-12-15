package plugins.org.rd.plugin.crafterwf.api

import spock.lang.Shared

class WorkflowPackageApiSpec extends ApiSpecification {

    @Shared
    Map workflow

    def setupSpec() {
        workflow = fixtures.createWorkflow([
            [key: 'draft'],
            [key: 'review'],
            [key: 'sorting'],
            [key: 'assets', contentRule: [mode: 'any', pathPatterns: ['/static-assets/**']]]
        ])
    }

    def 'a created package is read back on its step'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'read back')

        when:
        def response = api.get('workflow-package/get', [workflowPackageId: packageId])

        then:
        response.success
        response.result.workflowPackage.id == packageId
        response.result.workflowPackage.workflowId == workflow.id
        response.result.workflowPackage.workflowStepId == workflow.stepIds.draft
        response.result.workflowPackage.title == "${fixtures.prefix} read back"
        response.result.contentRefs == []
    }

    def 'title and description are updated'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)

        when:
        def title = api.get('workflow-package/update-title', [workflowPackageId: packageId, title: "${fixtures.prefix} renamed"])
        def description = api.get('workflow-package/update-description',
            [workflowPackageId: packageId, description: 'updated by integration tests'])

        then:
        title.success
        description.success

        when:
        def stored = api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage

        then:
        stored.title == "${fixtures.prefix} renamed"
        stored.description == 'updated by integration tests'
    }

    def 'a due date with offset is stored as the same instant and read back in UTC'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)

        when:
        def response = api.get('workflow-package/update-due-on',
            [workflowPackageId: packageId, dueOn: '2026-12-20T10:30:00+01:00'])

        then:
        response.success
        dueOn(packageId) == '2026-12-20T09:30:00Z'
    }

    def 'an invalid due date is rejected and leaves the stored one unchanged'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)
        TestFixtures.require(api.get('workflow-package/update-due-on', [workflowPackageId: packageId, dueOn: '2026-12-20']),
            'set due date')

        when:
        def response = api.get('workflow-package/update-due-on', [workflowPackageId: packageId, dueOn: 'tomorrow'])

        then:
        !response.success
        dueOn(packageId) == '2026-12-20T00:00:00Z'
    }

    def 'attached content is listed on the package and finds the package, and can be removed again'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'attachment')

        when:
        def attach = api.get('workflow-package/attach-content',
            [workflowPackageId: packageId, contentPath: TestFixtures.CONTENT_PATH, displayName: 'Integration test content'])
        def refs = api.get('workflow-package/get', [workflowPackageId: packageId]).result.contentRefs

        then:
        attach.success
        refs*.contentPath == [TestFixtures.CONTENT_PATH]
        refs[0].displayName == 'Integration test content'

        and:
        api.get('workflow-package/details', [workflowPackageId: packageId]).result.attachments.size() == 1
        api.get('workflow-package/packages-by-content', [contentPath: TestFixtures.CONTENT_PATH])
            .result.packages*.workflowPackageId.contains(packageId)

        when:
        def remove = api.get('workflow-package/remove-attachment', [workflowPackageId: packageId, attachmentId: refs[0].id])

        then:
        remove.success
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.contentRefs == []
    }

    def 'a package moves to another step'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)

        when:
        def response = api.get('workflow-package/move',
            [workflowPackageId: packageId, workflowId: workflow.id, workflowStepId: workflow.stepIds.review, index: '0'])

        then:
        response.success
        !response.result.moveBlocked
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.workflowStepId ==
            workflow.stepIds.review
    }

    def 'a move into a step whose content rule excludes the attached content is blocked'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'blocked')
        TestFixtures.require(api.get('workflow-package/attach-content',
            [workflowPackageId: packageId, contentPath: TestFixtures.CONTENT_PATH]), 'attach content')

        when:
        def response = api.get('workflow-package/move',
            [workflowPackageId: packageId, workflowId: workflow.id, workflowStepId: workflow.stepIds.assets, index: '0'])

        then:
        response.success
        response.result.moveBlocked == true
        response.result.moveBlockedReason
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.workflowStepId ==
            workflow.stepIds.draft
    }

    def 'moving within a step renumbers it to a gap-free sequence of 1000'() {
        given:
        def stepId = workflow.stepIds.sorting
        def packageIds = (1..3).collect { fixtures.createPackage(stepId, "sorting ${it}") }

        when:
        def response = api.get('workflow-package/move',
            [workflowPackageId: packageIds[2], workflowId: workflow.id, workflowStepId: stepId, index: '0'])
        def packages = api.get('workflow/board', [workflowId: workflow.id]).result.workflowSteps
            .find { it.id == stepId }.workflowPackages

        then:
        response.success
        packages*.id == [packageIds[2], packageIds[0], packageIds[1]]
        packages*.position == [1000, 2000, 3000]
    }

    def 'an archived package keeps its data and shows its status'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)

        when:
        def response = api.get('workflow-package/archive', [workflowPackageId: packageId])

        then:
        response.success
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.status == 'archived'
    }

    def 'an unknown package is answered with 404 PACKAGE_NOT_FOUND'() {
        given:
        def unknownId = '00000000-0000-0000-0000-000000000000'

        when:
        def response = api.get('workflow-package/get', [workflowPackageId: unknownId])

        then:
        response.status == 404
        response.error.status == 404
        response.error.code == 'PACKAGE_NOT_FOUND'
        response.error.params == [workflowPackageId: unknownId]
        response.error.requestId
    }

    def 'reading a package without workflowPackageId is answered with 400 MISSING_PARAMETER'() {
        when:
        def response = api.get('workflow-package/get', [:])

        then:
        response.status == 400
        response.error.code == 'MISSING_PARAMETER'
        response.error.params == [name: 'workflowPackageId']
    }

    private String dueOn(String packageId) {
        return api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.dueOn
    }
}
