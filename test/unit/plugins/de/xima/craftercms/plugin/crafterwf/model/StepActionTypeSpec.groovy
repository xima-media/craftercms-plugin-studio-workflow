package plugins.de.xima.craftercms.plugin.crafterwf.model

import spock.lang.Specification

class StepActionTypeSpec extends Specification {

    def 'normalizes #value to #expected'() {
        expect:
        StepActionType.normalize(value) == expected

        where:
        value                     || expected
        'publish_live'            || 'publish_live'
        ' publish_staging '       || 'publish_staging'
        'remove_package'          || 'remove_package'
        'none'                    || null
        'request_publish_live'    || null
        'PUBLISH_LIVE'            || null
        'null'                    || null
        ''                        || null
        null                      || null
    }

    def 'classifies #actionType as publish #publish and remove #remove'() {
        expect:
        StepActionType.isPublishAction(actionType) == publish
        StepActionType.isRemoveAction(actionType) == remove

        where:
        actionType                || publish | remove
        'publish_live'            || true    | false
        'publish_staging'         || true    | false
        'remove_package'          || false   | true
        'none'                    || false   | false
        'request_publish_live'    || false   | false
        null                      || false   | false
    }

    def 'only publish_staging requires staging'() {
        expect:
        StepActionType.requiresStaging('publish_staging')
        !StepActionType.requiresStaging('publish_live')
        !StepActionType.requiresStaging(null)
    }

    def 'labels #actionType as "#expected"'() {
        expect:
        StepActionType.displayLabel(actionType) == expected

        where:
        actionType           || expected
        'publish_staging'    || 'Publish to staging'
        'publish_live'       || 'Publish to live'
        'remove_package'     || 'Remove package'
        'custom'             || 'custom'
        null                 || 'Step action'
    }
}
