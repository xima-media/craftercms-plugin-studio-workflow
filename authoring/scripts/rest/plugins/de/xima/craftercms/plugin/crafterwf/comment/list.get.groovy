import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.service.CommentService

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)

def target = CommentService.resolveTargetParams(params)
if (!target.targetType || !target.targetId) {
    throw new IllegalArgumentException('targetType and targetId are required')
}

def includeResolved = params.includeResolved != 'false'
def includeArchived = params.includeArchived == 'true'

return [
    comments: ctx.commentService.listComments(
        siteId, target.targetType, target.targetId, includeResolved, includeArchived
    )
]
