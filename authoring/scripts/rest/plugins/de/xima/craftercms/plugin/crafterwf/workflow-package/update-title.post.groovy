import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'workflow-package/update-title') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def workflowPackageId = RequestInput.requireString(body, 'workflowPackageId')
    def title = RequestInput.requireString(body, 'title')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.packageService.updatePackageTitle(siteId, workflowPackageId, title, currentUser)
}
