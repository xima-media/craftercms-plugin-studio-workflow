package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Requires
import spock.lang.Shared

class CommentApiSpec extends ApiSpecification {

    static final String UNKNOWN = '00000000-0000-0000-0000-000000000000'
    static final String PACKAGE = 'workflow_package'

    @Shared
    String packageId

    def setupSpec() {
        def workflow = fixtures.createWorkflow([[key: 'draft']])
        packageId = fixtures.createPackage(workflow.stepIds.draft)
    }

    def 'a comment on #targetType is listed for its target'() {
        given:
        def targetId = targetType == 'content' ? TestFixtures.CONTENT_PATH : packageId
        def commentId = fixtures.createComment(targetType, targetId)

        when:
        def response = api.get('comment/list', [targetType: targetType, targetId: targetId])

        then:
        response.success
        response.result.comments*.id.contains(commentId)

        where:
        targetType << ['workflow_package', 'content']
    }

    def 'listing comments #description is answered with 400 #code'() {
        when:
        def response = api.get('comment/list', query)

        then:
        response.status == 400
        response.error.code == code
        response.error.params == [name: param]

        where:
        description                 | query                                     | code                | param
        'of an unknown target type' | [targetType: 'folder', targetId: '/site'] | 'INVALID_PARAMETER' | 'targetType'
        'without target type'       | [targetId: '/site']                       | 'MISSING_PARAMETER' | 'targetType'
        'without target id'         | [targetType: PACKAGE]                     | 'MISSING_PARAMETER' | 'targetId'
    }

    def 'listing the comments of an unknown package is answered with 404 PACKAGE_NOT_FOUND'() {
        when:
        def response = api.get('comment/list', [targetType: PACKAGE, targetId: UNKNOWN])

        then:
        response.status == 404
        response.error.code == 'PACKAGE_NOT_FOUND'
        response.error.params == [workflowPackageId: UNKNOWN]
    }

