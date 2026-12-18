import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()
def id = params.id?.trim()
if (!id) {
    throw new IllegalArgumentException('id is required')
}

return ctx.recycleBinService.purgeItem(siteId, id, currentUser.id, currentUser.username)
