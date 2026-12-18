import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()
def id = params.id ?: params.itemId
if (!id?.trim()) {
    throw new IllegalArgumentException('id is required')
}

return ctx.recycleBinService.checkRestore(siteId, id.trim(), currentUser.username)
