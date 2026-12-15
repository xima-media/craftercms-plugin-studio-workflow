import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

return RestEndpoint.handle(response, params, 'workflow-package/move') {
    def siteId = WorkflowContext.requireSiteId(params)
    def body = WorkflowContext.requireJsonBody(request)
    def workflowPackageId = RestParams.requireString(body, 'workflowPackageId')
    def workflowStepId = RestParams.requireString(body, 'workflowStepId')
    def index = RestParams.parseInt(body.index, 'index', 0)
    def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
    def userId = WorkflowContext.resolveUserId(applicationContext, request)
    def username = WorkflowContext.resolveUsername(applicationContext, request)
    return ctx.packageService.movePackage(siteId, workflowPackageId, workflowStepId, index, userId, username)
}
