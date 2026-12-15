import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
def userId = WorkflowContext.resolveUserId(applicationContext)

def name = params.name ?: 'New Workflow'
def withDefaultSteps = params.withDefaultSteps != 'false'

return ctx.adminService.createWorkflow(siteId, name, withDefaultSteps, userId)
