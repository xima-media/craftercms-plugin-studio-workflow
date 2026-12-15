package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Shared

class AdminWorkflowApiSpec extends ApiSpecification {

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
            siteId    : api.siteId,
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
        api.postJson('admin/workflow/save', [siteId: api.siteId, workflowId: workflow.id, steps: steps])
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
