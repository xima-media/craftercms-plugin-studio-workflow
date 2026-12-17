import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

return RestEndpoint.handle(response, params, 'admin/workflow/save') {
    def siteId = WorkflowContext.requireSiteId(params)
    def body = WorkflowContext.requireJsonBody(request)
    def workflowId = RestParams.requireString(body, 'workflowId')
    def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
    def userId = WorkflowContext.resolveUserId(applicationContext, request)

    def workflowFields = body.workflow ?: [name: body.name]
    // The listeners may come at the root or inside workflow, the root wins.
    def createListeners = body.createListeners
    if (!(createListeners instanceof List) && body.workflow instanceof Map) {
        createListeners = body.workflow.createListeners
    }
    def editListeners = body.editListeners
    if (!(editListeners instanceof List) && body.workflow instanceof Map) {
        editListeners = body.workflow.editListeners
    }

    return ctx.adminService.saveWorkflowDefinition(
        siteId, workflowId, workflowFields, body.steps, userId, createListeners, editListeners
    )
}
