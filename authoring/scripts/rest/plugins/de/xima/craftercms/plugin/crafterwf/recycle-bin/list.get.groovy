import plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContext
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput

def siteId = RequestInput.requireSiteId(params)
def ctx = WorkflowContext.create(applicationContext)
def currentUser = ctx.studioUserSupport.getCurrentUser()
def state = params.state ?: 'binned'
def page = params.page ? params.page as int : 1
def pageSize = params.pageSize ? params.pageSize as int : 10
def sortBy = params.sortBy ?: 'binnedOn'
def sortOrder = params.sortOrder ?: 'desc'
def q = params.q ?: params.keyword

return ctx.recycleBinService.listItems(siteId, currentUser.username, state, page, pageSize, sortBy, sortOrder, q)
