import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

return RestEndpoint.handle(response, params, 'workflow-package/create') {
    def siteId = WorkflowContext.requireSiteId(params)
    def body = WorkflowContext.requireJsonBody(request)
    def workflowStepId = RestParams.requireString(body, 'workflowStepId')
    def title = RestParams.optionalString(body, 'title', 'New Package')
    def description = RestParams.optionalString(body, 'description', '')
    def coverColor = RestParams.optionalString(body, 'coverColor', 'blue')
    def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
    def userId = WorkflowContext.resolveUserId(applicationContext, request)
    def username = WorkflowContext.resolveUsername(applicationContext, request)
    return ctx.packageService.createPackage(siteId, workflowStepId, title, description, coverColor, userId, username)
}
