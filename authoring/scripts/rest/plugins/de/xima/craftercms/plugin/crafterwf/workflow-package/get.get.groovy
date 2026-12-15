import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

return RestEndpoint.handle(response, params, 'workflow-package/get') {
    def siteId = WorkflowContext.requireSiteId(params)
    def workflowPackageId = RestParams.requireString(params, 'workflowPackageId')
    def server = RestParams.optionalString(params, 'server', '')
    def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
    return ctx.packageService.getPackage(siteId, workflowPackageId, server)
}
