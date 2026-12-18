import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def workflowPackageId = params.workflowPackageId ?: params.cardId
def attachmentId = params.attachmentId

if (!workflowPackageId || !attachmentId) {
    throw new IllegalArgumentException('workflowPackageId and attachmentId are required')
}

ctx.packageService.removeAttachment(siteId, workflowPackageId, attachmentId, currentUser.id, currentUser.username)
return [removed: true, attachmentId: attachmentId]