    def 'a comment is created with a JSON body and returned'() {
        when:
        def response = api.postJson('comment/create', [
            targetType: 'workflow_package',
            targetId  : packageId,
            body      : "  ${fixtures.prefix} created  "
        ])
        fixtures.archiveOnCleanup(response.result?.id as String)

        then:
        response.success
        response.result.id
        response.result.targetType == 'workflow_package'
        response.result.targetId == packageId
        response.result.body == "${fixtures.prefix} created"
        response.result.resolved == false
        response.result.archived == false
        response.result.author.username == api.currentUser().username
        response.result.authorId == api.currentUserId()
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'an author without read_users sees first and last name of a comment author and no email'() {
        given:
        def admin = api.currentUser()
        def commentId = fixtures.createComment(PACKAGE, packageId)

        when:
        def response = authorApi.get('comment/list', [targetType: PACKAGE, targetId: packageId])

        then:
        response.success
        response.result.comments.find { it.id == commentId }.author == [
            username: admin.username, firstName: admin.firstName ?: null, lastName: admin.lastName ?: null
        ]
        !admin.email || !response.text.contains(admin.email as String)
    }

    def 'creating a comment #description is answered with #status #code'() {
        when:
        def response = body instanceof String ? api.postRaw('comment/create', body) :
            api.postJson('comment/create', [targetType: PACKAGE, targetId: packageId, body: 'text'] + body)

        then:
        response.status == status
        response.error.code == code
        response.error.params == expectedParams

        where:
        description                 | body                        | status | code                | expectedParams
        'with a blank text'         | [body: '   ']               | 400    | 'MISSING_PARAMETER' | [name: 'body']
        'without target id'         | [targetId: null]            | 400    | 'MISSING_PARAMETER' | [name: 'targetId']
        'with an invalid mention'   | [mentionedUserIds: ['abc']] | 400    | 'INVALID_PARAMETER' | [name: 'mentionedUserIds']
        'with mentions as text'     | [mentionedUserIds: '1,2']   | 400    | 'INVALID_PARAMETER' | [name: 'mentionedUserIds']
        'of an unknown target type' | [targetType: 'folder']      | 400    | 'INVALID_PARAMETER' | [name: 'targetType']
        'on an unknown package'     | [targetId: UNKNOWN]         | 404    | 'PACKAGE_NOT_FOUND' | [workflowPackageId: UNKNOWN]
        'with a broken body'        | '{"targetType": '           | 400    | 'INVALID_PARAMETER' | [name: 'body']
    }

    def 'a comment is resolved and reopened'() {
        given:
        def commentId = fixtures.createComment('workflow_package', packageId)

        when:
        def resolve = api.postJson('comment/resolve', [commentId: commentId, resolved: true])

        then:
        resolve.success
        resolve.result.id == commentId
        resolve.result.resolved == true

        when:
        def reopen = api.postJson('comment/resolve', [commentId: commentId, resolved: false])

        then:
        reopen.success
        reopen.result.resolved == false
    }

    def 'an archived comment is hidden from the list until it is restored'() {
        given:
        def commentId = fixtures.createComment('workflow_package', packageId)

        when:
        def archive = api.postJson('comment/archive', [commentId: commentId, archived: true])

        then:
        archive.success
        archive.result.archived == true
        !listedCommentIds().contains(commentId)

        when:
        def restore = api.postJson('comment/archive', [commentId: commentId, archived: false])

        then:
        restore.success
        listedCommentIds().contains(commentId)
    }

    def '#endpoint for an unknown comment is answered with 404 COMMENT_NOT_FOUND'() {
        when:
        def response = api.postJson(endpoint, [commentId: UNKNOWN, (flag): true])

        then:
        response.status == 404
        response.error.code == 'COMMENT_NOT_FOUND'
        response.error.params == [commentId: UNKNOWN]

        where:
        endpoint          | flag
        'comment/resolve' | 'resolved'
        'comment/archive' | 'archived'
    }

    def '#endpoint #description is answered with 400 #code'() {
        when:
        def response = api.postJson(endpoint, body)

        then:
        response.status == 400
        response.error.code == code
        response.error.params == [name: param]

        where:
        endpoint          | description             | body                                   | code                | param
        'comment/resolve' | 'without comment id'    | [resolved: true]                       | 'MISSING_PARAMETER' | 'commentId'
        'comment/archive' | 'without comment id'    | [archived: true]                       | 'MISSING_PARAMETER' | 'commentId'
        'comment/resolve' | 'without resolved'      | [commentId: UNKNOWN]                   | 'MISSING_PARAMETER' | 'resolved'
        'comment/archive' | 'without archived'      | [commentId: UNKNOWN]                   | 'MISSING_PARAMETER' | 'archived'
        'comment/resolve' | 'with resolved as text' | [commentId: UNKNOWN, resolved: 'true'] | 'INVALID_PARAMETER' | 'resolved'
        'comment/archive' | 'with archived as text' | [commentId: UNKNOWN, archived: 'true'] | 'INVALID_PARAMETER' | 'archived'
    }

    def 'the comments of a content item and its packages are listed together'() {
        given:
        def contentCommentId = fixtures.createComment('content', TestFixtures.CONTENT_PATH)

        when:
        def response = api.get('workflow-package/packages-by-content', [contentPath: TestFixtures.CONTENT_PATH])

        then:
        response.success
        response.result.contentPath == TestFixtures.CONTENT_PATH
        response.result.contentComments*.id.contains(contentCommentId)
        response.result.packages instanceof List
    }

    def 'listing the packages of content without a path is answered with 400 MISSING_PARAMETER'() {
        when:
        def response = api.get('workflow-package/packages-by-content', [:])

        then:
        response.status == 400
        response.error.code == 'MISSING_PARAMETER'
        response.error.params == [name: 'contentPath']
    }

    private List listedCommentIds() {
        return api.get('comment/list', [targetType: 'workflow_package', targetId: packageId]).result.comments*.id
    }
}
