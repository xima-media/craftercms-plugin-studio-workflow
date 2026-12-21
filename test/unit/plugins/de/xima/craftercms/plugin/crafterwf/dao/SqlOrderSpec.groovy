package plugins.de.xima.craftercms.plugin.crafterwf.dao

import spock.lang.Specification

class SqlOrderSpec extends Specification {

    def 'a value order becomes FIELD with one placeholder per value'() {
        expect:
        SqlOrder.byValueOrder('username', ['b', 'a', 'c'], 'DESC') == 'FIELD(username, ?, ?, ?) DESC'
    }

    def 'an empty value order sorts by the column itself'() {
        expect:
        SqlOrder.byValueOrder('username', [], 'ASC') == 'username ASC'
    }
}
