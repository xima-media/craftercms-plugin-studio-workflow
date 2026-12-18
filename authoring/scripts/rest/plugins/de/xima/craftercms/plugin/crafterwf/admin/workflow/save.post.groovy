import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'admin/workflow/save') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def workflowId = RequestInput.requireString(body, 'workflowId')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()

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
        siteId, workflowId, workflowFields, body.steps, currentUser.id, createListeners, editListeners
    )
}
