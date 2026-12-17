import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

return RestEndpoint.handle(response, params, 'admin/workflow/get') {
    def siteId = WorkflowContext.requireSiteId(params)
    def workflowId = RestParams.requireString(params, 'workflowId')
    def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
    return ctx.adminService.getWorkflow(siteId, workflowId)
}
