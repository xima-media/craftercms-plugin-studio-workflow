import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext

def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
return ctx.adminService.getSchemaStatus()
