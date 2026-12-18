import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'admin/workflow/get') {
    def siteId = RequestInput.requireSiteId(params)
    def workflowId = RequestInput.requireString(params, 'workflowId')
    def ctx = WorkflowContext.create(applicationContext)
    return ctx.adminService.getWorkflow(siteId, workflowId)
}
