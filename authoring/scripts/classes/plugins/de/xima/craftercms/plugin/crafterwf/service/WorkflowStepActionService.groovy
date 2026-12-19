package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.commons.security.exception.ActionDeniedException
import org.craftercms.studio.api.v2.service.workflow.WorkflowService
import org.slf4j.Logger
import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.util.WorkflowDefinitionSupport
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.model.StepActionOutcome
import plugins.de.xima.craftercms.plugin.crafterwf.model.StepActionType
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode

import java.time.ZonedDateTime

/**
 * Runs the publish action of a workflow step when a package enters it and tells the package service what has to follow:
 * nothing, the move to the success step, the removal of the package or the move back after a failure.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowStepActionService {

    private static final Logger logger = LoggerFactory.getLogger(WorkflowStepActionService)
    private static final String AUTO_COMMENT = 'Crafter Workflow automated step action'

    private final WorkflowDefinitionService definitionService
    private final WorkflowPackageAttachmentDao attachmentDao
    private final AuditLogService auditLogService
    private final PublishingEnvironmentSupport publishingEnvironmentSupport
    private final WorkflowService workflowService

    /**
     * Takes the plugin services the step actions read and record with, and Studio's workflow service that publishes.
     *
     * @param definitionService reads the success step.
     * @param attachmentDao reads the content of the package.
     * @param auditLogService records the action.
     * @param publishingEnvironmentSupport names the live and staging target of the site.
     * @param workflowService Studio's v2 workflow service, which publishes the content.
     */
    WorkflowStepActionService(WorkflowDefinitionService definitionService, WorkflowPackageAttachmentDao attachmentDao,
                              AuditLogService auditLogService, PublishingEnvironmentSupport publishingEnvironmentSupport,
                              WorkflowService workflowService) {
        this.definitionService = definitionService
        this.attachmentDao = attachmentDao
        this.auditLogService = auditLogService
        this.publishingEnvironmentSupport = publishingEnvironmentSupport
        this.workflowService = workflowService
    }

    /**
     * Runs the action of the step a package has just entered and records a publish in the audit log, but neither moves
     * nor removes the package.
     *
     * @param siteId the site the package belongs to.
     * @param pkg the package row, `id` and `workflow_id` are read.
     * @param step the entered step as stored in the definition.
     * @param currentUser the user whose move or creation started the chain, recorded in the audit log, required.
     * @return what has to follow, {@link StepActionOutcome#FAILED} without an audit entry unless `alreadyAudited` says so.
     * @throws IllegalArgumentException when currentUser is null.
     */
    StepActionOutcome runEnteredStepAction(String siteId, Map pkg, Map step, CurrentUser currentUser) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
        def actionType = WorkflowDefinitionSupport.resolveActionType(step)
        if (!actionType || actionType == StepActionType.NONE) {
            return StepActionOutcome.none()
        }
        if (StepActionType.isRemoveAction(actionType)) {
            return StepActionOutcome.remove()
        }

        def workflowPackageId = pkg.id as String
        def actionLabel = StepActionType.displayLabel(actionType)
        def failureParams = [workflowStepId: step.id as String]
        def environments = publishingEnvironmentSupport.resolvePublishingEnvironments(siteId)
        if (StepActionType.requiresStaging(actionType) && !environments.stagingEnabled) {
            return StepActionOutcome.failed(ApiErrorCode.STEP_ACTION_STAGING_DISABLED, failureParams,
                "Staging is not enabled. Cannot run \"${actionLabel}\".")
        }

        def paths = contentPaths(siteId, workflowPackageId)
        if (paths.isEmpty()) {
            return StepActionOutcome.failed(ApiErrorCode.STEP_ACTION_NO_CONTENT, failureParams,
                "Package has no content attachments. Cannot run \"${actionLabel}\".")
        }

        def actionResult = executeAction(siteId, actionType, paths, environments)
        if (!actionResult.success) {
            logger.warn(
                'Step action {} did not complete on step {} site={}',
                actionType, step.name, siteId
            )
            return StepActionOutcome.failed(actionResult.errorCode as String, failureParams,
                (actionResult.errorMessage ?: "Step action \"${actionLabel}\" failed.") as String)
        }

        recordStepActionAudit(
            siteId, currentUser, workflowPackageId, step.name as String, actionLabel, paths.size(), true, null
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
            return StepActionOutcome.none()
        }

        if (successStepId == step.id) {
            return StepActionOutcome.none()
        }

        Map successStep
        try {
            successStep = definitionService.findStep(siteId, pkg.workflow_id as String, successStepId)
        } catch (Exception ignored) {
            successStep = null
        }
        if (!successStep) {
            logger.warn('Invalid success step {} configured for step {}', successStepId, step.id)
            // The success entry above already records this run, the failure gets no second one.
            return StepActionOutcome.failed(ApiErrorCode.STEP_ACTION_INVALID_SUCCESS_STEP,
                failureParams + [successStepId: successStepId],
                'Step action completed but the configured success step is invalid.', true)
        }
        return StepActionOutcome.advance(successStep)
    }

    /**
     * Records in the audit log that the action of a step failed or was not run, with the English reason.
     *
     * @param siteId the site the package belongs to.
     * @param currentUser the user whose move or creation started the chain.
     * @param workflowPackageId the package the action ran on.
     * @param step the step whose action failed, its name and action go into the note.
     * @param reason the failure text, including the move back when there is one.
     */
    void recordFailure(String siteId, CurrentUser currentUser, String workflowPackageId, Map step, String reason) {
        def actionLabel = StepActionType.displayLabel(WorkflowDefinitionSupport.resolveActionType(step))
        recordStepActionAudit(siteId, currentUser, workflowPackageId, step.name as String, actionLabel, 0, false, reason)
    }

    /**
     * Records the outcome of a step action in the audit log, the note naming the action, the step and either the number
     * of published items or the failure reason.
     *
     * @param siteId the site the package belongs to.
     * @param currentUser the user whose move or creation started the chain.
     * @param workflowPackageId the package the action ran on.
     * @param stepName the step whose action ran.
     * @param actionLabel the label of the action.
     * @param itemCount the number of content items the action handled, used on success only.
     * @param succeeded true for a success entry, false for a failure entry.
     * @param failureReason the failure text, used on failure only.
     */
    private void recordStepActionAudit(String siteId, CurrentUser currentUser, String workflowPackageId, String stepName,
                                       String actionLabel, int itemCount, boolean succeeded, String failureReason) {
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
     * @param actionType a normalized publish action, any other value fails with {@code STEP_ACTION_FAILED}.
     * @param paths the content paths of the package, only paths below `/site/`.
     * @param environments the publishing targets of the site, with the keys `live` and `staging`.
     * @return `success` with `triggersOotbStudioEmail` after publishing, or `errorCode` and `errorMessage`, never throws.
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
                    return [success: false, errorCode: ApiErrorCode.STEP_ACTION_FAILED,
                            errorMessage: "Unsupported step action: ${actionType}"]
            }
        } catch (Exception e) {
            // Studio's message names content paths, so only the exception class goes into the log.
            logger.warn('[crafterwf] Step action {} failed for site={} with {}', actionType, siteId, e.class.name)
            def errorCode = isActionDenied(e)
                ? ApiErrorCode.STEP_ACTION_PUBLISH_NOT_PERMITTED
                : ApiErrorCode.STEP_ACTION_PUBLISH_FAILED
            return [success: false, errorCode: errorCode, errorMessage: e.message ?: 'Step action failed unexpectedly.']
        }
    }

    /**
     * Tells whether Studio refused a publish for lack of permission, which it signals with its ActionDeniedException,
     * thrown directly or as the cause of another exception.
     *
     * @param failure the exception the publish threw.
     * @return true when the exception or one of its causes is an ActionDeniedException.
     */
    private static boolean isActionDenied(Throwable failure) {
        def current = failure
        while (current != null) {
            if (current instanceof ActionDeniedException) {
                return true
            }
            current = current.cause
        }
        return false
    }
}
