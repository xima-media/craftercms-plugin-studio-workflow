import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext

def ctx = WorkflowContext.create(applicationContext)
return ctx.adminService.getSchemaStatus()
