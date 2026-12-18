package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.CommentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport
import spock.lang.Specification

class CommentServiceSpec extends Specification {

    static final String SITE = 'site'
    static final String PACKAGE = 'pkg-1'
    static final Long AUTHOR = 7L
    static final String AUTHOR_NAME = 'alice'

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
        service.createComment(SITE, 'workflow_package', PACKAGE, 'text', userId, username, [8L])

        then:
        thrown(IllegalArgumentException)
        0 * commentDao.insert(*_)
        0 * notificationService.createNotification(*_)

        where:
        userId | username
        null   | AUTHOR_NAME
        0L     | AUTHOR_NAME
        AUTHOR | null
        AUTHOR | '  '
    }

    def 'a mention by username is resolved through the Studio user support'() {
        when:
        service.createComment(SITE, 'workflow_package', PACKAGE, 'please check @bob', AUTHOR, AUTHOR_NAME)

        then:
        1 * studioUserSupport.findUserIdByUsername('bob') >> 9L
        1 * notificationService.createNotification(SITE, 9L, _, _, 'workflow_package', PACKAGE)
    }

    def 'the author is never notified about their own mention'() {
        given:
        studioUserSupport.findUserIdByUsername('alice') >> AUTHOR

        when:
        service.createComment(SITE, 'workflow_package', PACKAGE, 'note to @alice', AUTHOR, AUTHOR_NAME, [AUTHOR, 8L])

        then:
        0 * notificationService.createNotification(SITE, AUTHOR, *_)
        1 * notificationService.createNotification(SITE, 8L, *_)
    }

    def 'the notification names the author by username'() {
        when:
        service.createComment(SITE, 'workflow_package', PACKAGE, 'looks good', AUTHOR, AUTHOR_NAME, [8L])

        then:
        1 * notificationService.createNotification(SITE, 8L, _, { it.startsWith("${AUTHOR_NAME} mentioned you") }, _, _)
    }
}
