import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'recycle-bin/check-restore') {
    def siteId = RequestInput.requireSiteId(params)
    def id = RequestInput.requireString(params, 'id')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.recycleBinService.checkRestore(siteId, id, currentUser)
}
