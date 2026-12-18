import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)

def name = params.name ?: 'New Workflow'
def withDefaultSteps = params.withDefaultSteps != 'false'

return ctx.adminService.createWorkflow(siteId, name, withDefaultSteps)
