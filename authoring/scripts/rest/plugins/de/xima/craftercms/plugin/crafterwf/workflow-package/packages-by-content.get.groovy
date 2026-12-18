import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)

def contentPath = params.contentPath ?: params.path
if (!contentPath?.trim()) {
    throw new IllegalArgumentException('contentPath is required')
}

def includeResolved = params.includeResolved != 'false'
def includeArchived = params.includeArchived == 'true'
def path = contentPath.trim()

return [
    contentPath     : path,
    contentComments : ctx.commentService.listComments(
        siteId, CommentTargetType.CONTENT, path, includeResolved, includeArchived
    ),
    packages        : ctx.packageService.findPackagesWithCommentsByContentPath(
        siteId, path, includeResolved, includeArchived
    )
]
