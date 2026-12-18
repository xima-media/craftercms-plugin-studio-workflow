import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def name = params.name ?: 'New Workflow'
def withDefaultSteps = params.withDefaultSteps != 'false'

return ctx.adminService.createWorkflow(siteId, name, withDefaultSteps, currentUser.id)
