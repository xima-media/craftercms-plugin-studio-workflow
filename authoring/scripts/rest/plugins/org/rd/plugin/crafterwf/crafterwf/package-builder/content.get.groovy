import plugins.org.rd.plugin.crafterwf.WorkflowContext
import plugins.org.rd.plugin.crafterwf.util.RestParams

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
def userId = WorkflowContext.resolveUserId(applicationContext, request)

def page = RestParams.parseInt(params.page, 'page', 1)
def pageSize = RestParams.parseInt(params.pageSize, 'pageSize', 50)
def systemTypes = RestParams.optionalStringList(params, 'itemType')

return ctx.packageBuilderService.listUnpublishedWork(siteId, userId, systemTypes, page, pageSize)
