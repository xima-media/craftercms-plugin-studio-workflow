import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
return [workflows: ctx.adminService.listWorkflows(siteId)]
