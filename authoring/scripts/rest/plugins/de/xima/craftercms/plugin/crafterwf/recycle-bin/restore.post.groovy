import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'recycle-bin/restore') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def id = RequestInput.requireString(body, 'id')
    def confirmCollision = RequestInput.optionalBoolean(body, 'confirmCollision', false)
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.recycleBinService.restoreItem(siteId, id, currentUser, confirmCollision)
}
