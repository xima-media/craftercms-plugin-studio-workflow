import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'admin/schema/status') {
    RequestInput.requireSiteId(params)
    def ctx = WorkflowContext.createForSchemaSetup(applicationContext)
    return ctx.adminService.getSchemaStatus()
}
