package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ConflictException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import plugins.de.xima.craftercms.plugin.crafterwf.service.AuditLogService
import plugins.de.xima.craftercms.plugin.crafterwf.util.AttachmentDisplayName
import plugins.de.xima.craftercms.plugin.crafterwf.util.ContentTypeSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.WorkflowBeanLookup
import plugins.de.xima.craftercms.plugin.crafterwf.util.WorkflowDefinitionSupport

/**
 * Manages workflow packages: creating and moving them, editing title, due date and description, attaching content and
 * removing them, each change recorded in the audit log.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowPackageService {

    private final WorkflowPackageDao packageDao
    private final WorkflowPackageAttachmentDao attachmentDao
    private final CommentService commentService
    private final WorkflowDefinitionService definitionService
    private final AuditLogService auditLogService
    private final StepRuleService stepRuleService
    private final ContentTypeSupport contentTypeSupport
    private final def applicationContext
    private WorkflowStepActionService stepActionService

    WorkflowPackageService(WorkflowPackageDao packageDao, WorkflowPackageAttachmentDao attachmentDao,
                           CommentService commentService, WorkflowDefinitionService definitionService,
                           AuditLogService auditLogService, StepRuleService stepRuleService = null,
                           def applicationContext = null) {
        this.packageDao = packageDao
        this.attachmentDao = attachmentDao
        this.commentService = commentService
        this.definitionService = definitionService
        this.auditLogService = auditLogService
        this.stepRuleService = stepRuleService
        this.applicationContext = applicationContext
        this.contentTypeSupport = applicationContext ? new ContentTypeSupport(applicationContext) : null
    }

    void setStepActionService(WorkflowStepActionService stepActionService) {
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
     * @param workflowPackageId the package whose attachments are listed, an unknown package yields an empty list
     * @param previewServer base URL of Studio for the preview links, an empty value leaves the plain content path
     * @return a map with the list under {@code attachments}, each entry with {@code id}, {@code name} and {@code url}
     */
    Map getAttachmentsForUi(String siteId, String workflowPackageId, String previewServer) {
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
     * @return the package, or only {@code id} and {@code removed} when the step action removed it again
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
     * Creates a package at the end of a step and runs the step's action, unless the package is enrolled by the system.
     *
     * @param siteId the site the workflow belongs to
     * @param workflowId the workflow of the step
     * @param workflowStepId the step to create the package in
     * @param title the package title
     * @param description the package description, may be empty
     * @param coverColor the card color, may be null
     * @param currentUser the user who creates the package, or who saved the content for a listener, required
     * @param systemEnrollment true when a content listener creates the package, which skips the add check and the step action
     * @return the package, or only {@code id} and {@code removed} when the step action removed it again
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
        def stepActionResult = runStepActionsIfNeeded(siteId, pkg.id as String, currentUser, !systemEnrollment, null)
        if (stepActionResult.removed) {
            return toRemovedDto(pkg.id as String, stepActionResult)
        }
        return toPackageDto(requirePackage(siteId, pkg.id as String), stepActionResult)
    }

    /**
     * Moves a package to a position in a step and, when the step changes, runs the target step's action.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to move
     * @param workflowStepId the target step of the package's workflow
     * @param index the position in the target step, counted without the moved package, out of range appends
     * @param currentUser the user who moves the package, or who saved the content for a listener, required
     * @param executeStepActions false to move without running the target step's action
     * @param recordAudit false to leave out the `package_step_changed` entry
     * @param skipTransitionCheck true to skip responsibility, transitions and content rule, as step actions and listeners do
     * @return the package with the step action result, a `moveBlocked` result, or only `id` and `removed` after a removal
     * @throws IllegalArgumentException when currentUser is null
     * @throws NotFoundException with PACKAGE_NOT_FOUND or STEP_NOT_FOUND
     * @throws AccessDeniedException with NOT_RESPONSIBLE_FOR_STEP when the user is not responsible for the package's current step
     */
    Map movePackage(String siteId, String workflowPackageId, String workflowStepId, int index, CurrentUser currentUser,
                    boolean executeStepActions = true, boolean recordAudit = true, boolean skipTransitionCheck = false) {
        requireCurrentUser(currentUser)
        def pkg = requirePackage(siteId, workflowPackageId)
        def previousStepId = pkg.workflow_step_id as String
        def workflowId = pkg.workflow_id as String
        def step = definitionService.findStep(siteId, workflowId, workflowStepId)
        if (previousStepId != workflowStepId && !skipTransitionCheck) {
            def definition = definitionService.loadDefinition(siteId, workflowId)
            def fromStep = WorkflowDefinitionSupport.stepLookup(definition)[previousStepId]
            stepRuleService?.requireResponsibleForStep(siteId, fromStep)
            def allowedTargets = fromStep?.transitionStepIds
            if (allowedTargets instanceof List && !allowedTargets.isEmpty() &&
                !allowedTargets.contains(workflowStepId)) {
                return toMoveBlockedDto(pkg, [
                    allowed: false,
                    message: 'Packages cannot be moved directly to that step'
                ])
            }
        }
        if (previousStepId != workflowStepId && stepRuleService && !skipTransitionCheck) {
            def ruleCheck = stepRuleService.validateMoveToStep(siteId, step, workflowPackageId)
            if (!ruleCheck.allowed) {
                return toMoveBlockedDto(pkg, ruleCheck)
            }
        }
        packageDao.moveIntoStepOrder(siteId, workflowPackageId, workflowStepId, index, currentUser.id)

        def stepActionResult = [stepActionFailed: false]
        if (previousStepId != workflowStepId) {
            // Recorded before the step action, so the audit log keeps the order even when the action fails or removes.
            if (recordAudit) {
                def fromName = definitionService.findStepName(siteId, workflowId, previousStepId)
                auditLogService.record(
                    siteId,
                    currentUser,
                    AuditOperation.PACKAGE_STEP_CHANGED,
                    AuditTargetType.PACKAGE,
                    workflowPackageId,
                    "Moved package \"${pkg.title}\" from \"${fromName}\" to \"${step.name}\""
                )
            }
            stepActionResult = runStepActionsIfNeeded(
                siteId, workflowPackageId, currentUser, executeStepActions, previousStepId
            )
        }
        if (stepActionResult.removed) {
            return toRemovedDto(workflowPackageId, stepActionResult)
        }
        def updated = packageDao.findById(siteId, workflowPackageId)
        return toPackageDto(updated, stepActionResult)
    }

    /**
     * Runs the action of the step a package has just entered, when asked to and a step action service is wired.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package that entered the step
     * @param currentUser the user who caused the package to enter the step
     * @param executeStepActions false to skip the step action
     * @param previousStepId the step the package came from, null for a new package
     * @return the step action result, `stepActionFailed: false` when no action ran
     */
    private Map runStepActionsIfNeeded(String siteId, String workflowPackageId, CurrentUser currentUser,
                                       boolean executeStepActions, String previousStepId) {
        if (executeStepActions && stepActionService) {
            return stepActionService.onPackageEnteredStep(
                siteId, workflowPackageId, currentUser, previousStepId
            ) ?: [stepActionFailed: false]
        }
        return [stepActionFailed: false]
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
     * @param title the new title, trimmed, at most 512 characters
     * @param currentUser the user who renames the package, required
     * @return the package fields after the change
     * @throws IllegalArgumentException when currentUser is null or the title is blank or too long
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
     */
    Map updatePackageTitle(String siteId, String workflowPackageId, String title, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        def pkg = requirePackage(siteId, workflowPackageId)
        def trimmed = title?.trim()
        if (!trimmed) {
            throw new IllegalArgumentException('Package title is required')
        }
        if (trimmed.length() > 512) {
            throw new IllegalArgumentException('Package title must be 512 characters or fewer')
        }
        if (trimmed == pkg.title) {
            return [
                id             : pkg.id,
                workflowId     : pkg.workflow_id,
                workflowStepId : pkg.workflow_step_id,
                title          : pkg.title,
                description    : pkg.description,
                coverColor     : pkg.cover_color,
                dueOn          : pkg.due_on
            ]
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
        def updated = packageDao.findById(siteId, workflowPackageId)
        return [
            id             : updated.id,
            workflowId     : updated.workflow_id,
            workflowStepId : updated.workflow_step_id,
            title          : updated.title,
            description    : updated.description,
            coverColor     : updated.cover_color,
            dueOn          : updated.due_on
        ]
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
        def updated = packageDao.findById(siteId, workflowPackageId)
        return [
            id             : updated.id,
            workflowId     : updated.workflow_id,
            workflowStepId : updated.workflow_step_id,
            title          : updated.title,
            description    : updated.description,
            coverColor     : updated.cover_color,
            dueOn          : updated.due_on
        ]
    }

    /**
     * Sets or clears the description of a package and records the change in the audit log, leaving an unchanged
     * description untouched.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to change
     * @param description the new description, trimmed, blank or null clears it, at most 10,000 characters
     * @param currentUser the user who changes the description, required
     * @return the package fields after the change
     * @throws IllegalArgumentException when currentUser is null or the description is too long
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
     */
    Map updatePackageDescription(String siteId, String workflowPackageId, String description, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        def pkg = requirePackage(siteId, workflowPackageId)
        def normalized = description?.trim() ?: ''
        if (normalized.length() > 10000) {
            throw new IllegalArgumentException('Package description must be 10,000 characters or fewer')
        }
        def previous = pkg.description?.trim() ?: ''
        if (normalized == previous) {
            return [
                id             : pkg.id,
                workflowId     : pkg.workflow_id,
                workflowStepId : pkg.workflow_step_id,
                title          : pkg.title,
                description    : pkg.description,
                coverColor     : pkg.cover_color,
                dueOn          : pkg.due_on
            ]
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
        def updated = packageDao.findById(siteId, workflowPackageId)
        return [
            id             : updated.id,
            workflowId     : updated.workflow_id,
            workflowStepId : updated.workflow_step_id,
            title          : updated.title,
            description    : updated.description,
            coverColor     : updated.cover_color,
            dueOn          : updated.due_on
        ]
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
     * @param siteId the site the content belongs to
     * @param workflowId the workflow the listener belongs to
     * @param listener the matching listener, `stepId` and `packageNamePrefix` are required
     * @param contentPath the repository path of the saved item
     * @param contentType the item's content type, not used for the enrollment itself
     * @param currentUser the user who saved the item, required
     * @return the package id and title with the flags `created`, `attached`, `moved` and, after a remove action, `removed`
     * @throws IllegalArgumentException when currentUser is null or the listener lacks `stepId` or `packageNamePrefix`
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
        def displayName = resolveContentDisplayName(siteId, contentPath)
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
            movePackage(siteId, packageId, stepId, 0, currentUser, true, !created, true)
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
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to attach to
     * @param contentPath the repository path of the content item
     * @param displayName the name to show, a name derived from the path is used when blank
     * @param previewServer base URL of Studio for the preview link, an empty value leaves the plain content path
     * @param currentUser the user who attaches the content, or who saved it for a listener, required
     * @return the attachment with {@code id}, {@code name} and {@code url}
     * @throws IllegalArgumentException when currentUser is null
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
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
        def contentType = contentTypeSupport?.resolveContentType(siteId, contentPath)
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
     * Detaches a content reference from a package and records it in the audit log.
     *
     * @param siteId the site the package belongs to
     * @param workflowPackageId the package to detach from
     * @param attachmentId the content reference, an unknown id deletes nothing but is still recorded under its id
     * @param currentUser the user who detaches the content, required
     * @throws IllegalArgumentException when currentUser is null
     * @throws NotFoundException with PACKAGE_NOT_FOUND when the package does not exist
     */
    void removeAttachment(String siteId, String workflowPackageId, String attachmentId, CurrentUser currentUser) {
        requireCurrentUser(currentUser)
        def pkg = requirePackage(siteId, workflowPackageId)
        def attachmentLabel = resolveAttachmentLabel(siteId, attachmentId)
        attachmentDao.deleteContentRef(siteId, attachmentId)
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
        return "${base}/studio/plugin%3Fsite%3D${siteId}%26type%3Dapps%26pluginId%3Dde.xima.craftercms.plugin.crafterwf%26name%3Dcrafterwf%26file%3Dapp.js%23/preview%3FcontentId%3D${encodedPath}%26siteId%3D${siteId}"
    }

    /**
     * Resolves the name a content item is attached under, its internal name in Studio.
     *
     * @param contentPath the content path.
     * @return the internal name, or a name derived from the path when Studio does not know the item.
     */
    private String resolveContentDisplayName(String siteId, String contentPath) {
        try {
            def contentService = WorkflowBeanLookup.resolve(applicationContext, 'contentService')
            if (contentService?.metaClass?.respondsTo(contentService, 'getContent', String, String)) {
                def item = contentService.getContent(siteId, contentPath)
                def name = item?.internalName ?: item?.internal_name ?: item?.'internal-name'
                if (name) {
                    return name.toString().trim()
                }
            }
        } catch (Exception ignored) {
        }
        return AttachmentDisplayName.normalize(null, contentPath)
    }

    private static String buildListenerPackageTitle(String prefix, String displayName, String contentPath) {
        def safeName = AttachmentDisplayName.normalize(displayName, contentPath)
        return "${prefix}${safeName}"
    }

    /**
     * Resolves the name a content reference is recorded under in the audit log.
     *
     * @param siteId the site the reference belongs to
     * @param attachmentId the content reference
     * @return its display name, else a name derived from its path, else the id itself when the reference is unknown
     */
    private String resolveAttachmentLabel(String siteId, String attachmentId) {
        def ref = attachmentDao.findContentRefById(siteId, attachmentId)
        return AttachmentDisplayName.normalize(ref?.display_name as String, ref?.content_path as String) ?: attachmentId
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

    private static Map toMoveBlockedDto(Map pkg, Map ruleCheck) {
        def message = ruleCheck.userMessage ?: ruleCheck.reason ?: StepRuleService.CONTENT_BLOCKED_MESSAGE
        return [
            id             : pkg.id,
            workflowId     : pkg.workflow_id,
            workflowStepId : pkg.workflow_step_id,
            title          : pkg.title,
            description    : pkg.description,
            coverColor     : pkg.cover_color,
            dueOn          : pkg.due_on,
            moveBlocked    : true,
            moveBlockedReason: message,
            stepActionFailed: true,
            stepActionStatus: 'failed',
            stepActionMessage: message,
            userMessage    : message,
            reverted       : true
        ]
    }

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
        if (stepActionResult.stepActionFailed) {
            def failureMessage = stepActionResult.message as String
            dto.stepActionFailed = true
            dto.stepActionStatus = 'failed'
            dto.stepActionMessage = failureMessage
            dto.userMessage = failureMessage
            dto.reverted = stepActionResult.reverted == true
        }
        return dto
    }

    /**
     * Builds the response for a package that a step action removed, which has no row left to describe.
     *
     * @param workflowPackageId the removed package
     * @param stepActionResult the result of the step action
     * @return `id`, `removed` and the step action flags
     */
    private static Map toRemovedDto(String workflowPackageId, Map stepActionResult) {
        return [id: workflowPackageId, removed: true, stepActionFailed: false,
                stepActionSucceeded: stepActionResult.stepActionSucceeded == true]
    }
}
