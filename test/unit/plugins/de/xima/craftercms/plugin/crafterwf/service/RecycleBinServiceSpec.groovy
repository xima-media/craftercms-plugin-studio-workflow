package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.studio.api.v1.service.security.SecurityService
import org.craftercms.studio.api.v2.service.content.ContentService
import plugins.de.xima.craftercms.plugin.crafterwf.dao.RecycleBinDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ConflictException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import plugins.de.xima.craftercms.plugin.crafterwf.util.RecycleBinPermissionSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport
import spock.lang.Specification

class RecycleBinServiceSpec extends Specification {

    static final String SITE = 'site'
    static final String ID = 'a1b2c3d4-0000-0000-0000-000000000001'
    static final String PAGE = '/site/website/about/index.xml'
    static final String OTHER_PAGE = '/site/website/contact/index.xml'
    static final String BIN_PATH = "/recyclebin/${ID}${PAGE}".toString()
    static final CurrentUser CURRENT_USER = new CurrentUser(7L, 'alice')

    def recycleBinDao = Mock(RecycleBinDao)
    def attachmentDao = Mock(WorkflowPackageAttachmentDao)
    def auditLogService = Mock(AuditLogService)
    def contentService = Mock(ContentService)
    def legacyContentService = Mock(org.craftercms.studio.api.v1.service.content.ContentService)
    def securityService = Mock(SecurityService)
    def studioUserSupport = Mock(StudioUserSupport)

    /** Studio permissions of alice by path. */
    Map<String, Set<String>> grants = ['/recyclebin': ['content_write'] as Set, (PAGE): ['content_delete'] as Set]

    def service = new RecycleBinService(recycleBinDao, attachmentDao, auditLogService, contentService,
        legacyContentService, new RecycleBinPermissionSupport(securityService), studioUserSupport)

    def setup() {
        securityService.getUserPermissions(SITE, _, 'alice') >> { String site, String path, String user -> grants[path] }
    }

    def 'binning a page moves it into its own recycle bin folder, stores the entry and drops package refs'() {
        given:
        legacyContentService.contentExists(SITE, PAGE) >> true
        legacyContentService.contentExists(SITE, '/recyclebin') >> true

        when:
        def result = service.binPaths(SITE, ['site/website/about/index.xml'], CURRENT_USER)

        then:
        1 * legacyContentService.createFolder(SITE, '/recyclebin', _) >> true
        1 * legacyContentService.moveContent(SITE, PAGE, { it ==~ "/recyclebin/[0-9a-f-]{36}${PAGE}" }) >> 'moved'
        1 * recycleBinDao.insert({ it.originalPath == PAGE && it.state == 'binned' && it.binnedByUserId == 7L }) >>
            { Map fields -> fields }
        1 * attachmentDao.deleteContentRefsByPath(SITE, PAGE)
        1 * auditLogService.record(SITE, CURRENT_USER, AuditOperation.RECYCLE_BIN_ITEM_BINNED, 'content', PAGE, _)
        result.items*.originalPath == [PAGE]
        result.errors == []
    }

    def 'binning several paths resolves the binning user once for the whole call'() {
        given:
        legacyContentService.contentExists(SITE, _) >> true
        grants[OTHER_PAGE] = ['content_delete'] as Set
        legacyContentService.moveContent(*_) >> 'moved'
        recycleBinDao.insert(_) >> { Map fields -> fields }

        when:
        def result = service.binPaths(SITE, [PAGE, OTHER_PAGE], CURRENT_USER)

        then:
        1 * studioUserSupport.resolvePersons([null, null, 'alice', null, null, null, null, 'alice', null, null]) >>
            [alice: [username: 'alice', firstName: 'Alice', lastName: 'Author']]
        result.items*.originalPath == [PAGE, OTHER_PAGE]
        result.items*.binnedBy == [[username: 'alice', firstName: 'Alice', lastName: 'Author']] * 2
    }

