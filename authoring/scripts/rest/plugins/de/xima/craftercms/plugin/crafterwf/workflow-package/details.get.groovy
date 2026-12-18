import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)

def workflowPackageId = params.workflowPackageId ?: params.cardId
if (!workflowPackageId) {
    throw new IllegalArgumentException('workflowPackageId is required')
}

def server = params.server ?: ''
return ctx.packageService.getAttachmentsForUi(siteId, workflowPackageId, server)
