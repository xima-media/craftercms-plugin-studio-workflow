import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'workflow-package/attach-content') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def workflowPackageId = RequestInput.requireString(body, 'workflowPackageId')
    def contentPath = RequestInput.requireString(body, 'contentPath')
    def displayName = RequestInput.optionalString(body, 'displayName')
    def server = RequestInput.optionalString(body, 'server', '')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.packageService.attachContent(siteId, workflowPackageId, contentPath, displayName, server, currentUser)
}
