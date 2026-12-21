package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Requires
import spock.lang.Shared

class WorkflowBoardApiSpec extends ApiSpecification {

    @Shared
    Map workflow

    @Shared
    String packageId

    def setupSpec() {
        workflow = fixtures.createWorkflow([[key: 'draft'], [key: 'review', responsibleRoles: ['reviewer']]])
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

    def 'every package on the board carries the user who created it as a person'() {
        given:
        def admin = api.currentUser()

        when:
        def packages = api.get('workflow/board', [workflowId: workflow.id]).result.workflowSteps*.workflowPackages.flatten()

        then:
        packages
        packages.every { it.containsKey('createdBy') }
        packages.find { it.id == packageId }.createdBy == [
            username: admin.username, firstName: admin.firstName ?: null, lastName: admin.lastName ?: null
        ]
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'an author without read_users sees first and last name of the creator and no email'() {
        given:
        def admin = api.currentUser()

        when:
        def response = authorApi.get('workflow/board', [workflowId: workflow.id])
        def createdBy = response.result.workflowSteps*.workflowPackages.flatten().find { it.id == packageId }.createdBy

        then:
        response.success
        createdBy == [username: admin.username, firstName: admin.firstName ?: null, lastName: admin.lastName ?: null]
        !admin.email || !response.text.contains(admin.email as String)
    }

    def 'without a workflow id the board shows the default workflow'() {
        when:
        def response = api.get('workflow/board')

        then:
        response.success
        response.result.workflow.id
    }

    def 'every step carries its responsible roles and no role rule'() {
        when:
        def steps = api.get('workflow/board', [workflowId: workflow.id]).result.workflowSteps

        then:
        steps*.responsibleRoles == [[], ['reviewer']]
        steps.every { !it.containsKey('roleRule') }
    }

    def 'the current user carries the roles in the site and no groups'() {
        when:
        def currentUser = api.get('workflow/board', [workflowId: workflow.id]).result.currentUser

        then:
        currentUser.username
        currentUser.roles instanceof List
        !currentUser.containsKey('groups')
    }

    def 'an unknown workflow is answered with 404 WORKFLOW_NOT_FOUND'() {
        given:
        def unknownId = '00000000-0000-0000-0000-000000000000'

        when:
        def response = api.get('workflow/board', [workflowId: unknownId])

        then:
        response.status == 404
        response.error.code == 'WORKFLOW_NOT_FOUND'
        response.error.params == [workflowId: unknownId]
    }
}
