import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'notification/list') {
    def siteId = RequestInput.requireSiteId(params)
    def unreadOnly = RequestInput.parseBoolean(params.unreadOnly, false)
    def includeResolved = RequestInput.parseBoolean(params.includeResolved, true)
    def includeArchived = RequestInput.parseBoolean(params.includeArchived, false)
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return [
        notifications: ctx.notificationService.listNotifications(
            siteId, currentUser, unreadOnly, includeResolved, includeArchived
        )
    ]
}
