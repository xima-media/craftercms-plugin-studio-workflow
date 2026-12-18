import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'audit/list') {
    def siteId = RequestInput.requireSiteId(params)
    def filters = [
        page      : RequestInput.parseInt(params.page, 'page', 1),
        pageSize  : RequestInput.parseInt(params.pageSize, 'pageSize', 50),
        sortBy    : RequestInput.optionalString(params, 'sortBy', 'createdOn'),
        sortOrder : RequestInput.optionalString(params, 'sortOrder', 'desc'),
        username  : RequestInput.optionalString(params, 'username'),
        operation : RequestInput.optionalString(params, 'operation'),
        targetType: RequestInput.optionalString(params, 'targetType'),
        targetId  : RequestInput.optionalString(params, 'targetId'),
        q         : RequestInput.optionalString(params, 'q'),
        fromDate  : RequestInput.optionalDateTime(params, 'from'),
        toDate    : RequestInput.optionalDateTime(params, 'to')
    ]
    def ctx = WorkflowContext.create(applicationContext)
    return ctx.auditLogService.search(siteId, filters)
}
