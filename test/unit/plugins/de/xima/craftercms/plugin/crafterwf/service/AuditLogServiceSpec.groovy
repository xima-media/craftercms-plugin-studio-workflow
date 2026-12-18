package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.AuditLogDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import spock.lang.Specification

class AuditLogServiceSpec extends Specification {

    def auditLogDao = Mock(AuditLogDao)
    def service = new AuditLogService(auditLogDao)

    def 'an entry without the acting user is rejected instead of stored'() {
        when:
        service.record('site', null, 'package_created', 'package', 'pkg-1', null)

        then:
        thrown(IllegalArgumentException)
        0 * auditLogDao.insert(*_)
    }

    def 'an entry is stored with the ID and name of the acting user'() {
        when:
        service.record('site', new CurrentUser(7L, 'alice'), 'package_created', 'package', 'pkg-1', null)

        then:
        1 * auditLogDao.insert('site', 7L, 'alice', 'package_created', 'package', 'pkg-1', null) >> [id: 'a-1']
    }
}
