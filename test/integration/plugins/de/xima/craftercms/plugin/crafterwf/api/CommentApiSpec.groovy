package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Shared

class CommentApiSpec extends ApiSpecification {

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

    def 'a comment is resolved and reopened'() {
        given:
        def commentId = fixtures.createComment('workflow_package', packageId)

        when:
        def resolve = api.get('comment/resolve', [commentId: commentId, resolved: 'true'])

        then:
        resolve.success
        resolve.result.resolved == true

        when:
        def reopen = api.get('comment/resolve', [commentId: commentId, resolved: 'false'])

        then:
        reopen.success
        reopen.result.resolved == false
    }

    def 'an archived comment is hidden from the list until it is restored'() {
        given:
        def commentId = fixtures.createComment('workflow_package', packageId)

        when:
        def archive = api.get('comment/archive', [commentId: commentId, archived: 'true'])

        then:
        archive.success
        !listedCommentIds().contains(commentId)

        when:
        def restore = api.get('comment/archive', [commentId: commentId, archived: 'false'])

        then:
        restore.success
        listedCommentIds().contains(commentId)
    }

    private List listedCommentIds() {
        return api.get('comment/list', [targetType: 'workflow_package', targetId: packageId]).result.comments*.id
    }
}
