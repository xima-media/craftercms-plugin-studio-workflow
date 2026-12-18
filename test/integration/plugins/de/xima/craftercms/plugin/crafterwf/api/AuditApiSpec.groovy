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
        def firstPage = listForPackage([page: '1', pageSize: '2'])

        then:
        all.success
        all.result.total == 3
        firstPage.result.total == 3
        firstPage.result.entries.size() == 2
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

    def 'an invalid from is rejected'() {
        expect:
        !listForPackage([from: 'tomorrow']).success
    }

    private ApiResponse listForPackage(Map params) {
        return api.get('audit/list', [targetType: 'package', targetId: packageId] + params)
    }
}
