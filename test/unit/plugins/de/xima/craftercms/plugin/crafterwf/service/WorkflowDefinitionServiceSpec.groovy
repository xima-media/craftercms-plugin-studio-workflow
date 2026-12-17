package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import spock.lang.Specification

class WorkflowDefinitionServiceSpec extends Specification {

    static final String SITE = 'site'
    static final String WORKFLOW = 'wf'

    WorkflowDefinitionService service = Spy(WorkflowDefinitionService, constructorArgs: [null]) {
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
        ]], 1L, null)

        then:
        written.steps[0].responsibleRoles == ['reviewer', 'publisher']
        !written.steps[0].containsKey('roleRule')
    }

    def 'a step without responsible roles is saved with an empty list'() {
        when:
        service.saveWorkflowDefinition(SITE, WORKFLOW, [:], [[id: 'review', name: 'Review']], 1L, null)

        then:
        written.steps[0].responsibleRoles == []
    }

    def 'step #step is rejected as invalid steps without writing'() {
        when:
        service.saveWorkflowDefinition(SITE, WORKFLOW, [:], [step], 1L, null)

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

    def 'default steps have no responsible roles and no role rule'() {
        expect:
        WorkflowDefinitionService.defaultSteps().every { it.responsibleRoles == [] && !it.containsKey('roleRule') }
    }
}
