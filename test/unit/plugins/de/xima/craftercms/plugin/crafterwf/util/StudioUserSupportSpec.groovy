package plugins.de.xima.craftercms.plugin.crafterwf.util

import org.craftercms.studio.api.v1.exception.security.UserNotFoundException
import org.craftercms.studio.api.v1.service.security.SecurityService
import org.craftercms.studio.api.v2.dal.User
import org.craftercms.studio.api.v2.service.security.UserService
import org.craftercms.studio.model.AuthenticatedUser
import spock.lang.Specification

class StudioUserSupportSpec extends Specification {

    def userService = Mock(UserService)
    def securityService = Mock(SecurityService)
    def support = new StudioUserSupport(userService, securityService)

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

    def 'a known user is resolved to username, first and last name, without the email Studio returns'() {
        when:
        def persons = support.resolvePersons(['jdoe'])

        then:
        1 * securityService.getUserProfile('jdoe') >> [
            username: 'jdoe', first_name: 'Jane', last_name: 'Doe', email: 'jdoe@example.com', externally_managed: false
        ]
        persons == [jdoe: [username: 'jdoe', firstName: 'Jane', lastName: 'Doe']]
    }

    def 'an unknown user keeps only the username, #description'() {
        given:
        securityService.getUserProfile('olduser') >> answer

        when:
        def persons = support.resolvePersons(['olduser'])

        then:
        persons == [olduser: [username: 'olduser', firstName: null, lastName: null]]

        where:
        description               | answer
        'on an empty profile'     | [:]
        'on no profile'           | null
        'on blank names'          | [first_name: ' ', last_name: '']
        'when Studio throws'      | { throw new UserNotFoundException('olduser') }
        'when Studio fails'       | { throw new IllegalStateException('database down') }
    }

    def 'each distinct name is looked up once, blank and null names not at all'() {
        when:
        def persons = support.resolvePersons(['jdoe', ' jdoe ', null, '  ', 'bob', 'jdoe'])

        then:
        1 * securityService.getUserProfile('jdoe') >> [first_name: 'Jane', last_name: 'Doe']
        1 * securityService.getUserProfile('bob') >> [first_name: 'Bob', last_name: 'Builder']
        0 * securityService._
        persons.keySet() == ['jdoe', 'bob'] as Set
    }

    def 'no usernames need no Studio call'() {
        when:
        def persons = support.resolvePersons(names)

        then:
        0 * securityService._
        persons == [:]

        where:
        names << [null, []]
    }

    def 'a later call asks Studio again, so a changed name shows'() {
        when:
        def first = support.resolvePersons(['jdoe'])
        def second = support.resolvePersons(['jdoe'])

        then:
        2 * securityService.getUserProfile('jdoe') >>> [[first_name: 'Jane', last_name: 'Doe'],
                                                        [first_name: 'Jane', last_name: 'Smith']]
        first.jdoe.lastName == 'Doe'
        second.jdoe.lastName == 'Smith'
    }

    def 'the person of a stored username is picked from the resolved persons'() {
        given:
        def persons = [jdoe: [username: 'jdoe', firstName: 'Jane', lastName: 'Doe']]

        expect:
        StudioUserSupport.personOf(persons, ' jdoe ') == [username: 'jdoe', firstName: 'Jane', lastName: 'Doe']
        StudioUserSupport.personOf(persons, 'bob') == [username: 'bob', firstName: null, lastName: null]
        StudioUserSupport.personOf(persons, null) == null
        StudioUserSupport.personOf(persons, ' ') == null
    }

    def 'usernames are ordered by display name ignoring case, then by username, blank values left out'() {
        given:
        def persons = [
            'zz-admin' : [username: 'zz-admin', firstName: 'anna', lastName: 'Berg'],
            'aa-editor': [username: 'aa-editor', firstName: 'Zoe', lastName: 'Winter'],
            'mm-noname': [username: 'mm-noname', firstName: null, lastName: null],
            'bb-twin'  : [username: 'bb-twin', firstName: 'Anna', lastName: 'Berg']
        ]

        expect:
        StudioUserSupport.sortByDisplayName(['aa-editor', null, 'mm-noname', ' ', 'zz-admin', 'bb-twin'], persons) ==
            ['bb-twin', 'zz-admin', 'mm-noname', 'aa-editor']
    }

    private static AuthenticatedUser authenticatedUser(long id, String username) {
        def user = new User()
        user.id = id
        user.username = username
        return new AuthenticatedUser(user)
    }
}
