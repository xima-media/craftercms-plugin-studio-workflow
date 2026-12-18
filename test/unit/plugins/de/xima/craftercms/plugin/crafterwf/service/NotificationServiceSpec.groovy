package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationPreferenceDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.NotFoundException
import spock.lang.Specification

class NotificationServiceSpec extends Specification {

    static final String SITE = 'site'
    static final CurrentUser CURRENT_USER = new CurrentUser(7L, 'alice')

    def notificationDao = Mock(NotificationDao)
    def preferenceDao = Mock(NotificationPreferenceDao)

    def service = new NotificationService(
        notificationDao, preferenceDao, Stub(NotificationEmailService), Stub(WorkflowPackageDao)
    )

    def 'listing notifications changes nothing'() {
        when:
        def notifications = service.listNotifications(SITE, CURRENT_USER)

        then:
        1 * notificationDao.findByUser(SITE, 7L, false, true, false) >> [[id: 'n-1', read_b: 0]]
        0 * notificationDao._
        notifications*.id == ['n-1']
        notifications*.read == [false]
    }

    def 'marking notifications as read marks each one once and returns the unread count'() {
        given:
        notificationDao.findById(SITE, 7L, _) >> { args -> [id: args[2]] }

        when:
        def result = service.markRead(SITE, CURRENT_USER, ['n-1', 'n-2', 'n-1'])

        then:
        1 * notificationDao.markReadByIds(SITE, 7L, ['n-1', 'n-2'])
        1 * notificationDao.countUnread(SITE, 7L) >> 3
        result == [unreadCount: 3]
    }

    def 'marking a list with an unknown or foreign ID fails with NOTIFICATION_NOT_FOUND and marks nothing'() {
        given:
        notificationDao.findById(SITE, 7L, 'n-1') >> [id: 'n-1']
        notificationDao.findById(SITE, 7L, 'other') >> null

        when:
        service.markRead(SITE, CURRENT_USER, ['n-1', 'other'])

        then:
        def e = thrown(NotFoundException)
        e.status == 404
        e.code == 'NOTIFICATION_NOT_FOUND'
        e.params == [notificationId: 'other']
        0 * notificationDao.markReadByIds(*_)
    }

    def 'changing a notification the user does not have fails with NOTIFICATION_NOT_FOUND and changes nothing'() {
        given:
        notificationDao.findById(SITE, 7L, 'other') >> null

        when:
        call(service)

        then:
        def e = thrown(NotFoundException)
        e.status == 404
        e.code == 'NOTIFICATION_NOT_FOUND'
        e.params == [notificationId: 'other']
        0 * notificationDao.setResolved(*_)
        0 * notificationDao.setArchived(*_)

        where:
        call << [
            { NotificationService s -> s.resolveNotification(SITE, CURRENT_USER, 'other', true) },
            { NotificationService s -> s.archiveNotification(SITE, CURRENT_USER, 'other', true) }
        ]
    }

    def 'preferences are saved with delivery mode #saved for #given'() {
        when:
        service.savePreferences(SITE, CURRENT_USER, given, null, true)

        then:
        1 * preferenceDao.save(SITE, 7L, saved, null, true) >> [delivery_mode: saved, email_enabled: 1]

        where:
        given           || saved
        null            || 'immediate'
        ' '             || 'immediate'
        'immediate'     || 'immediate'
        'daily_summary' || 'daily_summary'
    }

    def 'an unknown delivery mode #mode is rejected with INVALID_PARAMETER and nothing is saved'() {
        when:
        service.savePreferences(SITE, CURRENT_USER, mode, null, true)

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'deliveryMode']
        0 * preferenceDao.save(*_)

        where:
        mode << ['weekly', 'IMMEDIATE']
    }
}
