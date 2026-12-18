import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def notificationId = params.notificationId
def markAll = params.markAll == 'true'
def read = RequestInput.parseBoolean(params.read, true)

if (markAll) {
    return ctx.notificationService.markAllRead(siteId, currentUser.id)
}

if (!notificationId) {
    throw new IllegalArgumentException('notificationId is required unless markAll=true')
}

return ctx.notificationService.markRead(siteId, currentUser.id, notificationId, read)
