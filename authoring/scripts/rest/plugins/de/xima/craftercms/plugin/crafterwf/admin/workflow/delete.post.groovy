import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'admin/workflow/delete') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def workflowId = RequestInput.requireString(body, 'workflowId')
    def ctx = WorkflowContext.create(applicationContext)
    ctx.adminService.deleteWorkflow(siteId, workflowId)
    return [deleted: true, workflowId: workflowId]
}
