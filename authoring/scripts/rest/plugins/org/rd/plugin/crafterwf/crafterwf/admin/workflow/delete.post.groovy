import plugins.org.rd.plugin.crafterwf.WorkflowContext
import plugins.org.rd.plugin.crafterwf.rest.RestEndpoint
import plugins.org.rd.plugin.crafterwf.util.RestParams

return RestEndpoint.handle(response, params, 'admin/workflow/delete') {
    def siteId = WorkflowContext.requireSiteId(params)
    def body = WorkflowContext.requireJsonBody(request)
    def workflowId = RestParams.requireString(body, 'workflowId')
    def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
    ctx.adminService.deleteWorkflow(siteId, workflowId)
    return [deleted: true, workflowId: workflowId]
}
