import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'admin/publishing/targets') {
    def siteId = RequestInput.requireSiteId(params)
    def ctx = WorkflowContext.create(applicationContext)
    return ctx.adminService.getPublishingTargets(siteId)
}
