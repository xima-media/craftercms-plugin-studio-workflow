package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Requires
import spock.lang.Shared

class WorkflowPackageApiSpec extends ApiSpecification {

    static final String UNKNOWN_ID = '00000000-0000-0000-0000-000000000000'
    /** Marks a body field the request leaves out, as opposed to sending it as null. */
    static final Object MISSING = new Object()

    @Shared
    Map workflow

    def setupSpec() {
        workflow = fixtures.createWorkflow([
            [key: 'draft'],
            [key: 'review'],
            [key: 'sorting'],
            [key: 'assets', contentRule: [mode: 'any', pathPatterns: ['/static-assets/**']]],
            [key: 'closed', allowAddPackage: false],
            [key: 'done', actionType: 'remove_package'],
            [key: 'publish', actionType: 'publish_live']
        ])
    }

    @Shared
    Map responsibilityWorkflow

    /**
     * Creates on first use a workflow whose steps `foreign` and `guarded` name a role the token user lacks, whose step
     * `own` names one of the token user's roles, and whose steps `foreign` and `own` move on only to `target`.
     *
     * @return the workflow id under `id` and the step ids per key under `stepIds`.
     */
    Map responsibility() {
        if (!responsibilityWorkflow) {
            def ownRole = api.get('workflow/board', [workflowId: workflow.id]).result.currentUser.roles[0]
            assert ownRole, 'the token user needs a role in the site'
            def foreignRole = fixtures.prefix
            responsibilityWorkflow = fixtures.createWorkflow([
                [key: 'foreign', responsibleRoles: [foreignRole], transitions: ['target']],
                [key: 'own', responsibleRoles: [ownRole], transitions: ['target']],
                [key: 'target'],
                [key: 'other'],
                [key: 'guarded', responsibleRoles: [foreignRole]]
            ])
        }
        return responsibilityWorkflow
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

    def 'the comments of a package carry their author as a person'() {
        given:
        def admin = api.currentUser()
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'comment author')
        def commentId = fixtures.createComment('workflow_package', packageId)

        when:
        def response = api.get('workflow-package/get', [workflowPackageId: packageId])

        then:
        response.success
        response.result.comments.find { it.id == commentId }.author == [
            username: admin.username, firstName: admin.firstName ?: null, lastName: admin.lastName ?: null
        ]
    }

