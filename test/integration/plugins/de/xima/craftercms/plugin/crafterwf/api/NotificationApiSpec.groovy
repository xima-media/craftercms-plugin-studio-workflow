package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Requires
import spock.lang.Shared

class NotificationApiSpec extends ApiSpecification {

    static final String UNKNOWN = '00000000-0000-0000-0000-000000000000'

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
        TestFixtures.require(api.postJson('notification/preferences/save', [
            deliveryMode: originalPreferences.deliveryMode,
            summaryTime : originalPreferences.summaryTime,
            emailEnabled: originalPreferences.emailEnabled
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
    def 'listing notifications leaves an unread one unread'() {
        given:
        def notificationId = fixtures.notifyAuthor(packageId)

        when:
        def list = authorApi.get('notification/list')

        then:
        list.success
        list.result.notifications.find { it.id == notificationId }.read == false
        authorApi.get('notification/list').result.notifications.find { it.id == notificationId }.read == false
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'the notification of a mentioned author is not listed for the user who mentioned them'() {
        given:
        def notificationId = fixtures.notifyAuthor(packageId)

        when:
        def list = api.get('notification/list', [includeArchived: 'true'])

        then:
        list.success
        !list.result.notifications*.id.contains(notificationId)
    }

    def 'the unread count is a number'() {
        when:
        def response = api.get('notification/unread-count')

        then:
        response.success
        response.result.unreadCount instanceof Number
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'two notifications are marked as read and the remaining unread count is returned'() {
        given:
        def first = fixtures.notifyAuthor(packageId)
        def second = fixtures.notifyAuthor(packageId)

        when:
        def response = authorApi.postJson('notification/mark-read', [notificationIds: [first, second, first]])

        then:
        response.success
        response.result.unreadCount == authorUnreadCount()
        def listed = authorApi.get('notification/list').result.notifications.findAll { it.id in [first, second] }
        listed*.read == [true, true]
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'marking another user\'s notification is answered with 404 NOTIFICATION_NOT_FOUND and changes nothing'() {
        given:
        def notificationId = fixtures.notifyAuthor(packageId)

        when:
        def response = api.postJson('notification/mark-read', [notificationIds: [notificationId]])

        then:
        response.status == 404
        response.error.code == 'NOTIFICATION_NOT_FOUND'
        response.error.params == [notificationId: notificationId]
        authorApi.get('notification/list').result.notifications.find { it.id == notificationId }.read == false
    }

    def 'marking an unknown notification is answered with 404 NOTIFICATION_NOT_FOUND'() {
        when:
        def response = api.postJson('notification/mark-read', [notificationIds: [UNKNOWN]])

        then:
        response.status == 404
        response.error.code == 'NOTIFICATION_NOT_FOUND'
        response.error.params == [notificationId: UNKNOWN]
    }

    def 'marking #description is answered with 400 #code'() {
        when:
        def response = api.postJson('notification/mark-read', body)

        then:
        response.status == 400
        response.error.code == code
        response.error.params == [name: 'notificationIds']

        where:
        description                   | body                          | code
        'without notificationIds'     | [:]                           | 'MISSING_PARAMETER'
        'an empty list'               | [notificationIds: []]         | 'MISSING_PARAMETER'
        'a blank entry'               | [notificationIds: [' ']]      | 'INVALID_PARAMETER'
        'notificationIds as text'     | [notificationIds: UNKNOWN]    | 'INVALID_PARAMETER'
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'a notification is resolved, reopened, archived and restored'() {
        given:
        def notificationId = fixtures.notifyAuthor(packageId)

        expect:
        resolve(notificationId, true).result.resolved == true
        resolve(notificationId, false).result.resolved == false

        when:
        def archive = authorApi.postJson('notification/archive', [notificationId: notificationId, archived: true])

        then:
        archive.success
        archive.result.archived == true
        !authorApi.get('notification/list').result.notifications*.id.contains(notificationId)

        when:
        def restore = authorApi.postJson('notification/archive', [notificationId: notificationId, archived: false])

        then:
        restore.success
        authorApi.get('notification/list').result.notifications*.id.contains(notificationId)
    }

    def '#endpoint for an unknown notification is answered with 404 NOTIFICATION_NOT_FOUND'() {
        when:
        def response = api.postJson(endpoint, [notificationId: UNKNOWN, (flag): true])

        then:
        response.status == 404
        response.error.code == 'NOTIFICATION_NOT_FOUND'
        response.error.params == [notificationId: UNKNOWN]

        where:
        endpoint               | flag
        'notification/resolve' | 'resolved'
        'notification/archive' | 'archived'
    }

    def 'notification/#action #description is answered with 400 #code'() {
        when:
        def response = api.postJson("notification/${action}", body)

        then:
        response.status == 400
        response.error.code == code
        response.error.params == [name: param]

        where:
        action    | description             | body                                        | code                | param
        'resolve' | 'without id'            | [resolved: true]                            | 'MISSING_PARAMETER' | 'notificationId'
        'archive' | 'without id'            | [archived: true]                            | 'MISSING_PARAMETER' | 'notificationId'
        'resolve' | 'without resolved'      | [notificationId: UNKNOWN]                   | 'MISSING_PARAMETER' | 'resolved'
        'archive' | 'without archived'      | [notificationId: UNKNOWN]                   | 'MISSING_PARAMETER' | 'archived'
        'archive' | 'with archived as text' | [notificationId: UNKNOWN, archived: 'true'] | 'INVALID_PARAMETER' | 'archived'
    }

    def 'preferences are saved and read back'() {
        when:
        def save = api.postJson('notification/preferences/save', [deliveryMode: 'immediate', emailEnabled: false])

        then:
        save.success
        save.result.deliveryMode == 'immediate'
        save.result.emailEnabled == false

        when:
        def read = api.get('notification/preferences/get')

        then:
        read.success
        read.result.deliveryMode == 'immediate'
        read.result.emailEnabled == false
    }

    def 'preferences without delivery mode are saved as immediate'() {
        when:
        def save = api.postJson('notification/preferences/save', [summaryTime: '09:00', emailEnabled: true])

        then:
        save.success
        save.result.deliveryMode == 'immediate'
        save.result.summaryTime == '09:00'
        save.result.emailEnabled == true
    }

    def 'saving preferences #description is answered with 400 #code'() {
        when:
        def response = body instanceof String ? api.postRaw('notification/preferences/save', body) :
            api.postJson('notification/preferences/save', body as Map)

        then:
        response.status == 400
        response.error.code == code
        response.error.params == [name: param]

        where:
        description                  | body                                             | code                | param
        'with an unknown mode'       | [deliveryMode: 'weekly', emailEnabled: true]     | 'INVALID_PARAMETER' | 'deliveryMode'
        'without emailEnabled'       | [deliveryMode: 'immediate']                      | 'MISSING_PARAMETER' | 'emailEnabled'
        'with emailEnabled as text'  | [deliveryMode: 'immediate', emailEnabled: 'no']  | 'INVALID_PARAMETER' | 'emailEnabled'
        'with a broken body'         | '{"emailEnabled": '                              | 'INVALID_PARAMETER' | 'body'
    }

    private ApiResponse resolve(String notificationId, boolean resolved) {
        return authorApi.postJson('notification/resolve', [notificationId: notificationId, resolved: resolved])
    }

    private int authorUnreadCount() {
        return authorApi.get('notification/unread-count').result.unreadCount as int
    }
}
