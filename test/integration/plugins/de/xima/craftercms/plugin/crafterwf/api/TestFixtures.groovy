package plugins.de.xima.craftercms.plugin.crafterwf.api

import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.concurrent.atomic.AtomicInteger

/**
 * Creates the workflows, packages, comments and notifications a spec works on and removes them again, so that the
 * integration specs never depend on or change data the site already has.
 */
class TestFixtures {

    /** Content every site has. The specs only reference it, they never change it. */
    static final String CONTENT_PATH = '/site/website/index.xml'

    /** Shared by all specs of one Gradle run, so leftovers of an aborted run can be told apart. */
    static final String RUN_ID = LocalDateTime.now().format(DateTimeFormatter.ofPattern('yyyyMMddHHmmss'))

    // Counts across all specs of the run, because step ids must be unique within the whole site.
    private static final AtomicInteger COUNTER = new AtomicInteger()

    // Workflow and step ids are derived from it and must fit the CHAR(36) id columns of the schema.
    final String prefix = "cwf-it-${RUN_ID}"

    private final StudioApi api
    private final List<String> workflowIds = []
    private final List<String> packageIds = []
    private final List<String> commentIds = []
    private final List<String> notificationIds = []

    TestFixtures(StudioApi api) {
        this.api = api
    }

    /**
     * Builds an identifier that is unique within the site, because the plugin looks steps up by id across all
     * workflows of a site.
     *
     * @param label a readable part, lower case without spaces.
     * @return the prefixed identifier.
     */
    String uniqueId(String label) {
        return "${prefix}-${label}-${COUNTER.incrementAndGet()}"
    }

    /**
     * Creates a workflow with the given steps, each allowing packages unless the step says otherwise, and removes it in
     * {@link #cleanup}.
     *
     * @param steps the steps in board order, each a `key`, optional `transitions` as target keys and step fields.
     * @return the workflow id under `id` and the generated step id per key under `stepIds`.
     */
    Map createWorkflow(List<Map> steps) {
        def created = require(api.get('admin/workflow/create', [name: uniqueId('workflow'), withDefaultSteps: 'false']),
            'create workflow')
        def workflowId = created.result.workflow.id as String
        workflowIds << workflowId

        def stepIds = steps.collectEntries { step -> [(step.key): uniqueId(step.key as String)] }
        def stepsInput = steps.collect { step ->
            def fields = step.findAll { !(it.key in ['key', 'transitions']) }
            def transitions = step.transitions ? [transitionStepIds: step.transitions.collect { stepIds[it] }] : [:]
            [allowAddPackage: true] + fields + transitions + [id: stepIds[step.key], name: step.name ?: step.key]
        }
        require(api.postJson('admin/workflow/save', [workflowId: workflowId, steps: stepsInput]),
            'save workflow')
        return [id: workflowId, stepIds: stepIds]
    }

    /**
     * Creates a package on a step and removes it in {@link #cleanup}.
     *
     * @param stepId the step, which must allow adding packages.
     * @param label a readable part of the title.
     * @return the package id.
     */
    String createPackage(String stepId, String label = 'package') {
        def created = require(api.postJson('workflow-package/create', [
            workflowStepId: stepId,
            title         : "${prefix} ${label}",
            description   : 'created by integration tests'
        ]), 'create package')
        def packageId = created.result.id as String
        packageIds << packageId
        return packageId
    }

    /**
     * Creates a comment and archives it in {@link #cleanup}, so that comments on shared content do not stay visible.
     *
     * @param targetType `workflow_package` or `content`.
     * @param targetId the package id or content path.
     * @return the comment id.
     */
    String createComment(String targetType, String targetId) {
        def created = require(api.get('comment/create', [
            targetType: targetType,
            targetId  : targetId,
            body      : "${prefix} comment"
        ]), 'create comment')
        def commentId = created.result.id as String
        commentIds << commentId
        return commentId
    }

    /**
     * Creates a notification for the user of the API token and archives it in {@link #cleanup}.
     *
     * @return the notification id.
     */
    String createNotification() {
        def created = require(api.get('notification/create', [
            title  : "${prefix} notification",
            message: 'created by integration tests'
        ]), 'create notification')
        def notificationId = created.result.id as String
        notificationIds << notificationId
        return notificationId
    }

    /**
     * Archives the comments and notifications, removes the packages and deletes the workflows, continuing past failures
     * so one broken step does not leave the rest behind.
     *
     * @throws AssertionError listing every step that failed.
     */
    void cleanup() {
        def failures = []
        commentIds.each { id ->
            collectFailure(failures, api.get('comment/archive', [commentId: id, archived: 'true']), "archive comment ${id}")
        }
        notificationIds.each { id ->
            collectFailure(failures, api.get('notification/archive', [notificationId: id, archived: 'true']),
                "archive notification ${id}")
        }
        packageIds.each { id ->
            def response = api.postJson('workflow-package/remove', [workflowPackageId: id])
            // A feature that removes a package, or moves it onto a remove step, leaves nothing to clean up.
            if (response.status != 404) {
                collectFailure(failures, response, "remove package ${id}")
            }
        }
        workflowIds.each { id ->
            collectFailure(failures, api.postJson('admin/workflow/delete', [workflowId: id]), "delete workflow ${id}")
        }
        [commentIds, notificationIds, packageIds, workflowIds]*.clear()
        if (failures) {
            throw new AssertionError("Cleanup failed:\n${failures.join('\n')}")
        }
    }

    /**
     * Returns a response that a setup step needs to succeed, failing with the response otherwise.
     *
     * @param response the response of the setup call.
     * @param action what the call does, for the message.
     * @return the response.
     * @throws IllegalStateException when the call failed.
     */
    static ApiResponse require(ApiResponse response, String action) {
        if (!response.success) {
            throw new IllegalStateException("Fixture step '${action}' failed, ${response}")
        }
        return response
    }

    /**
     * Notes a failed cleanup step, so cleanup can go on and report all of them at the end.
     *
     * @param failures the list the message is added to.
     * @param response the response of the cleanup call.
     * @param action what the call does, for the message.
     */
    private static void collectFailure(List failures, ApiResponse response, String action) {
        if (!response.success) {
            failures << "${action}: ${response}"
        }
    }
}
