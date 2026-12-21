package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.model.StepActionType
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import plugins.de.xima.craftercms.plugin.crafterwf.util.SiteRoleSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.StepRuleJson
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.WorkflowDefinitionSupport

/**
 * Assembles the board of a workflow: its steps with the packages in each, as the board UI renders them.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowBoardService {

    private final WorkflowDefinitionService definitionService
    private final WorkflowPackageDao packageDao
    private final WorkflowPackageAttachmentDao attachmentDao
    private final StepRuleService stepRuleService
    private final SiteRoleSupport siteRoleSupport
    private final StudioUserSupport studioUserSupport

    WorkflowBoardService(WorkflowDefinitionService definitionService, WorkflowPackageDao packageDao,
                         WorkflowPackageAttachmentDao attachmentDao, StepRuleService stepRuleService,
                         SiteRoleSupport siteRoleSupport, StudioUserSupport studioUserSupport) {
        this.definitionService = definitionService
        this.packageDao = packageDao
        this.attachmentDao = attachmentDao
        this.stepRuleService = stepRuleService
        this.siteRoleSupport = siteRoleSupport
        this.studioUserSupport = studioUserSupport
    }

    /**
     * Builds the board of a workflow with the signed-in user's roles in the site, which the board compares with the
     * responsible roles of each step, and the creator of each package as a person resolved once per board.
     *
     * @param siteId the site of the workflow.
     * @param workflowId the workflow to show, null for the site's default workflow.
     * @param currentUser the user who opens the board, whose name is returned as `currentUser.username`, required.
     * @return the workflow, `currentUser` with `username` and `roles`, and the steps with their packages in board order.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws NotFoundException with WORKFLOW_NOT_FOUND for an unknown workflow, with NO_WORKFLOW when the site has none.
     */
    Map getBoard(String siteId, String workflowId, CurrentUser currentUser) {
        CurrentUser.require(currentUser)
        def definition = definitionService.resolveWorkflow(siteId, workflowId)
        if (!definition) {
            throw new NotFoundException(ApiErrorCode.NO_WORKFLOW, [:], 'The site has no workflow definition')
        }
        def resolvedWorkflowId = definition.id as String
        def steps = WorkflowDefinitionSupport.sortedSteps(definition)
        def packages = packageDao.findByWorkflow(siteId, resolvedWorkflowId)
        def userRoles = siteRoleSupport.getCurrentUserRoleNames(siteId)

        def packagesByStep = packages.groupBy { it.workflow_step_id?.toString() }
        def packageAttachmentSummary = buildPackageAttachmentSummary(siteId, packages)
        def creators = studioUserSupport.resolvePersons(packages.collect { it.created_by_username as String })

        return [
            workflow      : toWorkflowDto(definition),
            currentUser   : [
                username: currentUser.username,
                roles   : userRoles
            ],
            workflowSteps : steps.collect { step ->
                def stepKey = step.id?.toString()
                def stepPackages = (packagesByStep[stepKey] ?: []).collect { pkg ->
                    def counts = packageDao.countAttachments(siteId, pkg.id)
                    def summary = packageAttachmentSummary[pkg.id as String] ?: [:]
                    toPackageSummaryDto(pkg, counts, summary, StudioUserSupport.personOf(creators, pkg.created_by_username))
                }
                toStepDto(step, stepPackages)
            }
        ]
    }

    /**
     * Collects per package the content paths and their stored content types, which the board checks content rules with.
     *
     * @param siteId the site the packages belong to.
     * @param packages the package rows, `id` is read.
     * @return per package ID `contentPaths` and `contentTypes` aligned by position, an empty type where none is stored.
     */
    private Map buildPackageAttachmentSummary(String siteId, List<Map> packages) {
        def summary = [:]
        if (!attachmentDao || !packages) {
            return summary
        }
        packages.each { pkg ->
            // Only blank paths are dropped, the board pairs each path with the type at the same position.
            def refs = attachmentDao.findContentRefs(siteId, pkg.id as String).findAll { (it.content_path as String)?.trim() }
            summary[pkg.id as String] = [
                contentPaths : refs.collect { it.content_path as String },
                contentTypes : refs.collect { (it.content_type ?: '') as String }
            ]
        }
        return summary
    }

    /**
     * Reduces a workflow definition to the root fields the board response carries.
     *
     * @param definition the parsed definition.
     * @return the DTO with id, name and position.
     */
    private static Map toWorkflowDto(Map definition) {
        return [
            id            : definition.id,
            name          : definition.name,
            position      : definition.position
        ]
    }

    /**
     * Turns a stored step into the board column the UI renders, with only the step fields the plugin knows.
     *
     * @param step the step as stored in the definition.
     * @param packages the package DTOs of this step, in board order.
     * @return the column DTO, an unknown action type becomes `none` and a missing position `0`.
     */
    private Map toStepDto(Map step, List packages) {
        return [
            id                : step.id,
            name              : step.name,
            position          : step.position != null ? step.position.doubleValue() : 0,
            color             : step.color,
            actionType        : WorkflowDefinitionSupport.resolveActionType(step) ?: StepActionType.NONE,
            allowAddPackage   : WorkflowDefinitionSupport.allowsAddPackage(step),
            responsibleRoles  : StepRuleJson.parseResponsibleRoles(step),
            contentRule       : StepRuleJson.toContentRuleDto(step),
            transitionStepIds : step.transitionStepIds instanceof List
                ? step.transitionStepIds.collect { it?.toString()?.trim() }.findAll { it }
                : [],
            workflowPackages  : packages
        ]
    }

    private static Map toPackageSummaryDto(Map pkg, Map counts, Map attachmentSummary, Map createdBy) {
        return [
            id                : pkg.id,
            title             : pkg.title,
            description       : pkg.description,
            position          : pkg.position != null ? pkg.position.doubleValue() : 0,
            coverColor        : pkg.cover_color ?: 'blue',
            dueOn             : pkg.due_on,
            status            : pkg.status,
            createdBy         : createdBy,
            attachmentCount   : counts.attachments,
            commentCount      : counts.comments,
            contentPaths      : attachmentSummary.contentPaths ?: [],
            contentTypes      : attachmentSummary.contentTypes ?: []
        ]
    }
}
