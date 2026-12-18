import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def unreadOnly = params.unreadOnly == 'true'
def includeResolved = params.includeResolved != 'false'
def includeArchived = params.includeArchived == 'true'
def markDisplayedAsRead = params.markDisplayedAsRead != 'false'

return [
    notifications: ctx.notificationService.listNotifications(
        siteId, currentUser.id, unreadOnly, includeResolved, includeArchived, markDisplayedAsRead
    )
]
