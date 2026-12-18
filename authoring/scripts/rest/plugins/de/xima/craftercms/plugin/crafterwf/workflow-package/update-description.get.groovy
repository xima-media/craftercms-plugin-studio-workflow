import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def workflowPackageId = params.workflowPackageId ?: params.cardId
def description = params.description
if (description == null) {
    description = ''
}
if (!workflowPackageId) {
    throw new IllegalArgumentException('workflowPackageId is required')
}

return ctx.packageService.updatePackageDescription(
    siteId, workflowPackageId as String, description as String, currentUser.id, currentUser.username
)