    def 'a path that fails is reported with its code while the other path is binned'() {
        given:
        legacyContentService.contentExists(SITE, PAGE) >> true
        legacyContentService.contentExists(SITE, OTHER_PAGE) >> false
        legacyContentService.contentExists(SITE, '/recyclebin') >> true
        grants[OTHER_PAGE] = ['content_delete'] as Set

        when:
        def result = service.binPaths(SITE, [OTHER_PAGE, PAGE], CURRENT_USER)

        then:
        1 * legacyContentService.moveContent(SITE, PAGE, _) >> 'moved'
        0 * legacyContentService.moveContent(SITE, OTHER_PAGE, _)
        1 * recycleBinDao.insert(_) >> { Map fields -> fields }
        result.items*.originalPath == [PAGE]
        result.errors == [[path: OTHER_PAGE, code: 'CONTENT_NOT_FOUND', params: [path: OTHER_PAGE]]]
    }

    def 'an unexpected failure of a path is reported as INTERNAL_ERROR while the other path is binned'() {
        given:
        legacyContentService.contentExists(SITE, _) >> { String site, String path -> !path.matches('/recyclebin/[^/]+') }
        grants[OTHER_PAGE] = ['content_delete'] as Set

        when:
        def result = service.binPaths(SITE, [OTHER_PAGE, PAGE], CURRENT_USER)

        then:
        1 * legacyContentService.moveContent(SITE, OTHER_PAGE, _) >> null
        1 * legacyContentService.moveContent(SITE, PAGE, _) >> 'moved'
        1 * recycleBinDao.insert({ it.originalPath == PAGE }) >> { Map fields -> fields }
        result.items*.originalPath == [PAGE]
        result.errors == [[path: OTHER_PAGE, code: 'INTERNAL_ERROR', params: [:]]]
    }

    def 'when every path fails the failure of the first one is thrown and nothing is stored'() {
        given:
        legacyContentService.contentExists(SITE, OTHER_PAGE) >> false

        when:
        service.binPaths(SITE, ['/recyclebin/old/index.xml', OTHER_PAGE], CURRENT_USER)

        then:
        def e = thrown(ConflictException)
        e.status == 409
        e.code == 'RECYCLE_BIN_ALREADY_BINNED'
        e.params == [path: '/recyclebin/old/index.xml']
        0 * legacyContentService.createFolder(*_)
        0 * legacyContentService.moveContent(*_)
        0 * recycleBinDao.insert(_)
        0 * auditLogService.record(*_)
    }

    def 'when every path fails unexpectedly that exception is thrown unchanged'() {
        given:
        legacyContentService.contentExists(SITE, _) >> true

        when:
        service.binPaths(SITE, [PAGE], CURRENT_USER)

        then:
        1 * legacyContentService.moveContent(SITE, PAGE, _) >> null
        thrown(IllegalStateException)
        0 * recycleBinDao.insert(_)
    }

    def 'binning #path is answered with RECYCLE_BIN_ALREADY_BINNED and moves nothing'() {
        given:
        recycleBinDao.findActiveByOriginalPath(SITE, PAGE) >> [id: ID, originalPath: PAGE, state: 'binned']
        legacyContentService.contentExists(SITE, _) >> true

        when:
        service.binPaths(SITE, [path], CURRENT_USER)

        then:
        def e = thrown(ConflictException)
        e.code == 'RECYCLE_BIN_ALREADY_BINNED'
        e.params == [path: path]
        0 * legacyContentService.createFolder(*_)
        0 * legacyContentService.moveContent(*_)
        0 * recycleBinDao.insert(_)

        where:
        path << ['/recyclebin', BIN_PATH, PAGE]
    }

    def 'binning content the user may not delete is answered with RECYCLE_BIN_CONTENT_DENIED and moves nothing'() {
        given:
        grants.remove(PAGE)
        legacyContentService.contentExists(SITE, _) >> true

        when:
        service.binPaths(SITE, [PAGE], CURRENT_USER)

        then:
        def e = thrown(AccessDeniedException)
        e.status == 403
        e.code == 'RECYCLE_BIN_CONTENT_DENIED'
        e.params == [path: PAGE]
        0 * legacyContentService.moveContent(*_)
        0 * recycleBinDao.insert(_)
    }

    def 'binning only blank paths is answered with MISSING_PARAMETER'() {
        when:
        service.binPaths(SITE, [' ', ''], CURRENT_USER)

        then:
        def e = thrown(InvalidInputException)
        e.code == 'MISSING_PARAMETER'
        e.params == [name: 'paths']
        0 * legacyContentService.moveContent(*_)
    }

