package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Shared

class WorkflowBypassApiSpec extends ApiSpecification {

    @Shared
    String packageId

    def setupSpec() {
        def workflow = fixtures.createWorkflow([[key: 'publish', name: 'Guard publish', actionType: 'publish_live']])
        // Creating the package runs the publish action, which fails for lack of content and leaves the package in place.
        packageId = fixtures.createPackage(workflow.stepIds.publish, 'guard')
        TestFixtures.require(api.get('workflow-package/attach-content',
            [workflowPackageId: packageId, contentPath: TestFixtures.CONTENT_PATH]), 'attach content')
    }

    def 'submitting content of a package on its publish step is blocked'() {
        when:
        def response = api.get('workflow-bypass/check', [contentPaths: TestFixtures.CONTENT_PATH, action: 'request_publish'])

        then:
        response.success
        response.result.blocked == true
        with(response.result.violations.find { it.packageId == packageId }) {
            it.contentPath == TestFixtures.CONTENT_PATH
            it.currentStepName == 'Guard publish'
        }
    }

    def 'publishing content of a package on its publish step is no violation'() {
        when:
        def response = api.get('workflow-bypass/check', [contentPaths: TestFixtures.CONTENT_PATH, action: 'publish'])

        then:
        response.success
        response.result.violations instanceof List
        !response.result.violations*.packageId.contains(packageId)
    }
}
