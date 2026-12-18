import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'recycle-bin/list') {
    def siteId = RequestInput.requireSiteId(params)
    def state = RequestInput.optionalString(params, 'state', 'binned')
    def page = RequestInput.parseInt(params.page, 'page', 1)
    def pageSize = RequestInput.parseInt(params.pageSize, 'pageSize', 10)
    def sortBy = RequestInput.optionalString(params, 'sortBy', 'binnedOn')
    def sortOrder = RequestInput.optionalString(params, 'sortOrder', 'desc')
    def q = RequestInput.optionalString(params, 'q')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.recycleBinService.listItems(siteId, currentUser, state, page, pageSize, sortBy, sortOrder, q)
}
