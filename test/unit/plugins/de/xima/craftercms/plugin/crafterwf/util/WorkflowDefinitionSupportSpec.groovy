package plugins.de.xima.craftercms.plugin.crafterwf.util

import spock.lang.Specification

class WorkflowDefinitionSupportSpec extends Specification {

    def 'slugifies "#value" to "#expected"'() {
        expect:
        WorkflowDefinitionSupport.slugify(value) == expected

        where:
        value                    || expected
        '  My Workflow!! '       || 'my-workflow'
        'Review & Release 2'     || 'review-release-2'
        '---'                    || ''
        null                     || ''
    }

    def 'resolveActionType reads #actionType as #expected'() {
        expect:
        WorkflowDefinitionSupport.resolveActionType([actionType: actionType]) == expected

        where:
        actionType                || expected
        ' publish_live '          || 'publish_live'
        'remove_package'          || 'remove_package'
        'none'                    || null
        'request_publish_live'    || null
        null                      || null
    }

    def 'allowAddPackage #value counts as #expected'() {
        expect:
        WorkflowDefinitionSupport.allowsAddPackage([allowAddPackage: value]) == expected

        where:
        value     || expected
        true      || true
        'true'    || true
        1         || true
        '1'       || true
        false     || false
        'yes'     || false
        null      || false
    }

    def 'toWorkflowDto fills defaults and copies the flow layouts'() {
        given:
        def layout = [draft: [x: 1, y: 2]]
        def definition = [id: 'wf', name: 'Workflow', flowLayout: layout, unknownField: 'dropped']

        when:
        def dto = WorkflowDefinitionSupport.toWorkflowDto(definition)

        then:
        dto.id == 'wf'
        dto.position == 0
        dto.isDefault == false
        dto.createListeners == []
        dto.editListeners == []
        dto.flowLayout == layout
        !dto.flowLayout.is(layout)
        dto.flowEdgeLayout == [:]
        dto.flowViewport == null
        !dto.containsKey('unknownField')
    }

    def 'publishActionStepIds lists only publish steps in step order'() {
        given:
        def definition = [steps: [
            [id: 'live', position: 3, actionType: 'publish_live'],
            [id: 'remove', position: 4, actionType: 'remove_package'],
            [id: 'draft', position: 1],
            [id: 'staging', position: 2, actionType: 'publish_staging'],
            [id: 'legacy', position: 5, actionType: 'request_publish_live']
        ]]

        expect:
        WorkflowDefinitionSupport.publishActionStepIds(definition) == ['staging', 'live']
        WorkflowDefinitionSupport.publishActionStepIds(null) == []
    }

    def 'stepName returns the trimmed name and falls back to the id'() {
        given:
        def definition = [steps: [[id: 'draft', name: ' Draft '], [id: 'review']]]

        expect:
        WorkflowDefinitionSupport.stepName(definition, 'draft') == 'Draft'
        WorkflowDefinitionSupport.stepName(definition, 'review') == 'review'
        WorkflowDefinitionSupport.stepName(definition, 'unknown') == 'unknown'
        WorkflowDefinitionSupport.stepName(definition, null) == ''
    }

    def 'toStepDto fills defaults and turns an unknown action type into none'() {
        when:
        def dto = WorkflowDefinitionSupport.toStepDto([
            id               : 'review',
            name             : 'Review',
            actionType       : 'request_publish_live',
            transitionStepIds: [' live ', '', null],
            unknownField     : 'dropped'
        ])

        then:
        dto.actionType == 'none'
        dto.color == 'blue'
        dto.position == 0
        dto.allowAddPackage == false
        dto.transitionStepIds == ['live']
        dto.responsibleRoles == []
        dto.contentRule == [mode: 'all', pathPatterns: [], contentTypes: []]
        !dto.containsKey('unknownField')
    }

    def 'toStepDto keeps a known action type and ignores transitions that are no list'() {
        when:
        def dto = WorkflowDefinitionSupport.toStepDto([id: 'live', actionType: 'publish_live', transitionStepIds: 'draft'])

        then:
        dto.actionType == 'publish_live'
        dto.transitionStepIds == []
    }

    def 'toStepDto carries the normalized responsible roles and drops a former role rule'() {
        when:
        def dto = WorkflowDefinitionSupport.toStepDto([
            id              : 'review',
            responsibleRoles: [' reviewer ', '', 'reviewer', 'publisher'],
            roleRule        : [mode: 'include', roles: ['author']]
        ])

        then:
        dto.responsibleRoles == ['reviewer', 'publisher']
        !dto.containsKey('roleRule')
    }

    def 'sortedSteps orders by position, counts a missing position as 0 and replaces items that are no map'() {
        given:
        def definition = [steps: [[id: 'c', position: 2], [id: 'b', position: 1.5], 'broken', [id: 'a']]]

        expect:
        WorkflowDefinitionSupport.sortedSteps(definition)*.id == [null, 'a', 'b', 'c']
        WorkflowDefinitionSupport.sortedSteps([steps: 'none']) == []
    }

    def 'stepLookup maps step ids to steps and skips steps without id'() {
        given:
        def definition = [steps: [[id: 'draft', name: 'Draft'], [name: 'No id']]]

        expect:
        WorkflowDefinitionSupport.stepLookup(definition) == [draft: [id: 'draft', name: 'Draft']]
    }
}
