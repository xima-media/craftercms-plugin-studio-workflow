import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'workflow-bypass/check') {
    def siteId = RequestInput.requireSiteId(params)
    def contentPaths = RequestInput.optionalStringList(params, 'contentPaths')
    if (!contentPaths) {
        throw new InvalidInputException(ApiErrorCode.MISSING_PARAMETER, [name: 'contentPaths'], 'contentPaths is required')
    }
    def action = RequestInput.optionalString(params, 'action', 'publish')
    def ctx = WorkflowContext.create(applicationContext)
    return ctx.bypassService.check(siteId, contentPaths, action)
}
