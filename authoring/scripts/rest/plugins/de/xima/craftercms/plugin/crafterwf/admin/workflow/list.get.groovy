import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'admin/workflow/list') {
    def siteId = RequestInput.requireSiteId(params)
    def ctx = WorkflowContext.create(applicationContext)
    return [workflows: ctx.adminService.listWorkflows(siteId)]
}
