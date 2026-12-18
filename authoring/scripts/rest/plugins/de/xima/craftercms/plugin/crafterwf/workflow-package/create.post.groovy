import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'workflow-package/create') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def workflowStepId = RequestInput.requireString(body, 'workflowStepId')
    def title = RequestInput.optionalString(body, 'title', 'New Package')
    def description = RequestInput.optionalString(body, 'description', '')
    def coverColor = RequestInput.optionalString(body, 'coverColor', 'blue')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.packageService.createPackage(
        siteId, workflowStepId, title, description, coverColor, currentUser.id, currentUser.username
    )
}
