import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def commentId = RequestInput.requireString(params, 'commentId')
def resolved = RequestInput.parseBoolean(params.resolved)

return ctx.commentService.resolveComment(siteId, commentId, resolved, currentUser.id)
