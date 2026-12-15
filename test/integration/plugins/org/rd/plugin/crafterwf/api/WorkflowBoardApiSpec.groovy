package plugins.org.rd.plugin.crafterwf.api

import spock.lang.Shared

class WorkflowBoardApiSpec extends ApiSpecification {

    @Shared
    Map workflow

    @Shared
    String packageId

    def setupSpec() {
        workflow = fixtures.createWorkflow([[key: 'draft'], [key: 'review']])
        packageId = fixtures.createPackage(workflow.stepIds.draft)
    }

    def 'the board shows the steps of the workflow with their packages'() {
        when:
        def response = api.get('workflow/board', [workflowId: workflow.id])

        then:
        response.success
        response.result.workflow.id == workflow.id
        response.result.workflowSteps*.id == [workflow.stepIds.draft, workflow.stepIds.review]
        response.result.workflowSteps[0].workflowPackages*.id == [packageId]
    }

    def 'every package on the board carries the user who created it'() {
        when:
        def packages = api.get('workflow/board', [workflowId: workflow.id]).result.workflowSteps*.workflowPackages.flatten()

        then:
        packages
        packages.every { it.containsKey('createdByUsername') }
        packages.find { it.id == packageId }.createdByUsername
    }

    def 'without a workflow id the board shows the default workflow'() {
        when:
        def response = api.get('workflow/board')

        then:
        response.success
        response.result.workflow.id
    }

    def 'the board is rejected without a site'() {
        expect:
        !api.get('workflow/board', [workflowId: workflow.id], false).success
    }
}
