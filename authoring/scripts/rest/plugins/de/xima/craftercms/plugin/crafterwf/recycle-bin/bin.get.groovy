import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext

def siteId = WorkflowContext.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()

def pathsParam = params.paths ?: params.path
if (!pathsParam?.trim()) {
    throw new IllegalArgumentException('paths parameter is required')
}
def paths = pathsParam.split(',').collect { it?.trim() }.findAll { it }

return ctx.recycleBinService.binPaths(siteId, paths, currentUser.id, currentUser.username)
