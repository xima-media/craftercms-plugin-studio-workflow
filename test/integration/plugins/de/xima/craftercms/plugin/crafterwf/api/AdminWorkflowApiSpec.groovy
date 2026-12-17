package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Shared

class AdminWorkflowApiSpec extends ApiSpecification {

    static final String UNKNOWN_ID = '00000000-0000-0000-0000-000000000000'

    @Shared
    Map workflow

    def setupSpec() {
        workflow = fixtures.createWorkflow([[key: 'draft'], [key: 'live', actionType: 'publish_live']])
    }

    def 'the workflow list contains the created workflow'() {
        when:
        def response = api.get('admin/workflow/list')

        then:
        response.success
        response.result.workflows*.id.contains(workflow.id)
    }

    def 'a workflow is read back with its steps and their action types'() {
        when:
        def response = api.get('admin/workflow/get', [workflowId: workflow.id])

        then:
        response.success
        response.result.workflow.id == workflow.id
        response.result.steps*.id == [workflow.stepIds.draft, workflow.stepIds.live]
        response.result.steps*.actionType == ['none', 'publish_live']
    }

    def 'saving a workflow round-trips a valid action type and turns a removed one into none'() {
        given:
        def steps = api.get('admin/workflow/get', [workflowId: workflow.id]).result.steps
        steps[0].actionType = 'publish_staging'
        steps[1].actionType = 'request_publish_live'

        when:
        def save = api.postJson('admin/workflow/save', [
            workflowId: workflow.id,
            workflow  : [name: "${fixtures.prefix} saved"],
            steps     : steps
        ])

        then:
        save.success

        when:
        def readBack = api.get('admin/workflow/get', [workflowId: workflow.id]).result

        then:
        readBack.workflow.name == "${fixtures.prefix} saved"
        readBack.steps*.actionType == ['publish_staging', 'none']

        cleanup:
        steps[0].actionType = 'none'
        steps[1].actionType = 'publish_live'
        api.postJson('admin/workflow/save', [workflowId: workflow.id, steps: steps])
    }

    def 'responsible roles are read back normalized and a sent role rule disappears'() {
        given:
        def steps = api.get('admin/workflow/get', [workflowId: workflow.id]).result.steps
        steps[0].responsibleRoles = [' reviewer ', '', 'reviewer', 'publisher']
        steps[0].roleRule = [mode: 'include', roles: ['author']]

        when:
        def save = api.postJson('admin/workflow/save', [workflowId: workflow.id, steps: steps])
        def readBack = api.get('admin/workflow/get', [workflowId: workflow.id]).result.steps

        then:
        save.success
        readBack[0].responsibleRoles == ['reviewer', 'publisher']
        readBack[1].responsibleRoles == []
        readBack.every { !it.containsKey('roleRule') }

        cleanup:
        steps[0].responsibleRoles = []
        steps[0].remove('roleRule')
        api.postJson('admin/workflow/save', [workflowId: workflow.id, steps: steps])
    }

    def 'reading a workflow #description is answered with #status #code'() {
        when:
        def response = api.get('admin/workflow/get', params)

        then:
        response.status == status
        response.error.code == code
        response.error.params == expectedParams

        where:
        description           | params                         | status | code                 | expectedParams
        'without workflowId'  | [:]                            | 400    | 'MISSING_PARAMETER'  | [name: 'workflowId']
        'that is unknown'     | [workflowId: UNKNOWN_ID]       | 404    | 'WORKFLOW_NOT_FOUND' | [workflowId: UNKNOWN_ID]
    }

    def 'saving a workflow #description is answered with 400 #code'() {
        given:
        def body = [workflowId: workflow.id, steps: [[id: workflow.stepIds.draft, name: 'draft']]] + override
        def before = api.get('admin/workflow/get', [workflowId: workflow.id]).result

        when:
        def response = api.postJson('admin/workflow/save', body.findAll { it.value != null })

        then:
        response.status == 400
        response.error.code == code
        response.error.params == [name: name]
        api.get('admin/workflow/get', [workflowId: workflow.id]).result == before

        where:
        description                       | override                                                 | code
        'without workflowId'              | [workflowId: null]                                       | 'MISSING_PARAMETER'
        'without steps'                   | [steps: null]                                            | 'INVALID_PARAMETER'
        'with empty steps'                | [steps: []]                                              | 'INVALID_PARAMETER'
        'with a step without name'        | [steps: [[id: 'unnamed']]]                               | 'INVALID_PARAMETER'
        'with responsibleRoles as string' | [steps: [[name: 'draft', responsibleRoles: 'reviewer']]] | 'INVALID_PARAMETER'
        name = code == 'MISSING_PARAMETER' ? 'workflowId' : 'steps'
    }

    def 'saving an unknown workflow is answered with 404 WORKFLOW_NOT_FOUND'() {
        when:
        def response = api.postJson('admin/workflow/save', [workflowId: UNKNOWN_ID, steps: [[name: 'draft']]])

        then:
        response.status == 404
        response.error.code == 'WORKFLOW_NOT_FOUND'
        response.error.params == [workflowId: UNKNOWN_ID]
    }

    def 'the site roles are a sorted list without duplicates that contains reviewer'() {
        when:
        def response = api.get('admin/site-roles/list')

        then:
        response.success
        def roles = response.result.roles
        roles.contains('reviewer')
        roles == roles.unique(false).sort(false)
    }

    def 'a workflow without packages can be deleted'() {
        given:
        def created = TestFixtures.require(api.get('admin/workflow/create', [name: fixtures.uniqueId('deletable')]),
            'create workflow')
        def workflowId = created.result.workflow.id

        when:
        def response = api.postJson('admin/workflow/delete', [workflowId: workflowId])

        then:
        response.success
        response.result == [deleted: true, workflowId: workflowId]
        !api.get('admin/workflow/list').result.workflows*.id.contains(workflowId)

        cleanup:
        // The workflow is not a fixture, because cleanup would fail to delete it a second time.
        if (workflowId && api.get('admin/workflow/list').result.workflows*.id.contains(workflowId)) {
            api.postJson('admin/workflow/delete', [workflowId: workflowId])
        }
    }

    def 'a workflow that holds a package is answered with 409 WORKFLOW_HAS_PACKAGES'() {
        given:
        def holder = fixtures.createWorkflow([[key: 'draft']])
        fixtures.createPackage(holder.stepIds.draft)

        when:
        def response = api.postJson('admin/workflow/delete', [workflowId: holder.id])

        then:
        response.status == 409
        response.error.code == 'WORKFLOW_HAS_PACKAGES'
        response.error.params == [packageCount: 1]
        api.get('admin/workflow/list').result.workflows*.id.contains(holder.id)
    }

    def 'deleting an unknown workflow is answered with 404 WORKFLOW_NOT_FOUND'() {
        given:
        def unknownId = '00000000-0000-0000-0000-000000000000'

        when:
        def response = api.postJson('admin/workflow/delete', [workflowId: unknownId])

        then:
        response.status == 404
        response.error.code == 'WORKFLOW_NOT_FOUND'
        response.error.params == [workflowId: unknownId]
    }

    def 'deleting a workflow without workflowId is answered with 400 MISSING_PARAMETER'() {
        when:
        def response = api.postJson('admin/workflow/delete', [:])

        then:
        response.status == 400
        response.error.code == 'MISSING_PARAMETER'
        response.error.params == [name: 'workflowId']
    }

    def 'the publishing targets name live and whether staging is enabled'() {
        when:
        def response = api.get('admin/publishing/targets')

        then:
        response.success
        response.result.live
        response.result.stagingEnabled instanceof Boolean
    }
}
