package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.studio.api.v1.service.content.ContentService
import org.craftercms.studio.api.v1.service.security.SecurityService
import plugins.de.xima.craftercms.plugin.crafterwf.dao.RecycleBinDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ConflictException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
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
    def securityService = Mock(SecurityService)

    /** Studio permissions of alice by path, consulted for every path that is not granted by an admin role. */
    Map<String, Set<String>> grants = ['/recyclebin': ['content_write'] as Set, (PAGE): ['content_delete'] as Set]

    def service = new RecycleBinService(recycleBinDao, attachmentDao, auditLogService,
        [cstudioContentService: contentService, securityService: securityService])

    def setup() {
        securityService.getUserPermissions(SITE, _, 'alice') >> { String site, String path, String user -> grants[path] }
    }

    def 'binning a page moves it into its own recycle bin folder, stores the entry and drops package refs'() {
        given:
        contentService.contentExists(SITE, PAGE) >> true
        contentService.contentExists(SITE, '/recyclebin') >> true

        when:
        def result = service.binPaths(SITE, ['site/website/about/index.xml'], CURRENT_USER)

        then:
        1 * contentService.createFolder(SITE, '/recyclebin', _) >> true
        1 * contentService.moveContent(SITE, PAGE, { it ==~ "/recyclebin/[0-9a-f-]{36}${PAGE}" }) >> 'moved'
        1 * recycleBinDao.insert({ it.originalPath == PAGE && it.state == 'binned' && it.binnedByUserId == 7L }) >>
            { Map fields -> fields }
        1 * attachmentDao.deleteContentRefsByPath(SITE, PAGE)
        1 * auditLogService.record(SITE, CURRENT_USER, AuditOperation.RECYCLE_BIN_ITEM_BINNED, 'content', PAGE, _)
        result.items*.originalPath == [PAGE]
        result.errors == []
    }

    def 'a path that fails is reported with its code while the other path is binned'() {
        given:
        contentService.contentExists(SITE, PAGE) >> true
        contentService.contentExists(SITE, OTHER_PAGE) >> false
        contentService.contentExists(SITE, '/recyclebin') >> true
        grants[OTHER_PAGE] = ['content_delete'] as Set

        when:
        def result = service.binPaths(SITE, [OTHER_PAGE, PAGE], CURRENT_USER)

        then:
        1 * contentService.moveContent(SITE, PAGE, _) >> 'moved'
        0 * contentService.moveContent(SITE, OTHER_PAGE, _)
        1 * recycleBinDao.insert(_) >> { Map fields -> fields }
        result.items*.originalPath == [PAGE]
        result.errors == [[path: OTHER_PAGE, code: 'CONTENT_NOT_FOUND', params: [path: OTHER_PAGE]]]
    }

    def 'an unexpected failure of a path is reported as INTERNAL_ERROR while the other path is binned'() {
        given:
        contentService.contentExists(SITE, _) >> { String site, String path -> !path.matches('/recyclebin/[^/]+') }
        grants[OTHER_PAGE] = ['content_delete'] as Set

        when:
        def result = service.binPaths(SITE, [OTHER_PAGE, PAGE], CURRENT_USER)

        then:
        1 * contentService.moveContent(SITE, OTHER_PAGE, _) >> null
        1 * contentService.moveContent(SITE, PAGE, _) >> 'moved'
        1 * recycleBinDao.insert({ it.originalPath == PAGE }) >> { Map fields -> fields }
        result.items*.originalPath == [PAGE]
        result.errors == [[path: OTHER_PAGE, code: 'INTERNAL_ERROR', params: [:]]]
    }

    def 'when every path fails the failure of the first one is thrown and nothing is stored'() {
        given:
        contentService.contentExists(SITE, OTHER_PAGE) >> false

        when:
        service.binPaths(SITE, ['/recyclebin/old/index.xml', OTHER_PAGE], CURRENT_USER)

        then:
        def e = thrown(ConflictException)
        e.status == 409
        e.code == 'RECYCLE_BIN_ALREADY_BINNED'
        e.params == [path: '/recyclebin/old/index.xml']
        0 * contentService.createFolder(*_)
        0 * contentService.moveContent(*_)
        0 * recycleBinDao.insert(_)
        0 * auditLogService.record(*_)
    }

    def 'when every path fails unexpectedly that exception is thrown unchanged'() {
        given:
        contentService.contentExists(SITE, _) >> true

        when:
        service.binPaths(SITE, [PAGE], CURRENT_USER)

        then:
        1 * contentService.moveContent(SITE, PAGE, _) >> null
        thrown(IllegalStateException)
        0 * recycleBinDao.insert(_)
    }

    def 'binning #path is answered with RECYCLE_BIN_ALREADY_BINNED and moves nothing'() {
        given:
        recycleBinDao.findActiveByOriginalPath(SITE, PAGE) >> [id: ID, originalPath: PAGE, state: 'binned']
        contentService.contentExists(SITE, _) >> true

        when:
        service.binPaths(SITE, [path], CURRENT_USER)

        then:
        def e = thrown(ConflictException)
        e.code == 'RECYCLE_BIN_ALREADY_BINNED'
        e.params == [path: path]
        0 * contentService.createFolder(*_)
        0 * contentService.moveContent(*_)
        0 * recycleBinDao.insert(_)

        where:
        path << ['/recyclebin', BIN_PATH, PAGE]
    }

    def 'binning content the user may not delete is answered with RECYCLE_BIN_CONTENT_DENIED and moves nothing'() {
        given:
        grants.remove(PAGE)
        contentService.contentExists(SITE, _) >> true

        when:
        service.binPaths(SITE, [PAGE], CURRENT_USER)

        then:
        def e = thrown(AccessDeniedException)
        e.status == 403
        e.code == 'RECYCLE_BIN_CONTENT_DENIED'
        e.params == [path: PAGE]
        0 * contentService.moveContent(*_)
        0 * recycleBinDao.insert(_)
    }

    def 'binning only blank paths is answered with MISSING_PARAMETER'() {
        when:
        service.binPaths(SITE, [' ', ''], CURRENT_USER)

        then:
        def e = thrown(InvalidInputException)
        e.code == 'MISSING_PARAMETER'
        e.params == [name: 'paths']
        0 * contentService.moveContent(*_)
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
        0 * contentService.moveContent(*_)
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
        contentService.contentExists(SITE, PAGE) >> false
        contentService.contentExists(SITE, BIN_PATH) >> true

        when:
        def result = service.restoreItem(SITE, ID, CURRENT_USER)

        then:
        2 * recycleBinDao.findById(SITE, ID) >>> [binnedRow(), binnedRow() + [state: 'restored']]
        1 * contentService.moveContent(SITE, BIN_PATH, PAGE) >> 'moved'
        1 * recycleBinDao.markRestored(SITE, ID, 7L, 'alice')
        1 * auditLogService.record(SITE, CURRENT_USER, AuditOperation.RECYCLE_BIN_ITEM_RESTORED, 'content', PAGE, _)
        result.item.state == 'restored'
    }

    def 'restoring onto a taken original path is answered with RESTORE_PATH_TAKEN and moves nothing'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow()
        contentService.contentExists(SITE, _) >> true

        when:
        service.restoreItem(SITE, ID, CURRENT_USER, false)

        then:
        def e = thrown(ConflictException)
        e.status == 409
        e.code == 'RESTORE_PATH_TAKEN'
        e.params == [originalPath: PAGE]
        0 * contentService.moveContent(*_)
        0 * recycleBinDao.markRestored(*_)
        0 * auditLogService.record(*_)
    }

    def 'restoring onto a taken original path with confirmation moves the content back'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow()
        contentService.contentExists(SITE, _) >> true

        when:
        service.restoreItem(SITE, ID, CURRENT_USER, true)

        then:
        1 * contentService.moveContent(SITE, BIN_PATH, PAGE) >> 'moved'
        1 * recycleBinDao.markRestored(SITE, ID, 7L, 'alice')
    }

    def 'restoring an entry whose binned content is gone is answered with BINNED_CONTENT_MISSING and changes nothing'() {
        given:
        recycleBinDao.findById(SITE, ID) >> binnedRow()
        contentService.contentExists(SITE, _) >> false

        when:
        service.restoreItem(SITE, ID, CURRENT_USER)

        then:
        def e = thrown(ConflictException)
        e.code == 'BINNED_CONTENT_MISSING'
        e.params == [id: ID]
        0 * contentService.moveContent(*_)
        0 * recycleBinDao.markRestored(*_)
    }

    def 'purging deletes the binned content, marks the entry purged and records it'() {
        given:
        grants[BIN_PATH] = ['content_delete'] as Set
        contentService.contentExists(SITE, BIN_PATH) >> true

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
        contentService.contentExists(SITE, _) >> true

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
        contentService.contentExists(SITE, _) >> true

        when:
        call(service)

        then:
        def e = thrown(ConflictException)
        e.code == 'RECYCLE_BIN_ITEM_NOT_BINNED'
        e.params == [id: ID, state: state]
        0 * contentService.moveContent(*_)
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
        0 * contentService.moveContent(*_)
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
        contentService.contentExists(SITE, PAGE) >> exists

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
        1 * recycleBinDao.listPaged(SITE, 'purged', 3, 100, 'internalName', 'asc', 'about') >>
            [items: [binnedRow()], total: 201, page: 3, pageSize: 100, totalPages: 3]
        result.items*.id == [ID]
        result.total == 201
        result.totalPages == 3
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
