import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def notificationId = params.notificationId
def resolved = params.resolved == 'true'

if (!notificationId) {
    throw new IllegalArgumentException('notificationId is required')
}

return ctx.notificationService.resolveNotification(siteId, currentUser.id, notificationId, resolved)
