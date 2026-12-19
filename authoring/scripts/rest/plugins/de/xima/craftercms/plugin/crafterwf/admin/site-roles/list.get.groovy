import plugins.de.xima.craftercms.plugin.crafterwf.StudioBeans
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput
import plugins.de.xima.craftercms.plugin.crafterwf.rest.RestEndpoint
import plugins.de.xima.craftercms.plugin.crafterwf.util.SiteRoleSupport

return RestEndpoint.handle(response, params, 'admin/site-roles/list') {
    def siteId = RequestInput.requireSiteId(params)
    def studioBeans = new StudioBeans(applicationContext)
    return [roles: new SiteRoleSupport(studioBeans.userService, studioBeans.configurationService).getSiteRoleNames(siteId)]
}
