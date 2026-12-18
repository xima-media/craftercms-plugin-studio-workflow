import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def workflowPackageId = params.workflowPackageId ?: params.cardId
def title = params.title
if (!workflowPackageId) {
    throw new IllegalArgumentException('workflowPackageId is required')
}
if (title == null) {
    throw new IllegalArgumentException('title is required')
}

return ctx.packageService.updatePackageTitle(
    siteId, workflowPackageId as String, title as String, currentUser.id, currentUser.username
)