    def 'a user without write permission on the recycle bin is denied every action before anything is read'() {
        given:
        grants.clear()

        when:
        call(service)

        then:
        def e = thrown(AccessDeniedException)
        e.status == 403
        e.code == 'RECYCLE_BIN_ACCESS_DENIED'
        e.params == [:]
        0 * recycleBinDao._
        0 * legacyContentService.moveContent(*_)
        0 * contentService.deleteContent(*_)

        where:
        call << [
            { RecycleBinService s -> s.listItems(SITE, CURRENT_USER) },
            { RecycleBinService s -> s.binPaths(SITE, [PAGE], CURRENT_USER) },
            { RecycleBinService s -> s.checkRestore(SITE, ID, CURRENT_USER) },
            { RecycleBinService s -> s.restoreItem(SITE, ID, CURRENT_USER, true) },
            { RecycleBinService s -> s.purgeItem(SITE, ID, CURRENT_USER) }
        ]
    }

    def 'access is reported as a result, not as a failure'() {
        given:
        grants.clear()

        expect:
        service.canAccess(SITE, CURRENT_USER) == [allowed: false]
    }

    def 'restoring moves the content back, marks the entry restored and records it'() {
        given:
        legacyContentService.contentExists(SITE, PAGE) >> false
        legacyContentService.contentExists(SITE, BIN_PATH) >> true

        when:
        def result = service.restoreItem(SITE, ID, CURRENT_USER)

        then:
        2 * recycleBinDao.findById(SITE, ID) >>> [binnedRow(), binnedRow() + [state: 'restored']]
        1 * legacyContentService.moveContent(SITE, BIN_PATH, PAGE) >> 'moved'
        1 * recycleBinDao.markRestored(SITE, ID, 7L, 'alice')
        1 * auditLogService.record(SITE, CURRENT_USER, AuditOperation.RECYCLE_BIN_ITEM_RESTORED, 'content', PAGE, _)
        result.item.state == 'restored'
    }

    def 'restoring onto a taken original path is answered with RESTORE_PATH_TAKEN and moves nothing'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow()
        legacyContentService.contentExists(SITE, _) >> true

        when:
        service.restoreItem(SITE, ID, CURRENT_USER, false)

