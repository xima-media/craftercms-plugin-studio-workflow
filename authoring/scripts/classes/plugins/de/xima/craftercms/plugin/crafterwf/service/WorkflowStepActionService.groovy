package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.studio.api.v2.service.workflow.WorkflowService
import org.slf4j.Logger
import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.util.WorkflowDefinitionSupport
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.model.StepActionType

import java.time.ZonedDateTime

/**
 * Runs the publish or remove action of a workflow step when a package enters it, moves the package on to the success
 * step afterwards and reverts it to the previous step when the action fails.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowStepActionService {

    private static final Logger logger = LoggerFactory.getLogger(WorkflowStepActionService)
    private static final String AUTO_COMMENT = 'Crafter Workflow automated step action'

    private final WorkflowDefinitionService definitionService
    private final WorkflowPackageDao packageDao
    private final WorkflowPackageAttachmentDao attachmentDao
    private final AuditLogService auditLogService
    private final PublishingEnvironmentSupport publishingEnvironmentSupport
    private final WorkflowService workflowService
    private final WorkflowPackageService packageService

    /**
     * Takes the plugin services the step actions read and change, and Studio's workflow service that publishes.
     *
     * @param definitionService reads the step and its action.
     * @param packageDao reads the package.
     * @param attachmentDao reads the content of the package.
     * @param auditLogService records the action.
     * @param publishingEnvironmentSupport names the live and staging target of the site.
     * @param workflowService Studio's v2 workflow service, which publishes the content.
     * @param packageService moves the package on or back and removes it.
     */
    WorkflowStepActionService(WorkflowDefinitionService definitionService, WorkflowPackageDao packageDao,
                              WorkflowPackageAttachmentDao attachmentDao, AuditLogService auditLogService,
                              PublishingEnvironmentSupport publishingEnvironmentSupport, WorkflowService workflowService,
                              WorkflowPackageService packageService) {
        this.definitionService = definitionService
        this.packageDao = packageDao
        this.attachmentDao = attachmentDao
        this.auditLogService = auditLogService
        this.publishingEnvironmentSupport = publishingEnvironmentSupport
        this.workflowService = workflowService
        this.packageService = packageService
    }

    /**
     * Runs the action of the step a package has just entered, then moves it on to the configured success step or back
     * to the previous step when the action fails.
     *
     * @param siteId the site the package belongs to.
     * @param workflowPackageId the package that entered the step.
     * @param currentUser the user whose action moved the package into the step, recorded in the audit log, required.
     * @param previousStepId the step to revert to on failure, may be null.
     * @return `stepActionFailed` with message and revert details, `stepActionSucceeded` and `removed` where they apply.
     * @throws IllegalArgumentException when currentUser is null.
     */
    Map onPackageEnteredStep(String siteId, String workflowPackageId, CurrentUser currentUser,
                             String previousStepId = null) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
        def pkg = packageDao.findById(siteId, workflowPackageId)
        if (!pkg) {
            return [stepActionFailed: false]
        }

        def workflowId = pkg.workflow_id as String
        def stepId = pkg.workflow_step_id as String
        Map step
        try {
            step = definitionService.findStep(siteId, workflowId, stepId)
        } catch (Exception ignored) {
            return [stepActionFailed: false]
        }

        def actionType = WorkflowDefinitionSupport.resolveActionType(step)
        if (!actionType || actionType == StepActionType.NONE) {
            return [stepActionFailed: false]
        }

        def actionLabel = StepActionType.displayLabel(actionType)

        if (StepActionType.isRemoveAction(actionType)) {
            return executeRemoveAction(siteId, workflowPackageId, currentUser, pkg, step, previousStepId, actionLabel)
        }

        def environments = publishingEnvironmentSupport.resolvePublishingEnvironments(siteId)
        if (StepActionType.requiresStaging(actionType) && !environments.stagingEnabled) {
            return failAndRevert(
                siteId, workflowPackageId, currentUser, previousStepId, pkg, step, actionLabel,
                "Staging is not enabled. Cannot run \"${actionLabel}\"."
            )
        }

        def paths = contentPaths(siteId, workflowPackageId)
        if (paths.isEmpty()) {
            return failAndRevert(
                siteId, workflowPackageId, currentUser, previousStepId, pkg, step, actionLabel,
                "Package has no content attachments. Cannot run \"${actionLabel}\"."
            )
        }

        def actionResult = executeAction(siteId, actionType, paths, environments)
        if (!actionResult.success) {
            logger.warn(
                'Step action {} did not complete on step {} site={}',
                actionType, step.name, siteId
            )
            return failAndRevert(
                siteId, workflowPackageId, currentUser, previousStepId, pkg, step, actionLabel,
                actionResult.errorMessage ?: "Step action \"${actionLabel}\" failed."
            )
        }

        recordStepActionAudit(
            siteId, currentUser, workflowPackageId, pkg.title as String, step.name as String,
            actionLabel, paths.size(), true, null
        )

        if (actionResult.triggersOotbStudioEmail) {
            logger.info(
                '[crafterwf] Step action {} completed. Crafter Studio may queue publish notification emails ' +
                'via org.craftercms.studio.impl.v1.job.EmailMessageSender (NOT the workflow plugin). ' +
                'Errors like "Error sending email to \'\'" without [crafterwf] prefix come from Studio site notification ' +
                'config. site={} paths={}',
                actionType, siteId, paths.size()
            )
        }

        def successStepId = step.actionSuccessStepId as String
        if (!successStepId?.trim()) {
            logger.info(
                '[crafterwf] Step action {} succeeded on step {} but no success step is configured site={}',
                actionType, step.name, siteId
            )
            return [stepActionFailed: false, stepActionSucceeded: true]
        }

        if (successStepId == step.id) {
            return [stepActionFailed: false, stepActionSucceeded: true]
        }

        Map successStep
        try {
            successStep = definitionService.findStep(siteId, workflowId, successStepId)
        } catch (Exception ignored) {
            successStep = null
        }
        if (!successStep) {
            logger.warn('Invalid success step {} configured for step {}', successStepId, step.id)
            return failAndRevert(
                siteId, workflowPackageId, currentUser, previousStepId, pkg, step, actionLabel,
                "Step action completed but the configured success step is invalid.",
                false
            )
        }

        def moveResult = packageService.movePackage(
            siteId, workflowPackageId, successStepId, 0, currentUser, true, true, true
        )
        if (moveResult.stepActionFailed || moveResult.moveBlocked) {
            return [
                stepActionFailed: true,
                message           : (moveResult.stepActionMessage ?: moveResult.moveBlockedReason) as String,
                reverted          : moveResult.reverted == true,
                workflowStepId    : moveResult.workflowStepId
            ]
        }
        // A remove step as success step has deleted the package, the caller must not read it back.
        return [stepActionFailed: false, stepActionSucceeded: true] + (moveResult.removed ? [removed: true] : [:])
    }

    /**
     * Removes the package that entered a remove step and reverts it to the previous step when the removal fails, which
     * leaves the package complete because the removal runs in one transaction.
     *
     * @param siteId the site the package belongs to.
     * @param workflowPackageId the package to remove.
     * @param currentUser the user whose action moved the package into the step.
     * @param pkg the package row as it entered the step.
     * @param step the entered step, its name goes into the audit note.
     * @param previousStepId the step to revert to on failure, may be null.
     * @param actionLabel the label of the action for failure messages.
     * @return `removed` true on success, otherwise the result of the revert with `stepActionFailed`.
     */
    private Map executeRemoveAction(String siteId, String workflowPackageId, CurrentUser currentUser,
                                    Map pkg, Map step, String previousStepId, String actionLabel) {
        try {
            packageService.removePackage(siteId, workflowPackageId, currentUser, step.name as String)
            logger.info('[crafterwf] Removed a package automatically in step "{}" (site={})', step.name, siteId)
            return [stepActionFailed: false, stepActionSucceeded: true, removed: true]
        } catch (Exception e) {
            logger.warn('[crafterwf] Remove step action failed on step "{}" (site={})', step.name, siteId, e)
            return failAndRevert(
                siteId, workflowPackageId, currentUser, previousStepId, pkg, step, actionLabel,
                e.message ?: 'Removing the package failed unexpectedly.'
            )
        }
    }

    /**
     * Records a failed step action and moves the package back to the step it came from, if it came from another one.
     *
     * @param siteId the site the package belongs to.
     * @param workflowPackageId the package whose action failed.
     * @param currentUser the user whose action moved the package into the step.
     * @param previousStepId the step to move back to, null or the current step to leave the package where it is.
     * @param pkg the package row as it entered the step.
     * @param step the step whose action failed.
     * @param actionLabel the label of the action for the audit note.
     * @param reason the failure text, extended by the revert when there is one.
     * @param recordFailureAudit false to skip the failure entry when the caller has written one already.
     * @return `stepActionFailed` true with the message, whether the package was reverted and its resulting step.
     */
    private Map failAndRevert(String siteId, String workflowPackageId, CurrentUser currentUser,
                              String previousStepId, Map pkg, Map step, String actionLabel, String reason,
                              boolean recordFailureAudit = true) {
        def currentStepId = pkg.workflow_step_id as String
        def reverted = previousStepId?.trim() && previousStepId != currentStepId
        def resultingStepId = reverted ? previousStepId : currentStepId
        def message = reverted
            ? "${reason} The package was moved back to the previous step."
            : reason

        // The revert gets no audit entry of its own, the failure entry names it.
        if (recordFailureAudit) {
            recordStepActionAudit(
                siteId, currentUser, workflowPackageId, pkg.title as String, step.name as String,
                actionLabel, 0, false, message as String
            )
        }

        if (reverted) {
            // A revert is no move by the user, so neither responsibility nor transitions may keep it from happening.
            packageService.movePackage(siteId, workflowPackageId, previousStepId, 0, currentUser, false, false, true)
        }

        return [
            stepActionFailed: true,
            message           : message,
            reverted          : reverted,
            workflowStepId    : resultingStepId
        ]
    }

    /**
     * Records the outcome of a step action in the audit log, the note naming the action, the step and either the number
     * of published items or the failure reason.
     *
     * @param siteId the site the package belongs to.
     * @param currentUser the user whose action moved the package into the step.
     * @param workflowPackageId the package the action ran on.
     * @param packageTitle the package title, not part of the note.
     * @param stepName the step whose action ran.
     * @param actionLabel the label of the action.
     * @param itemCount the number of content items the action handled, used on success only.
     * @param succeeded true for a success entry, false for a failure entry.
     * @param failureReason the failure text, used on failure only.
     */
    private void recordStepActionAudit(String siteId, CurrentUser currentUser, String workflowPackageId,
                                       String packageTitle, String stepName, String actionLabel, int itemCount,
                                       boolean succeeded, String failureReason) {
        def note = succeeded
            ? "Automatically performed \"${actionLabel}\" for ${itemCount} content item(s) in step \"${stepName}\""
            : "Automatic step action \"${actionLabel}\" failed in step \"${stepName}\": ${failureReason}"
        auditLogService.record(
            siteId,
            currentUser,
            AuditOperation.PACKAGE_STEP_ACTION,
            AuditTargetType.PACKAGE,
            workflowPackageId,
            note
        )
    }

    private List<String> contentPaths(String siteId, String workflowPackageId) {
        return attachmentDao.findContentRefs(siteId, workflowPackageId)
            .collect { it.content_path as String }
            .findAll { path -> path?.startsWith('/site/') }
    }

    /**
     * Publishes the given content paths through Studio's workflow service to the target of the action.
     *
     * @param siteId the site the package belongs to.
     * @param actionType a normalized publish action, any other value fails with an unsupported action message.
     * @param paths the content paths of the package, only paths below `/site/`.
     * @param environments the publishing targets of the site, with the keys `live` and `staging`.
     * @return `success` with `triggersOotbStudioEmail` after publishing or `errorMessage` on failure, never throws.
     */
    private Map executeAction(String siteId, String actionType, List<String> paths, Map environments) {
        def liveTarget = environments.live as String
        def stagingTarget = environments.staging as String
        def schedule = ZonedDateTime.now()
        def deps = [] as List<String>

        try {
            switch (actionType) {
                case StepActionType.PUBLISH_STAGING:
                    logger.info(
                        '[crafterwf] Invoking Studio workflowService.publish to {} for {} item(s) site={}',
                        stagingTarget, paths.size(), siteId
                    )
                    workflowService.publish(siteId, paths, deps, stagingTarget, schedule, AUTO_COMMENT)
                    return [success: true, triggersOotbStudioEmail: true]
                case StepActionType.PUBLISH_LIVE:
                    logger.info(
                        '[crafterwf] Invoking Studio workflowService.publish to {} for {} item(s) site={}',
                        liveTarget, paths.size(), siteId
                    )
                    workflowService.publish(siteId, paths, deps, liveTarget, schedule, AUTO_COMMENT)
                    return [success: true, triggersOotbStudioEmail: true]
                default:
                    return [success: false, errorMessage: "Unsupported step action: ${actionType}"]
            }
        } catch (Exception e) {
            logger.warn(
                '[crafterwf] Step action {} failed for site={}',
                actionType, siteId, e
            )
            return [success: false, errorMessage: e.message ?: 'Step action failed unexpectedly.']
        }
    }
}
