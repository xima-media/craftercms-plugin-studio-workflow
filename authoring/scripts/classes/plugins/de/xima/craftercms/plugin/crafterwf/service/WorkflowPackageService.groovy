package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.slf4j.Logger
import org.slf4j.LoggerFactory
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.model.StepActionOutcome
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ConflictException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import plugins.de.xima.craftercms.plugin.crafterwf.service.AuditLogService
import plugins.de.xima.craftercms.plugin.crafterwf.util.AttachmentDisplayName
import plugins.de.xima.craftercms.plugin.crafterwf.util.ContentTypeSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.WorkflowDefinitionSupport

/**
 * Manages workflow packages: creating and moving them, running the chain of step actions a package enters, editing
 * title, due date and description, attaching content and removing them, each change recorded in the audit log.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowPackageService {

    static final int TITLE_MAX_LENGTH = 512
    static final int DESCRIPTION_MAX_LENGTH = 10000
    /** How often one move or creation may take a package into the same step, the first entry included, before actions stop. */
    static final int MAX_STEP_ENTRIES = 2

    private static final Logger logger = LoggerFactory.getLogger(WorkflowPackageService)

    private final WorkflowPackageDao packageDao
    private final WorkflowPackageAttachmentDao attachmentDao
    private final CommentService commentService
    private final WorkflowDefinitionService definitionService
    private final AuditLogService auditLogService
    private final StepRuleService stepRuleService
    private final ContentTypeSupport contentTypeSupport
    private final WorkflowStepActionService stepActionService

    WorkflowPackageService(WorkflowPackageDao packageDao, WorkflowPackageAttachmentDao attachmentDao,
                           CommentService commentService, WorkflowDefinitionService definitionService,
                           AuditLogService auditLogService, StepRuleService stepRuleService,
                           ContentTypeSupport contentTypeSupport, WorkflowStepActionService stepActionService) {
        this.packageDao = packageDao
        this.attachmentDao = attachmentDao
        this.commentService = commentService
        this.definitionService = definitionService
        this.auditLogService = auditLogService
        this.stepRuleService = stepRuleService
        this.contentTypeSupport = contentTypeSupport
        this.stepActionService = stepActionService
    }

    /**
     * Loads a package with its content references, each with a preview link, and its comments.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to load
     * @param previewServer base URL of Studio for the preview links, an empty value leaves the plain content path
     * @return a map with {@code workflowPackage}, {@code contentRefs} and {@code comments}
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
     */
    Map getPackage(String siteId, String workflowPackageId, String previewServer) {
        def pkg = requirePackage(siteId, workflowPackageId)
        def contentRefs = attachmentDao.findContentRefs(siteId, workflowPackageId)

        return [
            workflowPackage: [
                id              : pkg.id,
                workflowId      : pkg.workflow_id,
                workflowStepId  : pkg.workflow_step_id,
                title           : pkg.title,
                description     : pkg.description,
                coverColor      : pkg.cover_color,
                dueOn           : pkg.due_on
            ],
            contentRefs    : contentRefs.collect { ref ->
                [
                    id          : ref.id,
                    contentPath : ref.content_path,
                    displayName : ref.display_name,
                    previewUrl  : buildContentPreviewUrl(previewServer, siteId, ref.content_path),
                    sortOrder   : ref.sort_order
                ]
            },
            comments       : listPackageComments(siteId, workflowPackageId, true)
        ]
    }

    /**
     * Lists the content references of a package in the shape the board shows them, with display name and preview link.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package whose attachments are listed
     * @param previewServer base URL of Studio for the preview links, an empty value leaves the plain content path
     * @return a map with the list under {@code attachments}, each entry with {@code id}, {@code name} and {@code url}
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
     */
    Map getAttachmentsForUi(String siteId, String workflowPackageId, String previewServer) {
        requirePackage(siteId, workflowPackageId)
        def contentRefs = attachmentDao.findContentRefs(siteId, workflowPackageId)
        def attachments = []

        contentRefs.each { ref ->
            attachments << [
                id   : ref.id,
                name : AttachmentDisplayName.normalize(ref.display_name, ref.content_path),
                url  : buildContentPreviewUrl(previewServer, siteId, ref.content_path)
            ]
        }

        return [attachments: attachments]
    }

    /**
     * Creates a package in a step found by its ID among all workflows of the site, see {@link #createPackageInWorkflow}.
     *
     * @param siteId the site the workflow belongs to
     * @param workflowStepId the step to create the package in
     * @param title the package title
     * @param description the package description, may be empty
     * @param coverColor the card color, may be null
     * @param currentUser the user who creates the package, required
     * @param systemEnrollment true when a content listener creates the package
     * @return the package, with {@code stepActionError} when a step action failed, or only {@code id} and {@code removed}
     * @throws IllegalArgumentException when currentUser is null
     * @throws NotFoundException with STEP_NOT_FOUND when no workflow of the site has such a step
     */
    Map createPackage(String siteId, String workflowStepId, String title, String description,
                      String coverColor, CurrentUser currentUser, boolean systemEnrollment = false) {
        requireCurrentUser(currentUser)
        def located = definitionService.findStepByIdInSite(siteId, workflowStepId)
        return createPackageInWorkflow(
            siteId, located.workflowId as String, workflowStepId, title, description,
            coverColor, currentUser, systemEnrollment
        )
    }

    /**
     * Creates a package at the end of a step and runs the step's action and those that follow from it, unless the package
     * is enrolled by the system.
     *
     * @param siteId the site the workflow belongs to
     * @param workflowId the workflow of the step
     * @param workflowStepId the step to create the package in
     * @param title the package title
     * @param description the package description, may be empty
     * @param coverColor the card color, may be null
     * @param currentUser the user who creates the package, or who saved the content for a listener, required
     * @param systemEnrollment true when a content listener creates the package, which skips the add check and the step action
     * @return the package, with {@code stepActionError} when a step action failed, or only {@code id} and {@code removed}
     * @throws IllegalArgumentException when currentUser is null
     * @throws NotFoundException with STEP_NOT_FOUND when the workflow has no such step
     * @throws ConflictException with ADD_PACKAGE_NOT_ALLOWED when the step does not allow adding packages
     */
    Map createPackageInWorkflow(String siteId, String workflowId, String workflowStepId, String title,
                                String description, String coverColor, CurrentUser currentUser,
                                boolean systemEnrollment = false) {
        requireCurrentUser(currentUser)
        def step = definitionService.findStep(siteId, workflowId, workflowStepId)
        if (!systemEnrollment && !WorkflowDefinitionSupport.allowsAddPackage(step)) {
            throw new ConflictException(
                ApiErrorCode.ADD_PACKAGE_NOT_ALLOWED,
                [workflowStepId: workflowStepId],
                "Adding packages is not allowed in step ${workflowStepId}"
            )
        }
        def pkg = packageDao.insertAtEnd(
            siteId, workflowId, workflowStepId, title, description, coverColor, currentUser.id, currentUser.username
        )
        auditLogService.record(
            siteId,
            currentUser,
            AuditOperation.PACKAGE_CREATED,
            AuditTargetType.PACKAGE,
            pkg.id as String,
            systemEnrollment
                ? "Auto-enrolled content into package \"${pkg.title}\" in step \"${step.name}\""
                : "Created package \"${pkg.title}\" in step \"${step.name}\""
        )
        def stepActionResult = systemEnrollment
            ? [:]
            : runStepActions(siteId, pkg, workflowStepId, step, null, currentUser)
        if (stepActionResult.removed) {
            return toRemovedDto(pkg.id as String)
        }
        return toPackageDto(requirePackage(siteId, pkg.id as String), stepActionResult)
    }

    /**
     * Moves a package to a position in a step and, when the step changes, runs the target step's action and those that
     * follow from it, see {@link #runStepActions}. Listeners skip the checks of responsibility, transitions and content
     * rule.
     *
     * @param siteId the site the package belongs to.
     * @param workflowPackageId the package to move.
     * @param workflowStepId the target step of the package's workflow.
     * @param index the position in the target step, counted without the moved package, out of range appends.
     * @param currentUser the user who moves the package or who saved the content for a listener, required.
     * @param skipTransitionCheck true to skip responsibility, transitions and content rule.
     * @return the package, with `stepActionError` or `moveBlocked` when set, or only `id` and `removed` after a removal.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws NotFoundException with PACKAGE_NOT_FOUND or STEP_NOT_FOUND.
     * @throws AccessDeniedException with NOT_RESPONSIBLE_FOR_STEP when the user is not responsible for the current step.
     */
    Map movePackage(String siteId, String workflowPackageId, String workflowStepId, int index, CurrentUser currentUser,
                    boolean skipTransitionCheck = false) {
        requireCurrentUser(currentUser)
        def pkg = requirePackage(siteId, workflowPackageId)
        def previousStepId = pkg.workflow_step_id as String
        def workflowId = pkg.workflow_id as String
        def step = definitionService.findStep(siteId, workflowId, workflowStepId)
        if (previousStepId != workflowStepId && !skipTransitionCheck) {
            def definition = definitionService.loadDefinition(siteId, workflowId)
            def fromStep = WorkflowDefinitionSupport.stepLookup(definition)[previousStepId]
            stepRuleService.requireResponsibleForStep(siteId, fromStep)
            def allowedTargets = fromStep?.transitionStepIds
            if (allowedTargets instanceof List && !allowedTargets.isEmpty() &&
                !allowedTargets.contains(workflowStepId)) {
                return toMoveBlockedDto(pkg, ApiErrorCode.MOVE_TRANSITION_NOT_ALLOWED, [workflowStepId: workflowStepId])
            }
        }
        if (previousStepId != workflowStepId && !skipTransitionCheck) {
            def ruleCheck = stepRuleService.validateMoveToStep(siteId, step, workflowPackageId)
            if (!ruleCheck.allowed) {
                return toMoveBlockedDto(pkg, ruleCheck.code as String, ruleCheck.params as Map)
            }
        }
        moveIntoStep(siteId, pkg, previousStepId, workflowStepId, step, index, currentUser)

        def stepActionResult = [:]
        if (previousStepId != workflowStepId) {
            stepActionResult = runStepActions(siteId, pkg, workflowStepId, step, previousStepId, currentUser)
        }
        if (stepActionResult.removed) {
            return toRemovedDto(workflowPackageId)
        }
        def updated = packageDao.findById(siteId, workflowPackageId)
        return toPackageDto(updated, stepActionResult)
    }

    /**
     * Puts a package at a position in a step and, when the step changes, records the move in the audit log.
     *
     * @param siteId the site the package belongs to.
     * @param pkg the package row, `id`, `workflow_id` and `title` are read.
     * @param fromStepId the step the package is in.
     * @param toStepId the step to put the package in, may equal fromStepId to reorder.
     * @param toStep the target step as stored in the definition, its name goes into the audit note.
     * @param index the position in the target step, counted without the moved package, out of range appends.
     * @param currentUser the user the move is recorded for.
     */
    private void moveIntoStep(String siteId, Map pkg, String fromStepId, String toStepId, Map toStep, int index,
                              CurrentUser currentUser) {
        def workflowPackageId = pkg.id as String
        packageDao.moveIntoStepOrder(siteId, workflowPackageId, toStepId, index, currentUser.id)
        if (fromStepId == toStepId) {
            return
        }
        def fromName = definitionService.findStepName(siteId, pkg.workflow_id as String, fromStepId)
        auditLogService.record(
            siteId,
            currentUser,
            AuditOperation.PACKAGE_STEP_CHANGED,
            AuditTargetType.PACKAGE,
            workflowPackageId,
            "Moved package \"${pkg.title}\" from \"${fromName}\" to \"${toStep.name}\""
        )
    }

    /**
     * Runs the action of the step a package has entered and follows its outcome until a step needs no follow-up: moves
     * the package on to the success step, whose action runs next, removes it, or moves it back to the step it came from
     * when an action fails. A package that enters the same step more than {@link #MAX_STEP_ENTRIES} times stops there
     * without that step's action and goes back like after a failure with {@code STEP_ACTION_LOOP}.
     *
     * @param siteId the site the package belongs to.
     * @param pkg the package row, `id`, `workflow_id` and `title` are read.
     * @param enteredStepId the step the package has entered.
     * @param enteredStep the entered step as stored in the definition.
     * @param previousStepId the step the package came from, null for a new package, which stays put when its first action fails.
     * @param currentUser the user whose move or creation started the chain, recorded in every audit entry.
     * @return `removed` after a removal, the result of {@link #failStepAction} after a failure, otherwise an empty map.
     */
    private Map runStepActions(String siteId, Map pkg, String enteredStepId, Map enteredStep, String previousStepId,
                               CurrentUser currentUser) {
        def stepId = enteredStepId
        def step = enteredStep
        def fromStepId = previousStepId
        Map<String, Integer> entries = [(stepId): 1]
        while (true) {
            if (entries[stepId] > MAX_STEP_ENTRIES) {
                def reason = "Stopped the step actions because the package entered step \"${step.name}\" more than " +
                    "${MAX_STEP_ENTRIES} times."
                return failStepAction(siteId, pkg, stepId, step, fromStepId, ApiErrorCode.STEP_ACTION_LOOP,
                    [workflowStepId: stepId], reason as String, true, currentUser)
            }
            def outcome = stepActionService.runEnteredStepAction(siteId, pkg, step, currentUser)
            if (outcome.kind == StepActionOutcome.ADVANCE) {
                def nextStepId = outcome.targetStep.id as String
                moveIntoStep(siteId, pkg, stepId, nextStepId, outcome.targetStep, 0, currentUser)
                fromStepId = stepId
                stepId = nextStepId
                step = outcome.targetStep
                entries[stepId] = (entries[stepId] ?: 0) + 1
            } else if (outcome.kind == StepActionOutcome.REMOVE) {
                return removeInStep(siteId, pkg, stepId, step, fromStepId, currentUser)
            } else if (outcome.kind == StepActionOutcome.FAILED) {
                return failStepAction(siteId, pkg, stepId, step, fromStepId, outcome.code, outcome.params, outcome.message,
                    !outcome.alreadyAudited, currentUser)
            } else {
                return [:]
            }
        }
    }

    /**
     * Removes a package that entered a remove step and treats a failed removal like a failed action with
     * {@code STEP_ACTION_REMOVE_FAILED}, which leaves the package complete because the removal runs in one transaction.
     *
     * @param siteId the site the package belongs to.
     * @param pkg the package row.
     * @param stepId the remove step.
     * @param step the remove step as stored in the definition, its name goes into the audit note.
     * @param fromStepId the step the package came from, null when the package was created in this step.
     * @param currentUser the user whose move or creation started the chain.
     * @return `removed` true on success, otherwise the result of {@link #failStepAction}.
     */
    private Map removeInStep(String siteId, Map pkg, String stepId, Map step, String fromStepId, CurrentUser currentUser) {
        try {
            removePackage(siteId, pkg.id as String, currentUser, step.name as String)
            logger.info('[crafterwf] Removed a package automatically in step "{}" (site={})', step.name, siteId)
            return [removed: true]
        } catch (Exception e) {
            logger.warn(
                '[crafterwf] Remove step action failed on step "{}" (site={}) with {}', step.name, siteId, e.class.name
            )
            def reason = e.message ?: 'Removing the package failed unexpectedly.'
            return failStepAction(siteId, pkg, stepId, step, fromStepId, ApiErrorCode.STEP_ACTION_REMOVE_FAILED,
                [workflowStepId: stepId], reason, true, currentUser)
        }
    }

    /**
     * Ends a chain of step actions with a failure: records it for the step and moves the package back to the step it
     * came from, if it came from another one, without an audit entry and without running that step's action.
     *
     * @param siteId the site the package belongs to.
     * @param pkg the package row.
     * @param stepId the step whose action failed or was stopped.
     * @param step that step as stored in the definition.
     * @param fromStepId the step to move back to, null or blank to leave the package where it is.
     * @param code the error code from {@link ApiErrorCode} the response reports.
     * @param params the values the message of the code needs.
     * @param reason the English failure text for the audit log, extended by the move back when there is one.
     * @param recordFailure false when the step action has already written its audit entry.
     * @param currentUser the user whose move or creation started the chain.
     * @return `stepActionError` with `code` and `params`, `reverted` and the resulting `workflowStepId`.
     */
    private Map failStepAction(String siteId, Map pkg, String stepId, Map step, String fromStepId, String code, Map params,
                               String reason, boolean recordFailure, CurrentUser currentUser) {
        def workflowPackageId = pkg.id as String
        def reverted = fromStepId?.trim() && fromStepId != stepId
        def message = reverted ? "${reason} The package was moved back to the previous step." as String : reason
        if (recordFailure) {
            stepActionService.recordFailure(siteId, currentUser, workflowPackageId, step, message)
        }
        if (reverted) {
            packageDao.moveIntoStepOrder(siteId, workflowPackageId, fromStepId, 0, currentUser.id)
        }
        return [
            stepActionError: [code: code, params: params],
            reverted       : reverted,
            workflowStepId : reverted ? fromStepId : stepId
        ]
    }

    /**
     * Deletes a package with its comments, notifications and content references and records the removal with the
     * package title in the audit log, which keeps the package's earlier entries.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to remove
     * @param currentUser the user who removes the package, or whose move triggered the removing step action, required
     * @param stepName the step whose action removes the package, named in the audit note, null for a manual removal
     * @throws IllegalArgumentException when currentUser is null, before anything is deleted
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
     */
    void removePackage(String siteId, String workflowPackageId, CurrentUser currentUser, String stepName = null) {
        requireCurrentUser(currentUser)
        def title = requirePackage(siteId, workflowPackageId).title as String
        if (!packageDao.delete(siteId, workflowPackageId)) {
            // A concurrent removal deleted it first and has recorded the entry.
            return
        }
        auditLogService.record(
            siteId,
            currentUser,
            AuditOperation.PACKAGE_REMOVED,
            AuditTargetType.PACKAGE,
            workflowPackageId,
            stepName
                ? "Removed package \"${title}\" automatically in step \"${stepName}\""
                : "Removed package \"${title}\""
        )
    }

    /**
     * Renames a package and records the change in the audit log, leaving an unchanged title untouched.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to rename
     * @param title the new title, trimmed, at most {@link #TITLE_MAX_LENGTH} characters
     * @param currentUser the user who renames the package, required
     * @return the package fields after the change
     * @throws IllegalArgumentException when currentUser is null
     * @throws InvalidInputException with MISSING_PARAMETER for a blank title, INVALID_PARAMETER for a too long one
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
     */
    Map updatePackageTitle(String siteId, String workflowPackageId, String title, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        def trimmed = title?.trim()
        if (!trimmed) {
            throw new InvalidInputException(ApiErrorCode.MISSING_PARAMETER, [name: 'title'], 'Package title is required')
        }
        if (trimmed.length() > TITLE_MAX_LENGTH) {
            throw new InvalidInputException(
                ApiErrorCode.INVALID_PARAMETER, [name: 'title'], "Package title must be ${TITLE_MAX_LENGTH} characters or fewer"
            )
        }
        def pkg = requirePackage(siteId, workflowPackageId)
        if (trimmed == pkg.title) {
            return toPackageDto(pkg)
        }
        def previousTitle = pkg.title
        packageDao.updateTitle(siteId, workflowPackageId, trimmed, currentUser.id)
        auditLogService.record(
            siteId,
            currentUser,
            AuditOperation.PACKAGE_MODIFIED,
            AuditTargetType.PACKAGE,
            workflowPackageId,
            "Renamed package from \"${previousTitle}\" to \"${trimmed}\""
        )
        return toPackageDto(packageDao.findById(siteId, workflowPackageId))
    }

    /**
     * Sets or clears the due date of a package and records the change in the audit log.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to change
     * @param dueOn the new due date, null clears it
     * @param currentUser the user who changes the due date, required
     * @return the package fields after the change
     * @throws IllegalArgumentException when currentUser is null
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
     */
    Map updatePackageDueOn(String siteId, String workflowPackageId, Date dueOn, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        requirePackage(siteId, workflowPackageId)
        packageDao.updateDueOn(siteId, workflowPackageId, dueOn, currentUser.id)
        auditLogService.record(
            siteId,
            currentUser,
            AuditOperation.PACKAGE_MODIFIED,
            AuditTargetType.PACKAGE,
            workflowPackageId,
            dueOn ? "Set package due date to ${dueOn}" : 'Cleared package due date'
        )
        return toPackageDto(packageDao.findById(siteId, workflowPackageId))
    }

    /**
     * Sets or clears the description of a package and records the change in the audit log, leaving an unchanged
     * description untouched.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to change
     * @param description the new description, null or blank clears it, at most {@link #DESCRIPTION_MAX_LENGTH} characters trimmed
     * @param currentUser the user who changes the description, required
     * @return the package fields after the change
     * @throws IllegalArgumentException when currentUser is null
     * @throws InvalidInputException with INVALID_PARAMETER when the description is too long
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
     */
    Map updatePackageDescription(String siteId, String workflowPackageId, String description, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        def normalized = description?.trim() ?: ''
        if (normalized.length() > DESCRIPTION_MAX_LENGTH) {
            throw new InvalidInputException(
                ApiErrorCode.INVALID_PARAMETER, [name: 'description'],
                "Package description must be ${DESCRIPTION_MAX_LENGTH} characters or fewer"
            )
        }
        def pkg = requirePackage(siteId, workflowPackageId)
        def previous = pkg.description?.trim() ?: ''
        if (normalized == previous) {
            return toPackageDto(pkg)
        }
        packageDao.updateDescription(siteId, workflowPackageId, normalized, currentUser.id)
        auditLogService.record(
            siteId,
            currentUser,
            AuditOperation.PACKAGE_MODIFIED,
            AuditTargetType.PACKAGE,
            workflowPackageId,
            describePackageDescriptionChange(previous, normalized)
        )
        return toPackageDto(packageDao.findById(siteId, workflowPackageId))
    }

    List<Map> findPackagesWithCommentsByContentPath(String siteId, String contentPath,
                                                    boolean includeResolved = true, boolean includeArchived = false) {
        if (!contentPath?.trim()) {
            return []
        }
        def packages = attachmentDao.findPackagesByContentPath(siteId, contentPath.trim())
        return packages.collect { pkg ->
            [
                workflowPackageId : pkg.workflow_package_id,
                workflowId        : pkg.workflow_id,
                workflowName      : pkg.workflow_name,
                title             : pkg.title,
                coverColor        : pkg.cover_color,
                workflowStepId    : pkg.workflow_step_id,
                workflowStepName  : pkg.workflow_step_name,
                dueOn             : pkg.due_on,
                comments          : listPackageComments(
                    siteId, pkg.workflow_package_id as String, includeResolved, includeArchived
                )
            ]
        }
    }

    /**
     * Puts a saved content item into the listener's step: finds or creates its package, attaches the item and moves the
     * package there regardless of responsibility, transitions and content rule.
     *
     * @param siteId the site the content belongs to.
     * @param workflowId the workflow the listener belongs to.
     * @param listener the matching listener, `stepId` and `packageNamePrefix` are required.
     * @param contentPath the repository path of the saved item.
     * @param contentType the item's content type, not used for the enrollment itself.
     * @param currentUser the user who saved the item, required.
     * @return the package id and title with the flags `created`, `attached`, `moved` and, after a remove action, `removed`.
     * @throws IllegalArgumentException when currentUser is null or the listener lacks `stepId` or `packageNamePrefix`.
     */
    Map enrollContentFromListener(String siteId, String workflowId, Map listener, String contentPath,
                                  String contentType, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        def stepId = listener?.stepId?.toString()?.trim()
        def prefix = listener?.packageNamePrefix?.toString()?.trim()
        if (!stepId || !prefix) {
            throw new IllegalArgumentException('Listener action requires stepId and packageNamePrefix')
        }
        definitionService.findStep(siteId, workflowId, stepId)
        def displayName = AttachmentDisplayName.normalize(null, contentPath)
        def packageTitle = buildListenerPackageTitle(prefix, displayName, contentPath)
        def pkg = packageDao.findByWorkflowAndContentPath(siteId, workflowId, contentPath)
        if (!pkg) {
            pkg = packageDao.findByWorkflowAndTitle(siteId, workflowId, packageTitle)
        }
        def created = false
        if (!pkg) {
            def createdDto = createPackageInWorkflow(
                siteId, workflowId, stepId, packageTitle, '', null, currentUser, true
            )
            pkg = packageDao.findById(siteId, createdDto.id as String)
            created = true
        }
        def packageId = pkg.id as String
        def refs = attachmentDao.findContentRefs(siteId, packageId)
        def alreadyAttached = refs.any { (it.content_path as String) == contentPath }
        if (!alreadyAttached) {
            attachContent(siteId, packageId, contentPath, displayName, null, currentUser)
        }
        def currentStepId = pkg.workflow_step_id as String
        def moved = false
        if (currentStepId != stepId) {
            // Edited content always returns to the listener's step, so neither responsibility nor step rules apply here.
            movePackage(siteId, packageId, stepId, 0, currentUser, true)
            moved = true
        }
        def updated = packageDao.findById(siteId, packageId)
        if (!updated) {
            // The action of the target step removed the package.
            return [workflowPackageId: packageId, title: pkg.title, created: created, attached: !alreadyAttached,
                    moved: moved, removed: true]
        }
        return [
            workflowPackageId: packageId,
            title            : updated.title,
            workflowStepId   : updated.workflow_step_id,
            created          : created,
            attached         : !alreadyAttached,
            moved            : moved
        ]
    }

    /**
     * Attaches a content item to a package and records it in the audit log, returning the existing reference unchanged
     * when the path is already attached.
     *
     * @param siteId the site the package belongs to.
     * @param workflowPackageId the package to attach to.
     * @param contentPath the repository path of the content item.
     * @param displayName the name to show, a name derived from the path is used when blank.
     * @param previewServer base URL of Studio for the preview link, an empty value leaves the plain content path.
     * @param currentUser the user who attaches the content or who saved it for a listener, required.
     * @return the attachment with {@code id}, {@code name} and {@code url}.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist.
     */
    Map attachContent(String siteId, String workflowPackageId, String contentPath, String displayName,
                      String previewServer, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        requirePackage(siteId, workflowPackageId)
        def refs = attachmentDao.findContentRefs(siteId, workflowPackageId)
        if (refs.any { (it.content_path as String) == contentPath }) {
            def existing = refs.find { (it.content_path as String) == contentPath }
            return [
                id   : existing.id,
                name : AttachmentDisplayName.normalize(existing.display_name as String, existing.content_path as String),
                url  : buildContentPreviewUrl(previewServer, siteId, existing.content_path as String)
            ]
        }
        def safeName = AttachmentDisplayName.normalize(displayName, contentPath)
        def contentType = contentTypeSupport.resolveContentType(siteId, contentPath)
        def ref = attachmentDao.insertContentRef(siteId, workflowPackageId, contentPath, safeName, currentUser.id, contentType)
        def pkg = requirePackage(siteId, workflowPackageId)
        auditLogService.record(
            siteId,
            currentUser,
            AuditOperation.PACKAGE_MODIFIED,
            AuditTargetType.PACKAGE,
            workflowPackageId,
            "Added content \"${safeName}\" (${contentPath}) to package \"${pkg.title}\""
        )
        return [
            id   : ref.id,
            name : AttachmentDisplayName.normalize(ref.display_name, ref.content_path),
            url  : buildContentPreviewUrl(previewServer, siteId, ref.content_path)
        ]
    }

    /**
     * Detaches a content reference from its package and records it in the audit log under its display name.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to detach from
     * @param attachmentId the content reference, it must belong to this package
     * @param currentUser the user who detaches the content, required
     * @throws IllegalArgumentException when currentUser is null
     * @throws NotFoundException with PACKAGE_NOT_FOUND, or ATTACHMENT_NOT_FOUND before anything is deleted or recorded
     */
    void removeAttachment(String siteId, String workflowPackageId, String attachmentId, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        def pkg = requirePackage(siteId, workflowPackageId)
        def ref = attachmentDao.findContentRefInPackage(siteId, workflowPackageId, attachmentId)
        if (!ref) {
            throw new NotFoundException(
                ApiErrorCode.ATTACHMENT_NOT_FOUND,
                [attachmentId: attachmentId],
                "Attachment ${attachmentId} not found in package ${workflowPackageId}"
            )
        }
        if (!attachmentDao.deleteContentRefInPackage(siteId, workflowPackageId, attachmentId)) {
            // A concurrent removal deleted it first and has recorded the entry.
            return
        }
        def attachmentLabel = AttachmentDisplayName.normalize(ref.display_name as String, ref.content_path as String)
        auditLogService.record(
            siteId,
            currentUser,
            AuditOperation.PACKAGE_MODIFIED,
            AuditTargetType.PACKAGE,
            workflowPackageId,
            "Removed content \"${attachmentLabel}\" from package \"${pkg.title}\""
        )
    }

    List<Map> listPackageComments(String siteId, String workflowPackageId,
                                  boolean includeResolved = true, boolean includeArchived = false) {
        return commentService.listComments(
            siteId, CommentTargetType.WORKFLOW_PACKAGE, workflowPackageId, includeResolved, includeArchived
        )
    }

    /**
     * Rejects a package change without the signed-in user, before anything changes.
     *
     * @param currentUser the user to check
     * @throws IllegalArgumentException when currentUser is null
     */
    private static void requireCurrentUser(CurrentUser currentUser) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
    }

    /**
     * Loads a package the caller expects to exist.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to load
     * @return the package row
     * @throws NotFoundException with {@link ApiErrorCode#PACKAGE_NOT_FOUND} when the site has no such package
     */
    private Map requirePackage(String siteId, String workflowPackageId) {
        def pkg = packageDao.findById(siteId, workflowPackageId)
        if (!pkg) {
            throw new NotFoundException(
                ApiErrorCode.PACKAGE_NOT_FOUND,
                [workflowPackageId: workflowPackageId],
                "WorkflowPackage not found: ${workflowPackageId}"
            )
        }
        return pkg
    }

    static String buildContentPreviewUrl(String server, String siteId, String contentPath) {
        if (!contentPath) {
            return contentPath
        }
        if (contentPath.startsWith('/static-assets/')) {
            return contentPath
        }
        if (!server) {
            return contentPath
        }
        def base = server.endsWith('/') ? server[0..-2] : server
        def encodedPath = java.net.URLEncoder.encode(contentPath, 'UTF-8').replace('+', '%20')
        return "${base}/studio/plugin%3Fsite%3D${siteId}%26type%3Dapps" +
            "%26pluginId%3Dde.xima.craftercms.plugin.crafterwf%26name%3Dcrafterwf%26file%3Dapp.js" +
            "%23/preview%3FcontentId%3D${encodedPath}%26siteId%3D${siteId}"
    }

    private static String buildListenerPackageTitle(String prefix, String displayName, String contentPath) {
        def safeName = AttachmentDisplayName.normalize(displayName, contentPath)
        return "${prefix}${safeName}"
    }

    private static String describePackageDescriptionChange(String previous, String next) {
        if (!previous && next) {
            return 'Set package description'
        }
        if (previous && !next) {
            return 'Cleared package description'
        }
        return 'Updated package description'
    }

    /**
     * Builds the response for a move the transitions or the content rule blocked, with the package where it was.
     *
     * @param pkg the package row, unchanged by the blocked move.
     * @param code the error code from {@link ApiErrorCode} that names the rule.
     * @param params the values the message of the code needs.
     * @return the package fields with `moveBlocked` holding `code` and `params`.
     */
    private static Map toMoveBlockedDto(Map pkg, String code, Map params) {
        def dto = toPackageDto(pkg)
        dto.moveBlocked = [code: code, params: params]
        return dto
    }

    /**
     * Builds the response for a package, with the outcome of its step actions when one failed.
     *
     * @param pkg the package row.
     * @param stepActionResult the result of {@link #runStepActions}, empty when no step action ran or none failed.
     * @return the package fields, the step from the result when it names one, and `stepActionError` and `reverted` on failure.
     */
    private static Map toPackageDto(Map pkg, Map stepActionResult = [:]) {
        def dto = [
            id             : pkg.id,
            workflowId     : pkg.workflow_id,
            workflowStepId : stepActionResult.workflowStepId ?: pkg.workflow_step_id,
            title          : pkg.title,
            description    : pkg.description,
            coverColor     : pkg.cover_color,
            dueOn          : pkg.due_on
        ]
        if (stepActionResult.stepActionError) {
            dto.stepActionError = stepActionResult.stepActionError
            dto.reverted = stepActionResult.reverted == true
        }
        return dto
    }

    /**
     * Builds the response for a package that a step action removed, which has no row left to describe.
     *
     * @param workflowPackageId the removed package
     * @return `id` and `removed`
     */
    private static Map toRemovedDto(String workflowPackageId) {
        return [id: workflowPackageId, removed: true]
    }
}
