import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint

return RestEndpoint.handle(response, params, 'workflow-package/packages-by-content') {
    def siteId = RequestInput.requireSiteId(params)
    def contentPath = RequestInput.requireString(params, 'contentPath')
    def includeResolved = RequestInput.parseBoolean(params.includeResolved, true)
    def includeArchived = RequestInput.parseBoolean(params.includeArchived, false)
    def ctx = WorkflowContext.create(applicationContext)
    return [
        contentPath    : contentPath,
        contentComments: ctx.commentService.listComments(
            siteId, CommentTargetType.CONTENT, contentPath, includeResolved, includeArchived
        ),
        packages       : ctx.packageService.findPackagesWithCommentsByContentPath(
            siteId, contentPath, includeResolved, includeArchived
        )
    ]
}
