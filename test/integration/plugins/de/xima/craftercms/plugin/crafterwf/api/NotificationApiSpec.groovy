package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Shared

class NotificationApiSpec extends ApiSpecification {

    @Shared
    Map originalPreferences

    def setupSpec() {
        originalPreferences = TestFixtures.require(api.get('notification/preferences/get'), 'read preferences').result
    }

    def cleanupSpec() {
        if (originalPreferences == null) {
            return
        }
        // The preferences belong to the user of the API token, the specs must leave them as they found them.
        TestFixtures.require(api.get('notification/preferences/save', [
            deliveryMode: originalPreferences.deliveryMode,
            summaryTime : originalPreferences.summaryTime ?: '',
            emailEnabled: String.valueOf(originalPreferences.emailEnabled)
        ]), 'restore preferences')
    }

    def 'a created notification is listed and counted as unread'() {
        given:
        def unreadBefore = unreadCount()
        def notificationId = fixtures.createNotification()

        when:
        def unreadAfter = unreadCount()

        then:
        unreadAfter == unreadBefore + 1

        when:
        def list = api.get('notification/list')

        then:
        list.success
        list.result.notifications*.id.contains(notificationId)
    }

    def 'a single notification is marked as read'() {
        given:
        def notificationId = fixtures.createNotification()

        when:
        def response = api.get('notification/mark-read', [notificationId: notificationId, read: 'true'])

        then:
        response.success
        response.result.read == true
    }

    def 'marking all notifications as read leaves none unread'() {
        given:
        fixtures.createNotification()

        when:
        def response = api.get('notification/mark-read', [markAll: 'true', read: 'true'])

        then:
        response.success
        unreadCount() == 0
    }

    def 'a notification is resolved, reopened and archived'() {
        given:
        def notificationId = fixtures.createNotification()

        expect:
        api.get('notification/resolve', [notificationId: notificationId, resolved: 'true']).result.resolved == true
        api.get('notification/resolve', [notificationId: notificationId, resolved: 'false']).result.resolved == false

        when:
        def archive = api.get('notification/archive', [notificationId: notificationId, archived: 'true'])

        then:
        archive.success
        !api.get('notification/list').result.notifications*.id.contains(notificationId)
    }

    def 'preferences saved with GET are read back'() {
        when:
        def save = api.get('notification/preferences/save', [deliveryMode: 'immediate', summaryTime: '', emailEnabled: 'false'])

        then:
        save.success
        save.result.emailEnabled == false
        api.get('notification/preferences/get').result.emailEnabled == false
    }

    def 'preferences saved with POST are read back'() {
        when:
        def save = api.postJson('notification/preferences/save',
            [siteId: api.siteId, deliveryMode: 'immediate', summaryTime: '', emailEnabled: true])

        then:
        save.success
        save.result.emailEnabled == true
        api.get('notification/preferences/get').result.emailEnabled == true
    }

    def 'preferences without emailEnabled are rejected'() {
        expect:
        !api.postJson('notification/preferences/save', [siteId: api.siteId, deliveryMode: 'immediate']).success
    }

    private int unreadCount() {
        return api.get('notification/unread-count').result.unreadCount as int
    }
}
