import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def body = RequestInput.requireJsonBody(request)

def siteId = RequestInput.requireSiteId(body.siteId ? [siteId: body.siteId] : params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def deliveryMode = body.deliveryMode ?: params.deliveryMode
def summaryTime = body.summaryTime != null ? body.summaryTime : params.summaryTime
def emailEnabledRaw = body.containsKey('emailEnabled') ? body.emailEnabled : params.emailEnabled
if (emailEnabledRaw == null) {
    throw new IllegalArgumentException('emailEnabled is required')
}
def emailEnabled = RequestInput.parseBoolean(emailEnabledRaw)

return ctx.notificationService.savePreferences(siteId, currentUser.id, deliveryMode, summaryTime, emailEnabled)
