import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'comment/create') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def targetType = RequestInput.requireString(body, 'targetType')
    def targetId = RequestInput.requireString(body, 'targetId')
    def text = RequestInput.requireString(body, 'body')
    def mentionedUserIds = RequestInput.optionalPositiveLongList(body, 'mentionedUserIds')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.commentService.createComment(siteId, targetType, targetId, text, currentUser, mentionedUserIds)
}
