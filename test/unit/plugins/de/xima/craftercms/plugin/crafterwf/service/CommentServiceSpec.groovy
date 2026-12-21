package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.CommentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport
import spock.lang.Specification

class CommentServiceSpec extends Specification {

    static final String SITE = 'site'
    static final String PACKAGE = 'pkg-1'
    static final Long AUTHOR = 7L
    static final String AUTHOR_NAME = 'alice'
    static final CurrentUser CURRENT_USER = new CurrentUser(AUTHOR, AUTHOR_NAME)

    def commentDao = Mock(CommentDao)
    def packageDao = Stub(WorkflowPackageDao)
    def notificationService = Mock(NotificationService)
    def studioUserSupport = Mock(StudioUserSupport)

    def service = new CommentService(
        commentDao, packageDao, Stub(WorkflowDefinitionService), notificationService, studioUserSupport
    )

    def setup() {
        packageDao.findById(SITE, PACKAGE) >> [id: PACKAGE, title: 'Home']
        commentDao.insert(*_) >> [id: 'c-1', target_id: PACKAGE, target_type: 'workflow_package']
    }

    def 'a comment without author is rejected and nothing is written'() {
        when:
        service.createComment(SITE, 'workflow_package', PACKAGE, 'text', null, [8L])

        then:
        thrown(IllegalArgumentException)
        0 * commentDao.insert(*_)
        0 * notificationService.createNotification(*_)
    }

    def 'a mention by username is resolved through the Studio user support'() {
        when:
        service.createComment(SITE, 'workflow_package', PACKAGE, 'please check @bob', CURRENT_USER)

        then:
        1 * studioUserSupport.findUserIdByUsername('bob') >> 9L
        1 * notificationService.createNotification(SITE, 9L, _, _, 'workflow_package', PACKAGE)
    }

    def 'the author is never notified about their own mention'() {
        given:
        studioUserSupport.findUserIdByUsername('alice') >> AUTHOR

        when:
        service.createComment(SITE, 'workflow_package', PACKAGE, 'note to @alice', CURRENT_USER, [AUTHOR, 8L])

        then:
        0 * notificationService.createNotification(SITE, AUTHOR, *_)
        1 * notificationService.createNotification(SITE, 8L, *_)
    }

    def 'the notification names the author by username'() {
        when:
        service.createComment(SITE, 'workflow_package', PACKAGE, 'looks good', CURRENT_USER, [8L])

        then:
        1 * notificationService.createNotification(SITE, 8L, _, { it.startsWith("${AUTHOR_NAME} mentioned you") }, _, _)
    }

    def 'an unknown target type is rejected with INVALID_PARAMETER before anything is read or written'() {
        when:
        call(service)

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'targetType']
        0 * commentDao._

        where:
        call << [
            { CommentService s -> s.listComments(SITE, 'folder', '/site') },
            { CommentService s -> s.createComment(SITE, 'folder', '/site', 'text', CURRENT_USER) }
        ]
    }

    def 'a package target the site does not have is answered with PACKAGE_NOT_FOUND'() {
        when:
        call(service)

        then:
        def e = thrown(NotFoundException)
        e.status == 404
        e.code == 'PACKAGE_NOT_FOUND'
        e.params == [workflowPackageId: 'gone']
        0 * commentDao.insert(*_)

        where:
        call << [
            { CommentService s -> s.listComments(SITE, 'workflow_package', 'gone') },
            { CommentService s -> s.createComment(SITE, 'workflow_package', 'gone', 'text', CURRENT_USER) }
        ]
    }

    def 'changing a comment the site does not have is answered with COMMENT_NOT_FOUND'() {
        given:
        commentDao.findById(SITE, 'gone') >> null

        when:
        call(service)

        then:
        def e = thrown(NotFoundException)
        e.status == 404
        e.code == 'COMMENT_NOT_FOUND'
        e.params == [commentId: 'gone']
        0 * commentDao.setResolved(*_)
        0 * commentDao.setArchived(*_)

        where:
        call << [
            { CommentService s -> s.resolveComment(SITE, 'gone', true, CURRENT_USER) },
            { CommentService s -> s.archiveComment(SITE, 'gone', true, CURRENT_USER) }
        ]
    }

    def 'the comments of a list carry their authors as persons, resolved once for the list'() {
        given:
        commentDao.findByTarget(SITE, 'content', '/site/website/index.xml', true, false) >> [
            [id: 'c-1', author_id: 7L, author_username: 'jdoe'],
            [id: 'c-2', author_id: 7L, author_username: 'jdoe'],
            [id: 'c-3', author_id: 9L, author_username: 'olduser']
        ]

        when:
        def comments = service.listComments(SITE, 'content', '/site/website/index.xml')

        then:
        1 * studioUserSupport.resolvePersons(['jdoe', 'jdoe', 'olduser']) >> [
            jdoe   : [username: 'jdoe', firstName: 'Jane', lastName: 'Doe'],
            olduser: [username: 'olduser', firstName: null, lastName: null]
        ]
        comments*.author == [
            [username: 'jdoe', firstName: 'Jane', lastName: 'Doe'],
            [username: 'jdoe', firstName: 'Jane', lastName: 'Doe'],
            [username: 'olduser', firstName: null, lastName: null]
        ]
        comments*.authorId == [7L, 7L, 9L]
    }
}
