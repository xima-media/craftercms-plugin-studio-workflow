package plugins.de.xima.craftercms.plugin.crafterwf.util

import org.craftercms.studio.api.v2.dal.User
import org.craftercms.studio.api.v2.service.security.UserService
import org.craftercms.studio.model.AuthenticatedUser
import spock.lang.Specification

class StudioUserSupportSpec extends Specification {

    def userService = Mock(UserService)
    def support = new StudioUserSupport([userService: userService])

    def 'the signed-in user is ID and username from Studio, without the call that needs read_users'() {
        when:
        def currentUser = support.getCurrentUser()

        then:
        1 * userService.getCurrentUser() >> authenticatedUser(42L, ' author ')
        0 * userService.getUserByIdOrUsername(*_)
        currentUser.id == 42L
        currentUser.username == 'author'
    }

    def 'a signed-in user Studio cannot provide is an error, #description'() {
        given:
        userService.getCurrentUser() >> user

        when:
        support.getCurrentUser()

        then:
        thrown(IllegalStateException)

        where:
        description        | user
        'no user'          | null
        'no ID'            | authenticatedUser(0L, 'author')
        'a blank username' | authenticatedUser(42L, '  ')
        'no username'      | authenticatedUser(42L, null)
    }

    def 'a missing bean is an error'() {
        when:
        new StudioUserSupport([:]).getCurrentUser()

        then:
        thrown(IllegalStateException)
    }

    private static AuthenticatedUser authenticatedUser(long id, String username) {
        def user = new User()
        user.id = id
        user.username = username
        return new AuthenticatedUser(user)
    }
}
