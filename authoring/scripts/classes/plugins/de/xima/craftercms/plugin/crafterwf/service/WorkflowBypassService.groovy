package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.util.WorkflowDefinitionSupport

/**
 * Detects Studio publish and reject actions on content whose package is not on a publish step, and any Studio submission
 * of such content regardless of the step, so that the guard in the UI can block them.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowBypassService {

    private static final Set<String> ALLOWED_ACTIONS = ['publish', 'request_publish', 'reject'] as Set

    private final WorkflowDefinitionService definitionService
    private final WorkflowPackageAttachmentDao attachmentDao

    WorkflowBypassService(WorkflowDefinitionService definitionService, WorkflowPackageAttachmentDao attachmentDao) {
        this.definitionService = definitionService
        this.attachmentDao = attachmentDao
    }

    /**
     * Checks whether a Studio action on the given content bypasses the workflow of any package holding it.
     *
     * @param siteId the site of the content.
     * @param contentPaths the sandbox paths the Studio dialog acts on.
     * @param studioAction `publish`, `request_publish` or `reject`, case insensitive.
     * @return a map with the normalized `action`, `blocked`, true as soon as there is a violation, and `violations`,
     * at most one per package.
     * @throws InvalidInputException with INVALID_PARAMETER for `action` if the action is none of the allowed ones.
     */
    Map check(String siteId, List<String> contentPaths, String studioAction) {
        def action = normalizeStudioAction(studioAction)
        def violations = collectViolations(siteId, contentPaths, action)
        return [
            action    : action,
            blocked   : !violations.isEmpty(),
            violations: violations
        ]
    }

    private List<Map> collectViolations(String siteId, List<String> contentPaths, String studioAction) {
        def violations = []
        def seenPackages = [] as Set
        (contentPaths ?: []).each { rawPath ->
            def path = rawPath?.toString()?.trim()
            if (!path) {
                return
            }
            attachmentDao.findPackagesByContentPath(siteId, path).each { row ->
                def packageId = row.workflow_package_id as String
                if (!packageId || seenPackages.contains(packageId)) {
                    return
                }
                def violation = evaluatePackage(siteId, packageId, row, path, studioAction)
                if (violation) {
                    violations << violation
                    seenPackages << packageId
                }
            }
        }
        return violations
    }

    /**
     * Decides whether a Studio action on content of a package bypasses its workflow, which only applies to workflows
     * with at least one publish step.
     *
     * @param siteId the site of the package.
     * @param packageId the package the content belongs to.
     * @param row the package row with `workflow_id`, `workflow_step_id` and `title`.
     * @param contentPath the content path the Studio action targets.
     * @param studioAction the normalized Studio action, `request_publish` is a violation on every step.
     * @return the violation with content path, package, workflow and step names, or null when the action is allowed or
     * the workflow definition cannot be loaded.
     */
    private Map evaluatePackage(String siteId, String packageId, Map row, String contentPath, String studioAction) {
        def workflowId = row.workflow_id as String
        def definition = definitionService.tryLoadDefinition(siteId, workflowId)
        if (!definition) {
            return null
        }
        def actionStepIds = WorkflowDefinitionSupport.publishActionStepIds(definition)
        if (!actionStepIds) {
            return null
        }
        def currentStepId = row.workflow_step_id as String
        // Submitting hands the content to Studio's own workflow, which the plugin never allows, not even on a publish step.
        if (studioAction != 'request_publish' && actionStepIds.contains(currentStepId)) {
            return null
        }
        return [
            contentPath     : contentPath,
            packageId       : packageId,
            packageTitle    : row.title?.toString()?.trim() ?: packageId,
            workflowName    : definition.name?.toString()?.trim() ?: workflowId,
            currentStepName : WorkflowDefinitionSupport.stepName(definition, currentStepId)
        ]
    }

    private static String normalizeStudioAction(String studioAction) {
        def action = studioAction?.toString()?.trim()?.toLowerCase()
        if (!action || !ALLOWED_ACTIONS.contains(action)) {
            throw new InvalidInputException(
                ApiErrorCode.INVALID_PARAMETER, [name: 'action'],
                "action must be one of: ${ALLOWED_ACTIONS.join(', ')}".toString()
            )
        }
        return action
    }
}
