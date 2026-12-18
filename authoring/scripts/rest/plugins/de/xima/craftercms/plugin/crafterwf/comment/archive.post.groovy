import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'comment/archive') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def commentId = RequestInput.requireString(body, 'commentId')
    def archived = RequestInput.requireBoolean(body, 'archived')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.commentService.archiveComment(siteId, commentId, archived, currentUser)
}
