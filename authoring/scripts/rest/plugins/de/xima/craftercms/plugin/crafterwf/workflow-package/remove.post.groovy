import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

return RestEndpoint.handle(response, params, 'workflow-package/remove') {
    def siteId = WorkflowContext.requireSiteId(params)
    def body = WorkflowContext.requireJsonBody(request)
    def workflowPackageId = RestParams.requireString(body, 'workflowPackageId')
    def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
    def userId = WorkflowContext.resolveUserId(applicationContext, request)
    def username = WorkflowContext.resolveUsername(applicationContext, request)
    ctx.packageService.removePackage(siteId, workflowPackageId, userId, username)
    return [removed: true, workflowPackageId: workflowPackageId]
}
