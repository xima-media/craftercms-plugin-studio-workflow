package plugins.de.xima.craftercms.plugin.crafterwf.util

import plugins.de.xima.craftercms.plugin.crafterwf.model.StepActionType
import plugins.de.xima.craftercms.plugin.crafterwf.util.EventListenerJson

/**
 * Static helpers that read a parsed workflow definition and turn it and its steps into the DTOs the UI receives.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowDefinitionSupport {

    static String slugify(String value) {
        def text = value?.toString()?.trim()?.toLowerCase()
        if (!text) {
            return ''
        }
        return text.replaceAll(/[^a-z0-9]+/, '-').replaceAll(/^-+|-+$/, '')
    }

    static String resolveActionType(Map step) {
        return StepActionType.normalize(step?.actionType)
    }

    static boolean allowsAddPackage(Map step) {
        return step?.allowAddPackage == true || step?.allowAddPackage == 'true' || step?.allowAddPackage == 1 ||
            step?.allowAddPackage == '1'
    }

    /**
     * Turns a workflow definition into the DTO the editor reads, with only the root fields the plugin knows.
     *
     * @param definition the parsed definition.
     * @return the DTO, with normalized listeners, copies of the flow layouts and position 0 when none is set.
     */
    static Map toWorkflowDto(Map definition) {
        return [
            id              : definition.id,
            name            : definition.name,
            position        : definition.position != null ? definition.position : 0,
            isDefault       : definition.isDefault == true,
            createListeners       : EventListenerJson.toListenerDtos(definition.createListeners),
            editListeners         : EventListenerJson.toListenerDtos(definition.editListeners),
            flowLayout            : definition.flowLayout instanceof Map
                ? new LinkedHashMap(definition.flowLayout)
                : (definition.flowLayout ?: [:]),
            flowEdgeLayout        : definition.flowEdgeLayout instanceof Map
                ? new LinkedHashMap(definition.flowEdgeLayout)
                : (definition.flowEdgeLayout ?: [:]),
            flowViewport          : definition.flowViewport instanceof Map
                ? new LinkedHashMap(definition.flowViewport)
                : (definition.flowViewport ?: null)
        ]
    }

    /**
     * Collects the steps whose automated action publishes content, which the Studio bypass guard treats as publish steps.
     *
     * @param definition the workflow definition, may be null.
     * @return the step ids in step order, empty when the workflow has no publish step.
     */
    static List<String> publishActionStepIds(Map definition) {
        def ids = [] as LinkedHashSet
        sortedSteps(definition).each { step ->
            def actionType = resolveActionType(step)
            if (StepActionType.isPublishAction(actionType)) {
                ids << (step.id as String)
            }
        }
        return ids.toList()
    }

    static String stepName(Map definition, String stepId) {
        if (!stepId) {
            return ''
        }
        def step = stepLookup(definition)[stepId]
        return step?.name?.toString()?.trim() ?: stepId
    }

    /**
     * Turns a stored step into the DTO the editor reads, with only the step fields the plugin knows.
     *
     * @param step the step as stored in the definition.
     * @return the DTO, an unknown action type becomes `none`, a missing color `blue` and a missing position `0`.
     */
    static Map toStepDto(Map step) {
        def actionType = resolveActionType(step)
        return [
            id                 : step.id,
            name               : step.name,
            description        : step.description,
            position           : step.position != null ? step.position : 0,
            color              : step.color ?: 'blue',
            allowAddPackage    : allowsAddPackage(step),
            actionType         : actionType ?: StepActionType.NONE,
            actionSuccessStepId: step.actionSuccessStepId,
            transitionStepIds  : step.transitionStepIds instanceof List
                ? step.transitionStepIds.collect { it?.toString()?.trim() }.findAll { it }
                : [],
            responsibleRoles   : StepRuleJson.parseResponsibleRoles(step),
            contentRule        : StepRuleJson.toContentRuleDto(step)
        ]
    }

    static List<Map> sortedSteps(Map definition) {
        def steps = (definition?.steps instanceof List) ? definition.steps.collect { it instanceof Map ? it : [:] } : []
        return steps.sort { a, b ->
            def ap = a.position instanceof Number ? a.position as double : 0d
            def bp = b.position instanceof Number ? b.position as double : 0d
            ap <=> bp
        }
    }

    static Map stepLookup(Map definition) {
        def lookup = [:]
        sortedSteps(definition).each { step ->
            if (step.id) {
                lookup[step.id as String] = step
            }
        }
        return lookup
    }
}
