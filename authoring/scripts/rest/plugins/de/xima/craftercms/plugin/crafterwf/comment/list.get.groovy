import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'comment/list') {
    def siteId = RequestInput.requireSiteId(params)
    def targetType = RequestInput.requireString(params, 'targetType')
    def targetId = RequestInput.requireString(params, 'targetId')
    def includeResolved = RequestInput.parseBoolean(params.includeResolved, true)
    def includeArchived = RequestInput.parseBoolean(params.includeArchived, false)
    def ctx = WorkflowContext.create(applicationContext)
    return [
        comments: ctx.commentService.listComments(siteId, targetType, targetId, includeResolved, includeArchived)
    ]
}
