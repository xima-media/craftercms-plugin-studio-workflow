import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)

def page = RequestInput.parseInt(params.page, 'page', 1)
def pageSize = RequestInput.parseInt(params.pageSize, 'pageSize', 50)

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

filters.fromDate = RequestInput.optionalDateTime(params, 'from')
filters.toDate = RequestInput.optionalDateTime(params, 'to')

return ctx.auditLogService.search(siteId, filters)
