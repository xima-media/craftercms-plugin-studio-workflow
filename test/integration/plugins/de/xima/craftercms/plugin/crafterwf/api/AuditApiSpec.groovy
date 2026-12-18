package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Shared

import java.time.Instant
import java.time.ZoneOffset

class AuditApiSpec extends ApiSpecification {

    @Shared
    String packageId

    @Shared
    Instant secondEntryOn

    def setupSpec() {
        def workflow = fixtures.createWorkflow([[key: 'draft']])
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

    private ApiResponse listForPackage(Map params) {
        return api.get('audit/list', [targetType: 'package', targetId: packageId] + params)
    }
}