    def 'title and description are updated'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)

        when:
        def title = api.postJson('workflow-package/update-title',
            [workflowPackageId: packageId, title: "${fixtures.prefix} renamed"])
        def description = api.postJson('workflow-package/update-description',
            [workflowPackageId: packageId, description: 'updated by integration tests'])

        then:
        title.success
        title.result.title == "${fixtures.prefix} renamed"
        description.success
        description.result.description == 'updated by integration tests'

        when:
        def stored = api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage

        then:
        stored.title == "${fixtures.prefix} renamed"
        stored.description == 'updated by integration tests'
    }

    def 'a description is cleared with #value'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)
        TestFixtures.require(api.postJson('workflow-package/update-description',
            [workflowPackageId: packageId, description: 'to be cleared']), 'set description')

        when:
        def response = api.postJson('workflow-package/update-description', [workflowPackageId: packageId, description: value])

        then:
        response.success
        !api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.description

        where:
        value << [null, '']
    }

    def 'a due date with offset is stored as the same instant and read back in UTC'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)

        when:
        def response = api.postJson('workflow-package/update-due-on',
            [workflowPackageId: packageId, dueOn: '2026-12-20T10:30:00+01:00'])

        then:
        response.success
        response.result.dueOn == '2026-12-20T09:30:00Z'
        dueOn(packageId) == '2026-12-20T09:30:00Z'
    }

    def 'a due date is cleared with #value'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)
        TestFixtures.require(api.postJson('workflow-package/update-due-on', [workflowPackageId: packageId, dueOn: '2026-12-20']),
            'set due date')

        when:
        def response = api.postJson('workflow-package/update-due-on', [workflowPackageId: packageId, dueOn: value])

        then:
        response.success
        dueOn(packageId) == null

        where:
        value << [null, '']
    }

    def 'an invalid due date is answered with 400 INVALID_PARAMETER and leaves the stored one unchanged'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)
        TestFixtures.require(api.postJson('workflow-package/update-due-on', [workflowPackageId: packageId, dueOn: '2026-12-20']),
            'set due date')

        when:
        def response = api.postJson('workflow-package/update-due-on', [workflowPackageId: packageId, dueOn: 'tomorrow'])

        then:
        response.status == 400
        response.error.code == 'INVALID_PARAMETER'
        response.error.params == [name: 'dueOn']
        dueOn(packageId) == '2026-12-20T00:00:00Z'
    }

    def 'update-title #description is answered with #status #code and changes nothing'() {
        given:
        def packageId = createUnchangedPackage()

        when:
        def response = api.postJson('workflow-package/update-title', body(packageId, values))

        then:
        response.status == status
        response.error.code == code
        response.error.params == (name ? [name: name] : [workflowPackageId: UNKNOWN_ID])
        unchanged(packageId)

        where:
        description             | values                                      | status | code                | name
        'without a title'       | [title: MISSING]                            | 400    | 'MISSING_PARAMETER' | 'title'
        'with a blank title'    | [title: '  ']                               | 400    | 'MISSING_PARAMETER' | 'title'
        'with 513 characters'   | [title: 'x' * 513]                          | 400    | 'INVALID_PARAMETER' | 'title'
        'with an object title'  | [title: [text: 'x']]                        | 400    | 'INVALID_PARAMETER' | 'title'
        'with a number title'   | [title: 42]                                 | 400    | 'INVALID_PARAMETER' | 'title'
        'with a number id'      | [workflowPackageId: 42, title: 'x']         | 400    | 'INVALID_PARAMETER' | 'workflowPackageId'
        'without a package id'  | [workflowPackageId: MISSING, title: 'x']    | 400    | 'MISSING_PARAMETER' | 'workflowPackageId'
        'of an unknown package' | [workflowPackageId: UNKNOWN_ID, title: 'x'] | 404    | 'PACKAGE_NOT_FOUND' | null
    }

    def 'update-description #description is answered with #status #code and changes nothing'() {
        given:
        def packageId = createUnchangedPackage()

        when:
        def response = api.postJson('workflow-package/update-description', body(packageId, values))

        then:
        response.status == status
        response.error.code == code
        response.error.params == (name ? [name: name] : [workflowPackageId: UNKNOWN_ID])
        unchanged(packageId)

        where:
        description             | values                                           | status | code                | name
        'without a description' | [:]                                              | 400    | 'MISSING_PARAMETER' | 'description'
        'with 10001 characters' | [description: 'x' * 10001]                       | 400    | 'INVALID_PARAMETER' | 'description'
        'of an unknown package' | [workflowPackageId: UNKNOWN_ID, description: ''] | 404    | 'PACKAGE_NOT_FOUND' | null
    }

    def 'update-due-on #description is answered with #status #code and changes nothing'() {
        given:
        def packageId = createUnchangedPackage()

        when:
        def response = api.postJson('workflow-package/update-due-on', body(packageId, values))

        then:
        response.status == status
        response.error.code == code
        response.error.params == (name ? [name: name] : [workflowPackageId: UNKNOWN_ID])
        unchanged(packageId)

        where:
        description             | values                                       | status | code                | name
        'without a due date'    | [:]                                          | 400    | 'MISSING_PARAMETER' | 'dueOn'
        'of an unknown package' | [workflowPackageId: UNKNOWN_ID, dueOn: null] | 404    | 'PACKAGE_NOT_FOUND' | null
    }

    def 'attached content is listed on the package and finds the package, and can be removed again'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'attachment')

        when:
        def attach = api.postJson('workflow-package/attach-content',
            [workflowPackageId: packageId, contentPath: TestFixtures.CONTENT_PATH, displayName: 'Integration test content'])
        def refs = api.get('workflow-package/get', [workflowPackageId: packageId]).result.contentRefs

        then:
        attach.success
        attach.result.id == refs[0].id
        attach.result.name == 'Integration test content'
        refs*.contentPath == [TestFixtures.CONTENT_PATH]
        refs[0].displayName == 'Integration test content'

        and:
        api.get('workflow-package/details', [workflowPackageId: packageId]).result.attachments*.id == [refs[0].id]
        api.get('workflow-package/packages-by-content', [contentPath: TestFixtures.CONTENT_PATH])
            .result.packages*.workflowPackageId.contains(packageId)

        when:
        def again = api.postJson('workflow-package/attach-content',
            [workflowPackageId: packageId, contentPath: TestFixtures.CONTENT_PATH, displayName: 'Other name'])

        then:
        again.success
        again.result.id == refs[0].id
        again.result.name == 'Integration test content'

        when:
        def remove = api.postJson('workflow-package/remove-attachment', [workflowPackageId: packageId, attachmentId: refs[0].id])

        then:
        remove.success
        remove.result == [removed: true, attachmentId: refs[0].id]
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.contentRefs == []
        api.get('audit/list', [targetType: 'package', targetId: packageId]).result.entries*.note
            .contains("Removed content \"Integration test content\" from package \"${fixtures.prefix} attachment\"" as String)
    }

    def 'removing the attachment of another package is answered with 404 ATTACHMENT_NOT_FOUND and changes nothing'() {
        given:
        def packageA = fixtures.createPackage(workflow.stepIds.draft, 'package A')
        def packageB = fixtures.createPackage(workflow.stepIds.draft, 'package B')
        def attachmentId = TestFixtures.require(api.postJson('workflow-package/attach-content',
            [workflowPackageId: packageB, contentPath: TestFixtures.CONTENT_PATH]), 'attach content').result.id
        def auditBefore = [packageA, packageB].collect { auditTotal(it) }

        when:
        def response = api.postJson('workflow-package/remove-attachment',
            [workflowPackageId: packageA, attachmentId: attachmentId])

        then:
        response.status == 404
        response.error.code == 'ATTACHMENT_NOT_FOUND'
        response.error.params == [attachmentId: attachmentId]
        api.get('workflow-package/get', [workflowPackageId: packageB]).result.contentRefs*.id == [attachmentId]
        [packageA, packageB].collect { auditTotal(it) } == auditBefore
    }

    def 'removing an attachment #description is answered with #status #code'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)
        when:
        def response = api.postJson('workflow-package/remove-attachment', body(packageId, [attachmentId: UNKNOWN_ID] + values))

        then:
        response.status == status
        response.error.code == code
        response.error.params == expectedParams

        where:
        description         | values                          | status | code                   | expectedParams
        'that is unknown'   | [:]                             | 404    | 'ATTACHMENT_NOT_FOUND' | [attachmentId: UNKNOWN_ID]
        'of a lost package' | [workflowPackageId: UNKNOWN_ID] | 404    | 'PACKAGE_NOT_FOUND'    | [workflowPackageId: UNKNOWN_ID]
        'without its id'    | [attachmentId: MISSING]         | 400    | 'MISSING_PARAMETER'    | [name: 'attachmentId']
    }

    def 'attaching content #description is answered with #status #code'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft)
        when:
        def response = api.postJson('workflow-package/attach-content',
            body(packageId, [contentPath: TestFixtures.CONTENT_PATH] + values))

        then:
        response.status == status
        response.error.code == code
        response.error.params == expectedParams

        where:
        description             | values                          | status | code                | expectedParams
        'without a path'        | [contentPath: MISSING]          | 400    | 'MISSING_PARAMETER' | [name: 'contentPath']
        'to an unknown package' | [workflowPackageId: UNKNOWN_ID] | 404    | 'PACKAGE_NOT_FOUND' | [workflowPackageId: UNKNOWN_ID]
    }

    def 'reading the attachments #description is answered with #status #code'() {
        when:
        def response = api.get('workflow-package/details', query)

        then:
        response.status == status
        response.error.code == code
        response.error.params == expectedParams

        where:
        description             | query                           | status | code                | expectedParams
        'of an unknown package' | [workflowPackageId: UNKNOWN_ID] | 404    | 'PACKAGE_NOT_FOUND' | [workflowPackageId: UNKNOWN_ID]
        'without a package id'  | [:]                             | 400    | 'MISSING_PARAMETER' | [name: 'workflowPackageId']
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

    def 'a move into a step whose content rule excludes the attached content is blocked with MOVE_CONTENT_NOT_ALLOWED'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'blocked')
        TestFixtures.require(api.postJson('workflow-package/attach-content',
            [workflowPackageId: packageId, contentPath: TestFixtures.CONTENT_PATH]), 'attach content')

        when:
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: workflow.stepIds.assets, index: 0])

        then:
        response.success
        response.result.moveBlocked == [code: 'MOVE_CONTENT_NOT_ALLOWED',
                                        params: [workflowStepId: workflow.stepIds.assets, contentPath: TestFixtures.CONTENT_PATH]]
        response.result.workflowStepId == workflow.stepIds.draft
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.workflowStepId ==
            workflow.stepIds.draft
    }

    def 'a package without content moved onto a publish step goes back with STEP_ACTION_NO_CONTENT'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'publish without content')

        when:
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: workflow.stepIds.publish, index: 0])

        then:
        response.success
        response.result.stepActionError == [code: 'STEP_ACTION_NO_CONTENT', params: [workflowStepId: workflow.stepIds.publish]]
        response.result.reverted == true
        response.result.workflowStepId == workflow.stepIds.draft
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.workflowStepId ==
            workflow.stepIds.draft
    }

    def 'a package created on a publish step without content stays there with STEP_ACTION_NO_CONTENT'() {
        given:
        def publishStepId = workflow.stepIds.publish

        when:
        def result = fixtures.createPackageResult(publishStepId, 'created on publish')

        then:
        result.stepActionError == [code: 'STEP_ACTION_NO_CONTENT', params: [workflowStepId: publishStepId]]
        result.reverted == false
        result.workflowStepId == publishStepId
        api.get('workflow-package/get', [workflowPackageId: result.id]).result.workflowPackage.workflowStepId == publishStepId
    }

    @Requires(value = { WorkflowPackageApiSpec.authorLacksPublish() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR without publish')
    def 'a package the author moves onto a publish step goes back with STEP_ACTION_PUBLISH_NOT_PERMITTED'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'publish not permitted')
        TestFixtures.require(api.postJson('workflow-package/attach-content',
            [workflowPackageId: packageId, contentPath: TestFixtures.CONTENT_PATH]), 'attach content')

        when:
        def response = authorApi.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: workflow.stepIds.publish, index: 0])

        then:
        response.success
        response.result.stepActionError == [code: 'STEP_ACTION_PUBLISH_NOT_PERMITTED',
                                            params: [workflowStepId: workflow.stepIds.publish]]
        response.result.reverted == true
        response.result.workflowStepId == workflow.stepIds.draft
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

    def 'moving out of a step with a foreign responsible role to #targetKey is answered with 403 NOT_RESPONSIBLE_FOR_STEP'() {
        given:
        def steps = responsibility().stepIds
        def packageId = fixtures.createPackage(steps.foreign, 'foreign')

        when:
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: steps[targetKey], index: 0])

        then:
        response.status == 403
        response.error.code == 'NOT_RESPONSIBLE_FOR_STEP'
        response.error.params == [workflowStepId: steps.foreign]
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.workflowStepId == steps.foreign
        !api.get('audit/list', [targetType: 'package', targetId: packageId]).result.entries*.operation
            .contains('package_step_changed')

        where:
        targetKey << ['target', 'other']
    }

    def 'moving out of a step with an own responsible role succeeds into an allowed step'() {
        given:
        def steps = responsibility().stepIds
        def packageId = fixtures.createPackage(steps.own, 'own')

        when:
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: steps.target, index: 0])

        then:
        response.success
        !response.result.moveBlocked
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.workflowStepId == steps.target
    }

    def 'moving into a step the transitions exclude is blocked with MOVE_TRANSITION_NOT_ALLOWED'() {
        given:
        def steps = responsibility().stepIds
        def packageId = fixtures.createPackage(steps.own, 'own blocked')

        when:
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: steps.other, index: 0])

        then:
        response.success
        response.result.moveBlocked == [code: 'MOVE_TRANSITION_NOT_ALLOWED', params: [workflowStepId: steps.other]]
        response.result.workflowStepId == steps.own
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.workflowStepId == steps.own
    }

    def 'reordering within a step with a foreign responsible role succeeds'() {
        given:
        def steps = responsibility().stepIds
        def packageIds = (1..2).collect { fixtures.createPackage(steps.foreign, "foreign order ${it}") }

        when:
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageIds[1], workflowStepId: steps.foreign, index: 0])
        def packages = api.get('workflow/board', [workflowId: responsibility().id]).result.workflowSteps
            .find { it.id == steps.foreign }.workflowPackages*.id

        then:
        response.success
        packages.indexOf(packageIds[1]) < packages.indexOf(packageIds[0])
    }

    def 'moving into a step with a foreign responsible role succeeds'() {
        given:
        def steps = responsibility().stepIds
        def packageId = fixtures.createPackage(steps.target, 'into guarded')

        when:
        def response = api.postJson('workflow-package/move',
            [workflowPackageId: packageId, workflowStepId: steps.guarded, index: 0])

        then:
        response.success
        !response.result.moveBlocked
        api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage.workflowStepId ==
            steps.guarded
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

    def 'a removed package is gone with its comments, a comment on its content stays'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'removed')
        TestFixtures.require(api.postJson('workflow-package/attach-content',
            [workflowPackageId: packageId, contentPath: TestFixtures.CONTENT_PATH]), 'attach content')
        // Not created as fixture, removing the package deletes it and cleanup could not archive it afterwards.
        def packageComment = TestFixtures.require(api.postJson('comment/create',
            [targetType: 'workflow_package', targetId: packageId, body: "${fixtures.prefix} comment"]), 'create comment')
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
        api.postJson('comment/archive', [commentId: packageComment.result.id, archived: true]).error.code ==
            'COMMENT_NOT_FOUND'
        api.get('comment/list', [targetType: 'content', targetId: TestFixtures.CONTENT_PATH]).result.comments*.id
            .contains(contentCommentId)

        and:
        def entries = api.get('audit/list', [targetType: 'package', targetId: packageId]).result.entries
        entries.find { it.operation == 'package_removed' }.note == "Removed package \"${fixtures.prefix} removed\""
        entries*.operation.contains('package_created')
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'a removed package is gone with the notifications pointing to it'() {
        given:
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'removed with notification')
        // Not cleaned up as fixture, removing the package deletes comment and notification.
        def notificationId = fixtures.notifyAuthor(packageId, false)

        when:
        def response = api.postJson('workflow-package/remove', [workflowPackageId: packageId])

        then:
        response.success
        !authorApi.get('notification/list', [includeArchived: 'true']).result.notifications*.id.contains(notificationId)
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

    /**
     * Builds a request body from the package and the fields of a data row, leaving out every field set to {@link #MISSING}.
     *
     * @param packageId the package the body names unless the row overrides it.
     * @param values the fields of the row.
     * @return the body.
     */
    private static Map body(String packageId, Map values) {
        return ([workflowPackageId: packageId] + values).findAll { it.value != MISSING }
    }

    /**
     * Creates a package titled `unchanged` with a due date, so that {@link #unchanged} also notices a cleared due date.
     *
     * @return the package id.
     */
    private String createUnchangedPackage() {
        def packageId = fixtures.createPackage(workflow.stepIds.draft, 'unchanged')
        TestFixtures.require(api.postJson('workflow-package/update-due-on', [workflowPackageId: packageId, dueOn: '2026-12-20']),
            'set due date')
        return packageId
    }

    /**
     * Tells whether a package from {@link #createUnchangedPackage} still has the title, description and due date it got there.
     *
     * @param packageId the package.
     * @return true when nothing was changed.
     */
    private boolean unchanged(String packageId) {
        def pkg = api.get('workflow-package/get', [workflowPackageId: packageId]).result.workflowPackage
        return pkg.title == "${fixtures.prefix} unchanged" && pkg.description == 'created by integration tests' &&
            pkg.dueOn == '2026-12-20T00:00:00Z'
    }

    private int auditTotal(String packageId) {
        return api.get('audit/list', [targetType: 'package', targetId: packageId]).result.total as int
    }

    /**
     * Tells whether the author token is set and its user lacks `publish` in the site, the condition of the feature whose
     * publish Studio must refuse, so that no run ever publishes content.
     *
     * @return true when the author holds no `publish` permission, false when Studio does not list the permissions.
     */
    static boolean authorLacksPublish() {
        if (!hasAuthorToken()) {
            return false
        }
        def permissions = StudioApi.fromEnvironment(AUTHOR_TOKEN_VARIABLE).sitePermissions()
        return permissions != null && !permissions.contains('publish')
    }
}
