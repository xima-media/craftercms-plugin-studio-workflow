package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.AuditLogDao
import spock.lang.Specification

class AuditLogServiceSpec extends Specification {

    def auditLogDao = Mock(AuditLogDao)
    def service = new AuditLogService(auditLogDao)

    def 'an entry without the acting user is rejected instead of stored'() {
        when:
        service.record('site', 7L, username, 'package_created', 'package', 'pkg-1', null)

        then:
        thrown(IllegalArgumentException)
        0 * auditLogDao.insert(*_)

        where:
        username << [null, '  ']
    }
}
