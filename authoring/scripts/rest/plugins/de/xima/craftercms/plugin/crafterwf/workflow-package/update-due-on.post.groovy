import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'workflow-package/update-due-on') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def workflowPackageId = RequestInput.requireString(body, 'workflowPackageId')
    RequestInput.requireField(body, 'dueOn')
    def dueOn = RequestInput.optionalDateTime(body, 'dueOn')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.packageService.updatePackageDueOn(siteId, workflowPackageId, dueOn, currentUser)
}
