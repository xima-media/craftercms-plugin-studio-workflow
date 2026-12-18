import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def deliveryMode = params.deliveryMode
def summaryTime = params.summaryTime
def emailEnabledRaw = params.emailEnabled
if (emailEnabledRaw == null) {
    throw new IllegalArgumentException('emailEnabled is required')
}
def emailEnabled = RequestInput.parseBoolean(emailEnabledRaw)

return ctx.notificationService.savePreferences(siteId, currentUser.id, deliveryMode, summaryTime, emailEnabled)
