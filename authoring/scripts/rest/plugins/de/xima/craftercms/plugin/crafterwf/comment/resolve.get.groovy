import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def commentId = RestParams.requireString(params, 'commentId')
def resolved = RestParams.parseBoolean(params.resolved)

return ctx.commentService.resolveComment(siteId, commentId, resolved, currentUser.id)
