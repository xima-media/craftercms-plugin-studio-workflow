import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)

def pathsParam = params.contentPaths ?: params.contentPath ?: params.paths
def paths = []
if (pathsParam instanceof Collection) {
    paths = pathsParam.collect { it?.toString()?.trim() }.findAll { it }
} else if (pathsParam) {
    paths = pathsParam.toString().split(',').collect { it.trim() }.findAll { it }
}
if (!paths) {
    throw new IllegalArgumentException('contentPaths is required')
}

def action = params.action ?: 'publish'
return ctx.bypassService.check(siteId, paths, action)
