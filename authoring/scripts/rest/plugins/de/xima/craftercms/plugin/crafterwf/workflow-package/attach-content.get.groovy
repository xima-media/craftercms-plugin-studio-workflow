import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def workflowPackageId = params.workflowPackageId ?: params.cardId
def contentPath = params.contentPath ?: params.contentId
def displayName = params.displayName ?: params.name
def server = params.server ?: ''

if (!workflowPackageId || !contentPath) {
    throw new IllegalArgumentException('workflowPackageId and contentPath are required')
}

return ctx.packageService.attachContent(
    siteId, workflowPackageId, contentPath, displayName ?: contentPath, server, currentUser.id, currentUser.username
)
