import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

return RestEndpoint.handle(response, params, 'workflow/board') {
    def siteId = WorkflowContext.requireSiteId(params)
    // Without workflowId or boardId the board shows the site's default workflow.
    def workflowId = RestParams.optionalString(params, 'workflowId') ?: RestParams.optionalString(params, 'boardId')
    def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
    def userId = WorkflowContext.resolveUserId(applicationContext, request)
    def username = WorkflowContext.resolveUsername(applicationContext, request)
    return ctx.boardService.getBoard(siteId, workflowId, userId, username)
}
