import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'admin/workflow/create') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def name = RequestInput.optionalString(body, 'name')
    def withDefaultSteps = RequestInput.optionalBoolean(body, 'withDefaultSteps', true)
    def ctx = WorkflowContext.create(applicationContext)
    return ctx.adminService.createWorkflow(siteId, name, withDefaultSteps)
}
