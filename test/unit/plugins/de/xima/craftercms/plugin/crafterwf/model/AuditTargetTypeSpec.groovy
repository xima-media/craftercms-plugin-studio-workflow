package plugins.de.xima.craftercms.plugin.crafterwf.model

import spock.lang.Specification

class AuditTargetTypeSpec extends Specification {

    def 'normalizes #value to #expected'() {
        expect:
        AuditTargetType.normalize(value) == expected

        where:
        value           || expected
        'workflow'      || 'workflow'
        ' Package '     || 'package'
        'CONTENT'       || 'content'
        '  '            || null
        null            || null
    }

    def 'rejects an unknown target type'() {
        when:
        AuditTargetType.normalize('comment')

        then:
        def e = thrown(IllegalArgumentException)
        e.message == 'Invalid audit target type: comment'
    }
}
