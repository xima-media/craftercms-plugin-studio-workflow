import plugins.org.rd.plugin.crafterwf.WorkflowContext

def body = WorkflowContext.parseJsonBody(request)
if (body.__invalidJson) {
    throw new IllegalArgumentException("Invalid JSON body: ${body.detail}")
}

def siteId = WorkflowContext.requireSiteId(body.siteId ? [siteId: body.siteId] : params)
def contentPaths = body.contentPaths
if (!(contentPaths instanceof List)) {
    throw new IllegalArgumentException('contentPaths array is required')
}

def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
def userId = WorkflowContext.resolveUserId(applicationContext, request)
def username = WorkflowContext.resolveUsername(applicationContext, request)

return ctx.packageBuilderService.createPackages(
    siteId,
    body.title?.toString(),
    body.description?.toString(),
    contentPaths,
    body.localDate?.toString(),
    userId,
    username
)
