package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import spock.lang.Specification

class WorkflowDefinitionServiceSpec extends Specification {

    static final String SITE = 'site'
    static final String WORKFLOW = 'wf'
    static final CurrentUser CURRENT_USER = new CurrentUser(1L, 'admin')

    WorkflowDefinitionService service = Spy(WorkflowDefinitionService, constructorArgs: [null, null, null]) {
        loadDefinition(SITE, WORKFLOW) >> [id: WORKFLOW, name: 'Editorial', steps: [[id: 'review', name: 'Review']]]
    }
    Map written

    def setup() {
        service.writeDefinition(SITE, WORKFLOW, _, _) >> { args -> written = args[2] }
    }

    def 'saving normalizes responsible roles and drops a former role rule'() {
        when:
        service.saveWorkflowDefinition(SITE, WORKFLOW, [:], [[
            id              : 'review',
            name            : 'Review',
            responsibleRoles: [' reviewer ', '', 'reviewer', 'publisher'],
            roleRule        : [mode: 'include', roles: ['author']]
        ]], CURRENT_USER, null)

        then:
        written.steps[0].responsibleRoles == ['reviewer', 'publisher']
        !written.steps[0].containsKey('roleRule')
    }

    def 'a step without responsible roles is saved with an empty list'() {
        when:
        service.saveWorkflowDefinition(SITE, WORKFLOW, [:], [[id: 'review', name: 'Review']], CURRENT_USER, null)

        then:
        written.steps[0].responsibleRoles == []
    }

    def 'step #step is rejected as invalid steps without writing'() {
        when:
        service.saveWorkflowDefinition(SITE, WORKFLOW, [:], [step], CURRENT_USER, null)

        then:
        def e = thrown(InvalidInputException)
        e.code == ApiErrorCode.INVALID_PARAMETER
        e.params == [name: 'steps']
        written == null

        where:
        step << [
            [id: 'review', name: '  '],
            [id: 'review'],
            [id: 'review', name: 'Review', responsibleRoles: 'reviewer'],
            [id: 'review', name: 'Review', responsibleRoles: [role: 'reviewer']]
        ]
    }

    def 'a workflow created with the name #name is named #expected'() {
        given:
        service.listWorkflowIds(SITE) >> ['editorial']
        service.nextWorkflowPosition(SITE) >> 1
        service.writeDefinition(SITE, _, _, _) >> { args -> written = args[2] }

        when:
        service.createWorkflow(SITE, name, false)

        then:
        written.name == expected
        written.steps == []

        where:
        name        | expected
        null        | 'Workflow'
        '  '        | 'Workflow'
        ' Review '  | 'Review'
    }

    def 'default steps have no responsible roles and no role rule'() {
        expect:
        WorkflowDefinitionService.defaultSteps().every { it.responsibleRoles == [] && !it.containsKey('roleRule') }
    }
}
