package plugins.de.xima.craftercms.plugin.crafterwf.util

import org.craftercms.studio.api.v2.dal.security.NormalizedGroup
import org.craftercms.studio.api.v2.dal.security.NormalizedRole
import org.craftercms.studio.api.v2.service.config.ConfigurationService
import org.craftercms.studio.api.v2.service.security.UserService
import spock.lang.Specification

class SiteRoleSupportSpec extends Specification {

    def userService = Stub(UserService)
    def configurationService = Stub(ConfigurationService)
    def support = new SiteRoleSupport([userService: userService, configurationService: configurationService])

    def 'roles of the signed-in user are the role names Studio resolves for the site'() {
        given:
        userService.getCurrentUserSiteRoles('site') >> ['reviewer', ' publisher ', '']

        expect:
        support.getCurrentUserRoleNames('site') == ['reviewer', 'publisher']
    }

    def 'a signed-in user without mapped groups has no roles'() {
        given:
        userService.getCurrentUserSiteRoles('site') >> []

        expect:
        support.getCurrentUserRoleNames('site') == []
    }

    def 'roles are never looked up through the call that needs read_users'() {
        given:
        def userServiceMock = Mock(UserService)
        def supportWithMock = new SiteRoleSupport([userService: userServiceMock])

        when:
        supportWithMock.getCurrentUserRoleNames('site')

        then:
        1 * userServiceMock.getCurrentUserSiteRoles('site') >> ['author']
        0 * userServiceMock.getUserSiteRoles(*_)
    }

    def 'site roles are every mapped role once and sorted'() {
        given:
        configurationService.getRoleMappings('site') >> [
            (group('site_reviewer'))  : [role('reviewer')],
            (group('site_publisher')) : [role('publisher'), role('reviewer')],
            (group('site_admin'))     : [role('admin')],
            (group('unmapped'))       : []
        ]

        expect:
        support.getSiteRoleNames('site') == ['admin', 'publisher', 'reviewer']
    }

    def 'a failing Studio call is thrown on instead of yielding no roles'() {
        given:
        userService.getCurrentUserSiteRoles(*_) >> { throw new IllegalStateException('boom') }

        when:
        support.getCurrentUserRoleNames('site')

        then:
        thrown(IllegalStateException)
    }

    def 'a missing bean is an error'() {
        given:
        def withoutBeans = new SiteRoleSupport([:])

        when:
        call(withoutBeans)

        then:
        thrown(IllegalStateException)

        where:
        call << [
            { SiteRoleSupport s -> s.getCurrentUserRoleNames('site') },
            { SiteRoleSupport s -> s.getSiteRoleNames('site') }
        ]
    }

    private static NormalizedRole role(String name) {
        return new NormalizedRole(name)
    }

    private static NormalizedGroup group(String name) {
        return new NormalizedGroup(name)
    }
}
