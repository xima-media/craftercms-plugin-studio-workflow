import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'workflow-package/update-description') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def workflowPackageId = RequestInput.requireString(body, 'workflowPackageId')
    RequestInput.requireField(body, 'description')
    def description = RequestInput.optionalString(body, 'description', '')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.packageService.updatePackageDescription(siteId, workflowPackageId, description, currentUser)
}
