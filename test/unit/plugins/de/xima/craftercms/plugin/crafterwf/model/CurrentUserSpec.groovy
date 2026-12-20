package plugins.de.xima.craftercms.plugin.crafterwf.model

import spock.lang.Specification

class CurrentUserSpec extends Specification {

    def 'a user keeps ID and username'() {
        when:
        def currentUser = new CurrentUser(42L, 'author')

        then:
        currentUser.id == 42L
        currentUser.username == 'author'
    }

    def 'the username is stored trimmed'() {
        expect:
        new CurrentUser(42L, ' author ').username == 'author'
    }

    def 'a user with #description is rejected'() {
        when:
        new CurrentUser(id, username)

        then:
        thrown(IllegalArgumentException)

        where:
        description         | id   | username
        'no ID'             | null | 'author'
        'ID 0'              | 0L   | 'author'
        'a negative ID'     | -1L  | 'author'
        'no username'       | 42L  | null
        'an empty username' | 42L  | ''
        'a blank username'  | 42L  | '  '
    }

    def 'require accepts a user'() {
        when:
        CurrentUser.require(new CurrentUser(42L, 'author'))

        then:
        noExceptionThrown()
    }

    def 'require rejects a missing user'() {
        when:
        CurrentUser.require(null)

        then:
        def error = thrown(IllegalArgumentException)
        error.message == 'currentUser is required'
    }
}
