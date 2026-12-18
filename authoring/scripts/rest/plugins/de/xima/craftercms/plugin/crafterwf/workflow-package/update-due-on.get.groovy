import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def workflowPackageId = RequestInput.requireOneOf(params, ['workflowPackageId', 'cardId'], 'workflowPackageId is required')

def dueOn = null
if (params.containsKey('dueOn')) {
    dueOn = RequestInput.optionalDateTime(params, 'dueOn')
}

return ctx.packageService.updatePackageDueOn(
    siteId, workflowPackageId, dueOn, currentUser.id, currentUser.username
)
