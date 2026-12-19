package plugins.de.xima.craftercms.plugin.crafterwf.service

import org.craftercms.studio.api.v2.service.publish.PublishService
import org.craftercms.studio.model.publish.PublishingTarget
import spock.lang.Specification

class PublishingEnvironmentSupportSpec extends Specification {

    def publishService = Stub(PublishService)
    def support = new PublishingEnvironmentSupport(publishService)

    def 'live and staging are the targets Studio offers, live first'() {
        given:
        publishService.getAvailablePublishingTargets('site') >> [target('live'), target('staging')]

        expect:
        support.resolvePublishingEnvironments('site') == [live: 'live', staging: 'staging', stagingEnabled: true]
    }

    def 'a site without staging has only live'() {
        given:
        publishService.getAvailablePublishingTargets('site') >> [target('live')]

        expect:
        support.resolvePublishingEnvironments('site') == [live: 'live', staging: null, stagingEnabled: false]
    }

    def 'targets Studio cannot name, #description, default to live without staging'() {
        given:
        publishService.getAvailablePublishingTargets('site') >> answer

        expect:
        support.resolvePublishingEnvironments('site') == [live: 'live', staging: null, stagingEnabled: false]

        where:
        description            | answer
        'denied to the user'   | { throw new IllegalStateException('publish or content_read required') }
        'an empty list'        | []
    }

    def 'the default offers only live as publishing target'() {
        given:
        publishService.getAvailablePublishingTargets(_) >> { throw new IllegalStateException('denied') }
        def adminService = new WorkflowAdminService(null, null, null, support)

        expect:
        adminService.getPublishingTargets('site') == [stagingEnabled: false, targets: ['live'], live: 'live', staging: null]
    }

    private static PublishingTarget target(String name) {
        def target = new PublishingTarget()
        target.name = name
        return target
    }
}
