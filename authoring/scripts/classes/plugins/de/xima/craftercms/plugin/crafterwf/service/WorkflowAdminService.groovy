package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.db.WorkflowDb
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ConflictException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException

/**
 * Backs the administration of the plugin: schema status and installation, the workflow definitions of a site and the
 * publishing targets the step actions can choose from.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowAdminService {

    private final WorkflowDb db
    private final WorkflowPackageDao packageDao
    private final WorkflowDefinitionService definitionService
    private final PublishingEnvironmentSupport publishingEnvironmentSupport

    WorkflowAdminService(WorkflowDb db, WorkflowPackageDao packageDao, WorkflowDefinitionService definitionService,
                         PublishingEnvironmentSupport publishingEnvironmentSupport) {
        this.db = db
        this.packageDao = packageDao
        this.definitionService = definitionService
        this.publishingEnvironmentSupport = publishingEnvironmentSupport
    }

    Map getSchemaStatus() {
        return db.getSchemaStatus()
    }

    /**
     * Creates or migrates the plugin schema to the latest version and reports its state afterwards.
     *
     * @return the schema status as {@link #getSchemaStatus} reports it.
     * @throws ConflictException with SCHEMA_PRIVILEGES_MISSING when Studio's database user lacks the privileges on the
     *         schema, or with SCHEMA_MIGRATION_LOCKED when another call keeps holding the migration lock.
     */
    Map installSchema() {
        try {
            db.migrate()
        } catch (ApiException e) {
            throw e
        } catch (Exception e) {
            if (isAccessDenied(e)) {
                throw new ConflictException(
                    ApiErrorCode.SCHEMA_PRIVILEGES_MISSING, [:],
                    "Studio's database user has no privileges on schema ${db.schemaName}".toString()
                )
            }
            throw e
        }
        return getSchemaStatus()
    }

    /**
     * Tells whether a failure or one of its causes is MariaDB's error 1044 or another access denial.
     *
     * @param failure the exception the migration failed with.
     * @return true when a message in the cause chain names error 1044 or contains "access denied".
     */
    private static boolean isAccessDenied(Throwable failure) {
        def seen = [] as Set
        for (def current = failure; current != null && seen.add(current); current = current.cause) {
            def message = current.message ?: ''
            if (message.toLowerCase().contains('access denied') || message.contains('1044')) {
                return true
            }
        }
        return false
    }

    /**
     * Lists the workflow definitions of a site with the number of packages each one holds.
     *
     * @param siteId the site whose workflows are listed.
     * @return the summaries as {@link WorkflowDefinitionService#listDefinitionSummaries} builds them, empty without workflow.
     */
    List<Map> listWorkflows(String siteId) {
        return definitionService.listDefinitionSummaries(siteId) { workflowId ->
            packageDao.countByWorkflow(siteId, workflowId)
        }
    }

    Map getWorkflow(String siteId, String workflowId) {
        return definitionService.getWorkflowDetail(siteId, workflowId)
    }

    /**
     * Creates a workflow definition and returns it as the editor reads it.
     *
     * @param siteId the site the workflow is created in.
     * @param name the workflow name, null or blank for the default name of {@link WorkflowDefinitionService#createWorkflow}.
     * @param withDefaultSteps true for the default steps, false for none.
     * @return the workflow detail of the new workflow.
     */
    Map createWorkflow(String siteId, String name, boolean withDefaultSteps) {
        def definition = definitionService.createWorkflow(siteId, name, withDefaultSteps)
        return definitionService.getWorkflowDetail(siteId, definition.id as String)
    }

    /**
     * Saves a workflow definition from the editor and moves the packages of removed steps to the first kept step.
     *
     * @param siteId the site of the workflow.
     * @param workflowId the workflow to save.
     * @param workflowFields `name`, `isDefault` and the flow layout, missing values keep the existing ones.
     * @param stepsInput the steps in board order, must be a non-empty list.
     * @param currentUser the user who saves the workflow, recorded on moved packages, required.
     * @param createListeners the create listeners, null keeps the existing ones.
     * @param editListeners the edit listeners, null keeps the existing ones.
     * @return the saved workflow as the editor reads it.
     * @throws IllegalArgumentException when currentUser is null.
     * @throws NotFoundException with WORKFLOW_NOT_FOUND when the site has no such workflow.
     * @throws InvalidInputException with INVALID_PARAMETER for `steps` when they are missing, empty or invalid.
     */
    Map saveWorkflowDefinition(String siteId, String workflowId, Map workflowFields, def stepsInput,
                               CurrentUser currentUser, List createListeners = null, List editListeners = null) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
        definitionService.loadDefinition(siteId, workflowId)
        if (!(stepsInput instanceof List) || stepsInput.isEmpty()) {
            throw WorkflowDefinitionService.invalidSteps('At least one workflow step is required')
        }
        definitionService.saveWorkflowDefinition(
            siteId, workflowId, workflowFields, stepsInput, currentUser,
            { removedId, firstKeptStepId, CurrentUser movingUser ->
                if (packageDao.countByStep(siteId, removedId) > 0) {
                    packageDao.reassignPackagesStep(siteId, removedId, firstKeptStepId, movingUser.id)
                    packageDao.renumberStep(siteId, firstKeptStepId)
                }
            },
            createListeners,
            editListeners
        )
        return getWorkflow(siteId, workflowId)
    }

    /**
     * Deletes the definition of a workflow that holds no packages.
     *
     * @param siteId the site the workflow belongs to.
     * @param workflowId the workflow to delete.
     * @throws NotFoundException with WORKFLOW_NOT_FOUND when the site has no such workflow.
     * @throws ConflictException with WORKFLOW_HAS_PACKAGES when packages remain, their number in {@code packageCount}.
     */
    void deleteWorkflow(String siteId, String workflowId) {
        definitionService.loadDefinition(siteId, workflowId)
        def packageCount = packageDao.countByWorkflow(siteId, workflowId)
        if (packageCount > 0) {
            throw new ConflictException(
                ApiErrorCode.WORKFLOW_HAS_PACKAGES,
                [packageCount: packageCount],
                "Workflow ${workflowId} still holds ${packageCount} packages"
            )
        }
        definitionService.deleteWorkflow(siteId, workflowId)
    }

    /**
     * Names the publishing targets of a site that a step action can publish to.
     *
     * @param siteId the site whose targets are read.
     * @return live, staging (may be null), stagingEnabled and {@code targets} with live first and staging when there is one.
     */
    Map getPublishingTargets(String siteId) {
        def environments = publishingEnvironmentSupport.resolvePublishingEnvironments(siteId)
        def targets = [environments.live]
        if (environments.staging) {
            targets << environments.staging
        }
        return [
            stagingEnabled: environments.stagingEnabled as boolean,
            targets       : targets,
            live          : environments.live,
            staging       : environments.staging
        ]
    }
}