        then:
        def e = thrown(ConflictException)
        e.status == 409
        e.code == 'RESTORE_PATH_TAKEN'
        e.params == [originalPath: PAGE]
        0 * legacyContentService.moveContent(*_)
        0 * recycleBinDao.markRestored(*_)
        0 * auditLogService.record(*_)
    }

    def 'restoring detects a taken original path even when the user may not read it'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow()
        contentService.contentExists(*_) >> { throw new IllegalStateException('content_read required') }
        legacyContentService.contentExists(SITE, _) >> true

        when:
        service.restoreItem(SITE, ID, CURRENT_USER, false)

        then:
        def e = thrown(ConflictException)
        e.code == 'RESTORE_PATH_TAKEN'
        0 * legacyContentService.moveContent(*_)
    }

    def 'restoring onto a taken original path with confirmation moves the content back'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow()
        legacyContentService.contentExists(SITE, _) >> true

        when:
        service.restoreItem(SITE, ID, CURRENT_USER, true)

        then:
        1 * legacyContentService.moveContent(SITE, BIN_PATH, PAGE) >> 'moved'
        1 * recycleBinDao.markRestored(SITE, ID, 7L, 'alice')
    }

    def 'restoring an entry whose binned content is gone is answered with BINNED_CONTENT_MISSING and changes nothing'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow()
        legacyContentService.contentExists(SITE, _) >> false

        when:
        service.restoreItem(SITE, ID, CURRENT_USER)

        then:
        def e = thrown(ConflictException)
        e.code == 'BINNED_CONTENT_MISSING'
        e.params == [id: ID]
        0 * legacyContentService.moveContent(*_)
        0 * recycleBinDao.markRestored(*_)
    }

    def 'purging deletes the binned content, marks the entry purged and records it'() {
        given:
        grants[BIN_PATH] = ['content_delete'] as Set
        legacyContentService.contentExists(SITE, BIN_PATH) >> true

        when:
        def result = service.purgeItem(SITE, ID, CURRENT_USER)

        then:
        2 * recycleBinDao.findById(SITE, ID) >>> [binnedRow(), binnedRow() + [state: 'purged']]
        1 * contentService.deleteContent(SITE, BIN_PATH, _) >> true
        1 * recycleBinDao.markPurged(SITE, ID, 7L, 'alice')
        1 * auditLogService.record(SITE, CURRENT_USER, AuditOperation.RECYCLE_BIN_ITEM_PURGED, 'content', PAGE, _)
        result.item.state == 'purged'
    }

    def 'purging binned content the user may not delete is answered with RECYCLE_BIN_CONTENT_DENIED and deletes nothing'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow()
        legacyContentService.contentExists(SITE, _) >> true

        when:
        service.purgeItem(SITE, ID, CURRENT_USER)

        then:
        def e = thrown(AccessDeniedException)
        e.code == 'RECYCLE_BIN_CONTENT_DENIED'
        e.params == [path: BIN_PATH]
        0 * contentService.deleteContent(*_)
        0 * recycleBinDao.markPurged(*_)
    }

    def 'an entry that is #state is answered with RECYCLE_BIN_ITEM_NOT_BINNED and changes nothing'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow() + [state: state]
        legacyContentService.contentExists(SITE, _) >> true

        when:
        call(service)

        then:
        def e = thrown(ConflictException)
        e.code == 'RECYCLE_BIN_ITEM_NOT_BINNED'
        e.params == [id: ID, state: state]
        0 * legacyContentService.moveContent(*_)
        0 * contentService.deleteContent(*_)
        0 * recycleBinDao.markRestored(*_)
        0 * recycleBinDao.markPurged(*_)

        where:
        [state, call] << [['restored', 'purged'], [
            { RecycleBinService s -> s.checkRestore(SITE, ID, CURRENT_USER) },
            { RecycleBinService s -> s.restoreItem(SITE, ID, CURRENT_USER, true) },
            { RecycleBinService s -> s.purgeItem(SITE, ID, CURRENT_USER) }
        ]].combinations()
    }

    def 'an unknown entry is answered with RECYCLE_BIN_ITEM_NOT_FOUND and changes nothing'() {
        given:
        recycleBinDao.findById(SITE, 'unknown') >> null

        when:
        call(service)

        then:
        def e = thrown(NotFoundException)
        e.status == 404
        e.code == 'RECYCLE_BIN_ITEM_NOT_FOUND'
        e.params == [id: 'unknown']
        0 * legacyContentService.moveContent(*_)
        0 * contentService.deleteContent(*_)
        0 * recycleBinDao.markRestored(*_)
        0 * recycleBinDao.markPurged(*_)

        where:
        call << [
            { RecycleBinService s -> s.checkRestore(SITE, 'unknown', CURRENT_USER) },
            { RecycleBinService s -> s.restoreItem(SITE, 'unknown', CURRENT_USER, true) },
            { RecycleBinService s -> s.purgeItem(SITE, 'unknown', CURRENT_USER) }
        ]
    }

    def 'the restore check reports a collision when content exists at the original path'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow()
        legacyContentService.contentExists(SITE, PAGE) >> exists

        expect:
        service.checkRestore(SITE, ID, CURRENT_USER) == [collision: exists, originalPath: PAGE, existingPath: existingPath]

        where:
        exists || existingPath
        true   || PAGE
        false  || null
    }

    def 'listing passes valid values to the DAO unchanged'() {
        when:
        def result = service.listItems(SITE, CURRENT_USER, 'purged', 3, RecycleBinService.MAX_PAGE_SIZE, 'internalName',
            'asc', 'about')

        then:
        0 * recycleBinDao.findDistinctUsers(*_)
        1 * recycleBinDao.listPaged(SITE, 'purged', 3, 100, 'internalName', 'asc', 'about', null) >>
            [items: [binnedRow()], total: 201, page: 3, pageSize: 100, totalPages: 3]
        result.items*.id == [ID]
        result.total == 201
        result.totalPages == 3
    }

    def 'listing sorted by #sortBy orders all matching users by display name and resolves each user once'() {
        given:
        def persons = ['zz-admin' : [username: 'zz-admin', firstName: 'Anna', lastName: 'Berg'],
                       'aa-editor': [username: 'aa-editor', firstName: 'Zoe', lastName: 'Winter']]
        def row = binnedRow() + [originalLastModifier: 'zz-admin', binnedByUsername: 'aa-editor', originalCreatedBy: creator]

        when:
        def result = service.listItems(SITE, CURRENT_USER, 'binned', 2, 10, sortBy, 'desc', 'about')

        then:
        1 * recycleBinDao.findDistinctUsers(SITE, 'binned', sortBy, 'about') >> ['zz-admin', 'aa-editor']
        1 * studioUserSupport.resolvePersons(['zz-admin', 'aa-editor']) >> persons
        1 * recycleBinDao.listPaged(SITE, 'binned', 2, 10, sortBy, 'desc', 'about', ['zz-admin', 'aa-editor']) >>
            [items: [row], total: 1, page: 2, pageSize: 10, totalPages: 1]
        lookups * studioUserSupport.resolvePersons(['jdoe']) >> [jdoe: [username: 'jdoe', firstName: 'Jane', lastName: 'Doe']]
        0 * studioUserSupport.resolvePersons(_)
        result.items[0].originalLastModifier == persons['zz-admin']
        result.items[0].binnedBy == persons['aa-editor']

        where:
        sortBy                 | creator    || lookups
        'originalLastModifier' | 'zz-admin' || 0
        'binnedByUsername'     | 'jdoe'     || 1
    }

    def 'listed entries carry their users as persons, resolved once for the page'() {
        given:
        def restored = binnedRow() + [originalCreatedBy: 'jdoe', originalLastModifier: 'olduser', binnedByUsername: 'alice',
                                      restoredByUserId: 8L, restoredByUsername: 'jdoe', state: 'restored']
        recycleBinDao.listPaged(*_) >> [items: [restored, binnedRow() + [binnedByUsername: 'alice']], total: 2, page: 1,
                                        pageSize: 10, totalPages: 1]

        when:
        def result = service.listItems(SITE, CURRENT_USER)

        then:
        1 * studioUserSupport.resolvePersons(['jdoe', 'olduser', 'alice', 'jdoe', null, null, null, 'alice', null, null]) >> [
            jdoe   : [username: 'jdoe', firstName: 'Jane', lastName: 'Doe'],
            olduser: [username: 'olduser', firstName: null, lastName: null],
            alice  : [username: 'alice', firstName: 'Alice', lastName: 'Author']
        ]
        with(result.items[0]) {
            originalCreatedBy == [username: 'jdoe', firstName: 'Jane', lastName: 'Doe']
            originalLastModifier == [username: 'olduser', firstName: null, lastName: null]
            binnedBy == [username: 'alice', firstName: 'Alice', lastName: 'Author']
            restoredBy == [username: 'jdoe', firstName: 'Jane', lastName: 'Doe']
            restoredByUserId == 8L
            purgedBy == null
        }
        result.items[1].originalCreatedBy == null
    }

    def 'listing with #name #value is answered with INVALID_PARAMETER and reads nothing'() {
        given:
        def values = [state: 'binned', page: 1, pageSize: 10, sortBy: 'binnedOn', sortOrder: 'desc'] + [(name): value]

        when:
        service.listItems(SITE, CURRENT_USER, values.state, values.page, values.pageSize, values.sortBy, values.sortOrder)

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: name]
        0 * recycleBinDao.listPaged(*_)

        where:
        name        | value
        'state'     | 'deleted'
        'state'     | 'BINNED'
        'state'     | null
        'page'      | 0
        'pageSize'  | 0
        'pageSize'  | RecycleBinService.MAX_PAGE_SIZE + 1
        'sortBy'    | 'bin_path'
        'sortBy'    | null
        'sortOrder' | 'up'
    }

    private static Map binnedRow() {
        return [id: ID, siteId: SITE, binPath: BIN_PATH, originalPath: PAGE, state: 'binned']
    }
}
