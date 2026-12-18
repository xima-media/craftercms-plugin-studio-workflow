import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'workflow/board') {
    def siteId = RequestInput.requireSiteId(params)
    // Without workflowId or boardId the board shows the site's default workflow.
    def workflowId = RequestInput.optionalString(params, 'workflowId') ?: RequestInput.optionalString(params, 'boardId')
    def ctx = WorkflowContext.create(applicationContext)
    def currentUser = ctx.studioUserSupport.getCurrentUser()
    return ctx.boardService.getBoard(siteId, workflowId, currentUser.id, currentUser.username)
}
