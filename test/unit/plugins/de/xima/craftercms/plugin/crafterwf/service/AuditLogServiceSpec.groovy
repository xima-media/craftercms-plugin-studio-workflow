package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.AuditLogDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport
import spock.lang.Specification

class AuditLogServiceSpec extends Specification {

    static final Map VALID_FILTERS = [page: 1, pageSize: 50, sortBy: 'createdOn', sortOrder: 'desc']

    def auditLogDao = Mock(AuditLogDao)
    def studioUserSupport = Mock(StudioUserSupport)
    def service = new AuditLogService(auditLogDao, studioUserSupport)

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
        1 * auditLogDao.insert('site', 7L, 'alice', 'package_created', 'package', 'pkg-1', null)
    }

    def 'a search with valid values is passed to the DAO and returns its page'() {
        given:
        def filters = VALID_FILTERS + [pageSize: AuditLogService.MAX_PAGE_SIZE, sortBy: 'note', sortOrder: 'asc',
                                       operation: 'recycle_bin_item_purged', targetType: 'content']
        def row = [id: 'a-1', siteId: 'site', userId: 7L, username: 'jdoe', operation: 'recycle_bin_item_purged',
                   extra: 'dropped']

        when:
        def result = service.search('site', filters)

        then:
        0 * auditLogDao.findDistinctUsernames(*_)
        1 * auditLogDao.search('site', filters, null) >> [entries: [row], total: 1, page: 1, pageSize: 200, totalPages: 1,
                                                    hasNextPage: false, hasPreviousPage: false]
        1 * studioUserSupport.resolvePersons(['jdoe']) >> [jdoe: [username: 'jdoe', firstName: 'Jane', lastName: 'Doe']]
        result.entries*.id == ['a-1']
        result.entries[0].user == [username: 'jdoe', firstName: 'Jane', lastName: 'Doe']
        result.entries[0].userId == 7L
        !result.entries[0].containsKey('extra')
        result.total == 1
        result.pageSize == 200
    }

    def 'a search sorted by user orders all matching users by display name and resolves them once'() {
        given:
        def filters = VALID_FILTERS + [sortBy: 'username', sortOrder: 'asc', operation: 'package_created']
        def persons = ['zz-admin' : [username: 'zz-admin', firstName: 'Anna', lastName: 'Berg'],
                       'aa-editor': [username: 'aa-editor', firstName: 'Zoe', lastName: 'Winter']]

        when:
        def result = service.search('site', filters)

        then:
        1 * auditLogDao.findDistinctUsernames('site', filters) >> ['aa-editor', null, 'zz-admin']
        1 * studioUserSupport.resolvePersons(['aa-editor', null, 'zz-admin']) >> persons
        1 * auditLogDao.search('site', filters, ['zz-admin', 'aa-editor']) >> [
            entries: [[id: 'a-1', username: 'zz-admin'], [id: 'a-2', username: 'aa-editor']], total: 2, page: 1,
            pageSize: 50, totalPages: 1]
        0 * studioUserSupport.resolvePersons(_)
        result.entries*.user == [persons['zz-admin'], persons['aa-editor']]
    }

    def 'a search with #name #value is rejected with INVALID_PARAMETER'() {
        when:
        service.search('site', VALID_FILTERS + [(name): value])

        then:
        def e = thrown(InvalidInputException)
        e.code == 'INVALID_PARAMETER'
        e.params == [name: name]
        0 * auditLogDao.search(*_)

        where:
        name         | value
        'page'       | 0
        'page'       | -1
        'page'       | null
        'pageSize'   | 0
        'pageSize'   | 201
        'pageSize'   | null
        'sortBy'     | 'created_on'
        'sortBy'     | 'targetId'
        'sortBy'     | null
        'sortOrder'  | 'ASC'
        'sortOrder'  | 'up'
        'sortOrder'  | null
        'operation'  | 'package_exploded'
        'operation'  | 'PACKAGE_CREATED'
        'operation'  | ''
        'targetType' | 'comment'
        'targetType' | 'Package'
    }
}
