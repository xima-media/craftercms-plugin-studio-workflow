import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)

def page = RestParams.parseInt(params.page, 'page', 1)
def pageSize = RestParams.parseInt(params.pageSize, 'pageSize', 50)

def filters = [
    page      : page,
    pageSize  : pageSize,
    username  : params.username,
    operation : params.operation,
    targetType: params.targetType,
    targetId  : params.targetId,
    q         : params.q ?: params.query,
    sortBy    : params.sortBy,
    sortOrder : params.sortOrder
]

filters.fromDate = RestParams.optionalDateTime(params, 'from')
filters.toDate = RestParams.optionalDateTime(params, 'to')

return ctx.auditLogService.search(siteId, filters)
