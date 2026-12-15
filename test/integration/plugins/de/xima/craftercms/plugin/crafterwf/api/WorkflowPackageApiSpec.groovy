package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Shared

class WorkflowPackageApiSpec extends ApiSpecification {

    static final String UNKNOWN_ID = '00000000-0000-0000-0000-000000000000'

    @Shared
    Map workflow

    def setupSpec() {
        workflow = fixtures.createWorkflow([
            [key: 'draft'],
            [key: 'review'],
            [key: 'sorting'],
            [key: 'assets', contentRule: [mode: 'any', pathPatterns: ['/static-assets/**']]],
            [key: 'closed', allowAddPackage: false],
            [key: 'done', actionType: 'remove_package']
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
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: workflow.stepIds.review, index: 0])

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
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: workflow.stepIds.assets, index: 0])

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
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageIds[2], workflowStepId: stepId, index: 0])
        def packages = api.get('workflow/board', [workflowId: workflow.id]).result.workflowSteps
            .find { it.id == stepId }.workflowPackages

        then:
        response.success
        packages*.id == [packageIds[2], packageIds[0], packageIds[1]]
        packages*.position == [1000, 2000, 3000]
    }

    def 'a package moved onto a remove step is removed'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'moved to done')

        when:
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: workflow.stepIds.done, index: 0])

        then:
        response.success
        response.result.id == packageId
        response.result.removed == true
        response.result.stepActionFailed == false
        api.get('workflow-package/get', [workflowPackageId: packageId]).status == 404

        and:
        api.get('audit/list', [targetType: 'package', targetId: packageId]).result.entries*.operation
            .containsAll(['package_step_changed', 'package_removed'])
    }

    def 'a package created on a remove step is removed right away'() {
        when:
        def response = api.postJson('workflow-package/create',
            [workflowStepId: workflow.stepIds.done, title: "${fixtures.prefix} created on done"])

        then:
        response.success
        response.result.removed == true
        api.get('workflow-package/get', [workflowPackageId: response.result.id]).status == 404
    }

    def 'moving #description is answered with #status #code'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)
        def body = [workflowPackageId: packageId, workflowStepId: workflow.stepIds.review] + override

        when:
        def response = api.postJson('workflow-package/move', body.findAll { it.value != null })

        then:
        response.status == status
        response.error.code == code
        response.error.params == expectedParams

        where:
        description << ['an unknown package', 'onto an unknown step', 'without workflowStepId']
        override << [[workflowPackageId: UNKNOWN_ID], [workflowStepId: UNKNOWN_ID], [workflowStepId: null]]
        status << [404, 404, 400]
        code << ['PACKAGE_NOT_FOUND', 'STEP_NOT_FOUND', 'MISSING_PARAMETER']
        expectedParams << [[workflowPackageId: UNKNOWN_ID], [workflowStepId: UNKNOWN_ID], [name: 'workflowStepId']]
    }

    def 'creating a package on #description is answered with #status #code'() {
        given:
        def stepId = stepKey ? (workflow.stepIds[stepKey] ?: UNKNOWN_ID) : null

        when:
        def body = [workflowStepId: stepId, title: 'not created'].findAll { it.value }
        def response = api.postJson('workflow-package/create', body)

        then:
        response.status == status
        response.error.code == code
        response.error.params == (stepId ? [workflowStepId: stepId] : [name: 'workflowStepId'])

        where:
        description                      | stepKey   | status | code
        'a step that allows no packages' | 'closed'  | 409    | 'ADD_PACKAGE_NOT_ALLOWED'
        'an unknown step'                | 'unknown' | 404    | 'STEP_NOT_FOUND'
        'no step'                        | null      | 400    | 'MISSING_PARAMETER'
    }

    def 'a removed package is gone with its comments and notifications, a comment on its content stays'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'removed')
        TestFixtures.require(api.get('workflow-package/attach-content',
            [workflowPackageId: packageId, contentPath: TestFixtures.CONTENT_PATH]), 'attach content')
        // Not created as fixtures, removing the package deletes them and cleanup could not archive them afterwards.
        def packageComment = TestFixtures.require(api.get('comment/create',
            [targetType: 'workflow_package', targetId: packageId, body: "${fixtures.prefix} comment"]), 'create comment')
        def notification = TestFixtures.require(api.get('notification/create', [
            title: "${fixtures.prefix} notification", targetType: 'workflow_package', targetId: packageId
        ]), 'create notification')
        def contentCommentId = fixtures.createComment('content', TestFixtures.CONTENT_PATH)

        when:
        def response = api.postJson('workflow-package/remove', [workflowPackageId: packageId])

        then:
        response.success
        response.result == [removed: true, workflowPackageId: packageId]

        and:
        def get = api.get('workflow-package/get', [workflowPackageId: packageId])
        get.status == 404
        get.error.code == 'PACKAGE_NOT_FOUND'
        !(api.get('comment/list', [targetType: 'workflow_package', targetId: packageId, includeArchived: 'true'])
            .result?.comments*.id ?: []).contains(packageComment.result.id)
        !api.get('notification/list', [includeArchived: 'true']).result.notifications*.id.contains(notification.result.id)
        api.get('comment/list', [targetType: 'content', targetId: TestFixtures.CONTENT_PATH]).result.comments*.id
            .contains(contentCommentId)

        and:
        def entries = api.get('audit/list', [targetType: 'package', targetId: packageId]).result.entries
        entries.find { it.operation == 'package_removed' }.note == "Removed package \"${fixtures.prefix} removed\""
        entries*.operation.contains('package_created')
    }

    def 'removing #description is answered with #status #code'() {
        when:
        def response = body instanceof String ? api.postRaw('workflow-package/remove', body) :
            api.postJson('workflow-package/remove', body as Map)

        then:
        response.status == status
        response.error.code == code
        response.error.params == expectedParams

        where:
        description            | body                            | status | code                | expectedParams
        'an unknown package'   | [workflowPackageId: UNKNOWN_ID] | 404    | 'PACKAGE_NOT_FOUND' | [workflowPackageId: UNKNOWN_ID]
        'without a package id' | [:]                             | 400    | 'MISSING_PARAMETER' | [name: 'workflowPackageId']
        'with a broken body'   | '{"workflowPackageId": '        | 400    | 'INVALID_PARAMETER' | [name: 'body']
    }

    def 'an unknown package is answered with 404 PACKAGE_NOT_FOUND'() {
        when:
        def response = api.get('workflow-package/get', [workflowPackageId: UNKNOWN_ID])

        then:
        response.status == 404
        response.error.status == 404
        response.error.code == 'PACKAGE_NOT_FOUND'
        response.error.params == [workflowPackageId: UNKNOWN_ID]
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
