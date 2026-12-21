package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Requires
import spock.lang.Shared

import java.time.Instant
import java.time.ZoneOffset

class AuditApiSpec extends ApiSpecification {

    @Shared
    String packageId

    @Shared
    Instant secondEntryOn

    @Shared
    String draftStepId

    def setupSpec() {
        def workflow = fixtures.createWorkflow([[key: 'draft']])
        draftStepId = workflow.stepIds.draft
        packageId = fixtures.createPackage(workflow.stepIds.draft)
        // Audit timestamps have whole seconds, the pause puts the later entries into a later second.
        sleep(1100)
        2.times { n ->
            TestFixtures.require(api.postJson('workflow-package/update-title',
                [workflowPackageId: packageId, title: "${fixtures.prefix} audit ${n}"]), 'update title')
        }
        def entries = listForPackage([:]).result.entries
        secondEntryOn = Instant.parse(entries.min { it.createdOn }.createdOn as String).plusSeconds(1)
    }

    def 'the audit log lists the entries of a package page by page'() {
        when:
        def all = listForPackage([:])
        def secondPage = listForPackage([page: '2', pageSize: '2'])

        then:
        all.success
        all.result.keySet() == ['entries', 'total', 'page', 'pageSize', 'totalPages', 'hasNextPage', 'hasPreviousPage'] as Set
        all.result.total == 3
        all.result.pageSize == 50
        secondPage.result.entries.size() == 1
        secondPage.result.totalPages == 2
        !secondPage.result.hasNextPage
        secondPage.result.hasPreviousPage
    }

    def 'every entry carries its user as a person and its user ID'() {
        given:
        def admin = api.currentUser()

        when:
        def entries = listForPackage([:]).result.entries

        then:
        entries.size() == 3
        entries.every {
            it.user == [username: admin.username, firstName: admin.firstName ?: null, lastName: admin.lastName ?: null] &&
                it.userId == admin.id
        }
    }

    def 'filtering by username still takes the username'() {
        when:
        def response = listForPackage([username: api.currentUser().username as String])

        then:
        response.status == 200
        response.result.total == 3
    }

    def 'the largest page answers with an empty page'() {
        when:
        def response = listForPackage([page: String.valueOf(Integer.MAX_VALUE)])

        then:
        response.status == 200
        response.result.page == Integer.MAX_VALUE
        response.result.entries == []
        response.result.total == 3
        !response.result.hasNextPage
    }

    def 'the entries are sorted by note #sortOrder'() {
        when:
        def notes = listForPackage([sortBy: 'note', sortOrder: sortOrder]).result.entries*.note

        then:
        notes.size() == 3
        notes.unique(false).size() == 3
        notes == (sortOrder == 'asc' ? notes.sort(false) : notes.sort(false).reverse())

        where:
        sortOrder << ['asc', 'desc']
    }

    def 'sorting by #sortBy is accepted'() {
        when:
        def response = listForPackage([sortBy: sortBy])

        then:
        response.status == 200
        response.result.total == 3

        where:
        sortBy << ['createdOn', 'username', 'operation', 'note']
    }

    @Requires(value = { ApiSpecification.hasAuthorToken() }, reason = 'needs CRAFTER_API_TOKEN_AUTHOR')
    def 'sorting by user #sortOrder follows the display name across pages'() {
        given:
        def userPackageId = fixtures.createPackage(draftStepId, 'user sort')
        TestFixtures.require(authorApi.postJson('workflow-package/update-title',
            [workflowPackageId: userPackageId, title: "${fixtures.prefix} user sort by author"]), 'update title as author')
        def ascending = [api.currentUser(), authorApi.currentUser()].sort(false) { a, b ->
            String.CASE_INSENSITIVE_ORDER.compare(displayName(a), displayName(b)) ?: a.username <=> b.username
        }*.username
        def expected = sortOrder == 'asc' ? ascending : ascending.reverse()

        when:
        def pages = ['1', '2'].collect { page ->
            api.get('audit/list', [targetType: 'package', targetId: userPackageId, sortBy: 'username',
                                   sortOrder: sortOrder, page: page, pageSize: '1']).result
        }

        then:
        pages*.total == [2, 2]
        pages.collect { it.entries[0].user.username } == expected

        where:
        sortOrder << ['asc', 'desc']
    }

    def 'operation and target type filter by their known values'() {
        expect:
        listForPackage([operation: 'package_created']).result.total == 1
        listForPackage([operation: 'package_removed']).result.total == 0
        api.get('audit/list', [targetType: 'workflow', targetId: packageId]).result.total == 0
    }

    def 'from #description selects the same entries as the instant in UTC'() {
        when:
        def total = listForPackage([from: from(secondEntryOn)]).result.total

        then:
        total == 2
        total == listForPackage([from: secondEntryOn.toString()]).result.total

        where:
        description           | from
        'with an offset'      | { Instant instant -> instant.atOffset(ZoneOffset.ofHours(1)).toString() }
        'without a zone'      | { Instant instant -> instant.toString() - 'Z' }
    }

    def 'from in the far future selects nothing'() {
        expect:
        listForPackage([from: '2999-01-01T00:00']).result.total == 0
    }

    def 'a search with #name #value is answered with 400 INVALID_PARAMETER and no entries'() {
        when:
        def response = listForPackage([(name): value])

        then:
        response.status == 400
        response.error.code == 'INVALID_PARAMETER'
        response.error.params == [name: name]
        response.result.entries == null

        where:
        name         | value
        'page'       | '0'
        'page'       | 'two'
        'pageSize'   | '500'
        'pageSize'   | '0'
        'sortBy'     | 'created_on'
        'sortOrder'  | 'up'
        'operation'  | 'package_exploded'
        'targetType' | 'comment'
        'from'       | 'gestern'
        'to'         | '2026-13-01'
    }

    private static String displayName(Map user) {
        return [user.firstName, user.lastName].findAll().join(' ') ?: user.username
    }

    private ApiResponse listForPackage(Map params) {
        return api.get('audit/list', [targetType: 'package', targetId: packageId] + params)
    }
}
