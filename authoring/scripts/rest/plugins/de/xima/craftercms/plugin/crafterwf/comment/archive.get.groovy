import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def commentId = params.commentId
def archived = params.archived == 'true'

if (!commentId) {
    throw new IllegalArgumentException('commentId is required')
}

return ctx.commentService.archiveComment(siteId, commentId, archived, currentUser.id)
