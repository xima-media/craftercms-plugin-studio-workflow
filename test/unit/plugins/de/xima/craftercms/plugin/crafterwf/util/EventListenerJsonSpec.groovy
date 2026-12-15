package plugins.de.xima.craftercms.plugin.crafterwf.util

import spock.lang.PendingFeature
import spock.lang.Specification

class EventListenerJsonSpec extends Specification {

    static final List<Map> STEPS = [[id: 'draft'], [id: 'review']]
    static final String PREFIX_REQUIRED = 'packageNamePrefix is required'
    static final String STEP_UNKNOWN = 'stepId must reference a workflow step'
    static final String REGEX_INVALID = 'pathRegex is not a valid regular expression'

    def 'normalizeListeners ignores input that is no list and items that are no map'() {
        expect:
        EventListenerJson.normalizeListeners(raw, STEPS, 'createListeners') == expected

        where:
        raw                                                     || expected
        null                                                    || []
        [packageNamePrefix: 'News', stepId: 'draft']            || []
        ['text', 42]                                            || []
    }

    def 'normalizeListeners trims the fields and numbers listeners without id by their position'() {
        given:
        def raw = [
            'skipped',
            [contentType: ' /page/entry ', pathRegex: ' /site/website/.* ', packageNamePrefix: ' News ', stepId: ' draft ']
        ]

        expect:
        EventListenerJson.normalizeListeners(raw, STEPS, 'createListeners') == [[
            id               : 'listener-2',
            contentType      : '/page/entry',
            pathRegex        : '/site/website/.*',
            packageNamePrefix: 'News',
            stepId           : 'draft'
        ]]
    }

    def 'normalizeListeners makes a duplicate id unique'() {
        given:
        def raw = (1..2).collect { [id: 'news', packageNamePrefix: 'News', stepId: 'draft'] }

        expect:
        EventListenerJson.normalizeListeners(raw, STEPS, 'createListeners')*.id == ['news', 'news-2']
    }

    @PendingFeature(reason = 'the generated id is kept as GString, so the set of used ids never finds it again')
    def 'normalizeListeners makes every further duplicate id unique'() {
        given:
        def raw = (1..3).collect { [id: 'news', packageNamePrefix: 'News', stepId: 'draft'] }

        expect:
        EventListenerJson.normalizeListeners(raw, STEPS, 'createListeners')*.id == ['news', 'news-2', 'news-3']
    }

    def 'normalizeListeners rejects a listener whose #problem'() {
        when:
        EventListenerJson.normalizeListeners([[packageNamePrefix: 'News', stepId: 'draft'], item], STEPS, 'editListeners')

        then:
        def e = thrown(IllegalArgumentException)
        e.message == "editListeners[1]: ${message}"

        where:
        problem                  | item                                                      || message
        'prefix is missing'      | [packageNamePrefix: ' ', stepId: 'draft']                 || PREFIX_REQUIRED
        'step is missing'        | [packageNamePrefix: 'News']                               || STEP_UNKNOWN
        'step is unknown'        | [packageNamePrefix: 'News', stepId: 'publish']            || STEP_UNKNOWN
        'regex does not compile' | [packageNamePrefix: 'P', stepId: 'draft', pathRegex: '('] || REGEX_INVALID
    }

    def 'toListenerDtos fills missing text fields with empty strings and drops items that are no map'() {
        expect:
        EventListenerJson.toListenerDtos([[id: 'a', stepId: 'draft'], 'text']) == [[
            id               : 'a',
            contentType      : '',
            pathRegex        : '',
            packageNamePrefix: '',
            stepId           : 'draft'
        ]]
        EventListenerJson.toListenerDtos(null) == []
    }

    def 'listener #listener matches type #contentType at #contentPath: #expected'() {
        expect:
        EventListenerJson.matchesListener(listener, contentType, contentPath) == expected

        where:
        listener                                              | contentType     | contentPath                  || expected
        null                                                  | '/page/entry'   | '/site/website/index.xml'    || false
        [stepId: 'draft']                                     | null            | '/site/website/index.xml'    || true
        [contentType: '*']                                    | null            | '/site/website/index.xml'    || true
        [contentType: '/page/entry']                          | '/page/entry'   | '/site/website/index.xml'    || true
        [contentType: 'entry']                                | '/page/entry'   | '/site/website/index.xml'    || true
        [contentType: '/page/entry']                          | '/page/news'    | '/site/website/index.xml'    || false
        [contentType: '/page/entry']                          | null            | '/site/website/index.xml'    || false
        [pathRegex: '/site/website/news/.*']                  | '/page/entry'   | '/site/website/news/a.xml'   || true
        [pathRegex: '/site/website/news/.*']                  | '/page/entry'   | '/site/website/index.xml'    || false
    }
}
