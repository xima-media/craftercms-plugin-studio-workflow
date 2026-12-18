package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Requires
import spock.lang.Shared

class NotificationApiSpec extends ApiSpecification {

    @Shared
    Map originalPreferences

    @Shared
    String packageId

    def setupSpec() {
        def workflow = fixtures.createWorkflow([[key: 'draft']])
        packageId = fixtures.createPackage(workflow.stepIds.draft)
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

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'a mentioned author gets the notification listed and counted as unread'() {
        given:
        def unreadBefore = authorUnreadCount()
        def notificationId = fixtures.notifyAuthor(packageId)

        when:
        def unreadAfter = authorUnreadCount()

        then:
        unreadAfter == unreadBefore + 1

        when:
        def list = authorApi.get('notification/list')

        then:
        list.success
        list.result.notifications*.id.contains(notificationId)
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'the notification of a mentioned author is not listed for the user who mentioned them'() {
        given:
        def notificationId = fixtures.notifyAuthor(packageId)

        when:
        def list = api.get('notification/list', [includeArchived: 'true', markDisplayedAsRead: 'false'])

        then:
        list.success
        !list.result.notifications*.id.contains(notificationId)
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'a single notification is marked as read'() {
        given:
        def notificationId = fixtures.notifyAuthor(packageId)

        when:
        def response = authorApi.get('notification/mark-read', [notificationId: notificationId, read: 'true'])

        then:
        response.success
        response.result.read == true
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'marking all notifications as read leaves none unread'() {
        given:
        fixtures.notifyAuthor(packageId)

        when:
        def response = authorApi.get('notification/mark-read', [markAll: 'true', read: 'true'])

        then:
        response.success
        authorUnreadCount() == 0
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'a notification is resolved, reopened and archived'() {
        given:
        def notificationId = fixtures.notifyAuthor(packageId)

        expect:
        resolve(notificationId, true).result.resolved == true
        resolve(notificationId, false).result.resolved == false

        when:
        def archive = authorApi.get('notification/archive', [notificationId: notificationId, archived: 'true'])

        then:
        archive.success
        !authorApi.get('notification/list').result.notifications*.id.contains(notificationId)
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

    private ApiResponse resolve(String notificationId, boolean resolved) {
        return authorApi.get('notification/resolve',
            [notificationId: notificationId, resolved: String.valueOf(resolved)])
    }

    private int authorUnreadCount() {
        return authorApi.get('notification/unread-count').result.unreadCount as int
    }
}
