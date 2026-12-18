import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'workflow-package/details') {
    def siteId = RequestInput.requireSiteId(params)
    def workflowPackageId = RequestInput.requireString(params, 'workflowPackageId')
    def server = RequestInput.optionalString(params, 'server', '')
    def ctx = WorkflowContext.create(applicationContext)
    return ctx.packageService.getAttachmentsForUi(siteId, workflowPackageId, server)
}
