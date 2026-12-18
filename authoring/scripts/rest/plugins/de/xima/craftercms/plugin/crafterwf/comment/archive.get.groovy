import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def commentId = params.commentId
def archived = params.archived == 'true'

if (!commentId) {
    throw new IllegalArgumentException('commentId is required')
}

return ctx.commentService.archiveComment(siteId, commentId, archived, currentUser.id)
