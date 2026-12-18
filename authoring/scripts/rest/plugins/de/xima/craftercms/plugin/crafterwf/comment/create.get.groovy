import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.service.CommentService

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def target = CommentService.resolveTargetParams(params)
def body = params.body ?: params.comment

if (!target.targetType || !target.targetId) {
    throw new IllegalArgumentException('targetType and targetId are required')
}

def mentionedUserIds = []
if (params.mentionedUserIds) {
    params.mentionedUserIds.toString().split(',').each { part ->
        def trimmed = part?.trim()
        if (trimmed) {
            mentionedUserIds << Long.parseLong(trimmed)
        }
    }
}

return ctx.commentService.createComment(
    siteId, target.targetType, target.targetId, body, currentUser.id, currentUser.username, mentionedUserIds ?: null
)
