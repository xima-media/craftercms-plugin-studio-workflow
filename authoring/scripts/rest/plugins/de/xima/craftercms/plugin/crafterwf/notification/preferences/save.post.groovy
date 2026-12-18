import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'notification/preferences/save') {
    def siteId = RequestInput.requireSiteId(params)
    def body = RequestInput.requireJsonBody(request)
    def deliveryMode = RequestInput.optionalString(body, 'deliveryMode')
    def summaryTime = RequestInput.optionalString(body, 'summaryTime')
    def emailEnabled = RequestInput.requireBoolean(body, 'emailEnabled')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.notificationService.savePreferences(siteId, currentUser, deliveryMode, summaryTime, emailEnabled)
}
