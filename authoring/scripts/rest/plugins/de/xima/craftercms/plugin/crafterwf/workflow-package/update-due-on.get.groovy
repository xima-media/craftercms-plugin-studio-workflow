import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
def userId = WorkflowContext.resolveUserId(applicationContext)
def username = WorkflowContext.resolveUsername(applicationContext, request)

def workflowPackageId = RestParams.requireOneOf(params, ['workflowPackageId', 'cardId'], 'workflowPackageId is required')

def dueOn = null
if (params.containsKey('dueOn')) {
    dueOn = RestParams.optionalDateTime(params, 'dueOn')
}

return ctx.packageService.updatePackageDueOn(siteId, workflowPackageId, dueOn, userId, username)
