package plugins.de.xima.craftercms.plugin.crafterwf.util

import spock.lang.Specification

class PathRegexMatcherSpec extends Specification {

    def 'regex #regex matches #path: #expected'() {
        expect:
        PathRegexMatcher.matches(path, regex) == expected

        where:
        regex                        | path                          || expected
        '/site/website/.*\\.xml'     | '/site/website/a/index.xml'   || true
        '/site/website/.*\\.xml'     | 'site/website/a/index.xml'    || true
        'site'                       | '/site/website/index.xml'     || false
        '/site/components/.*'        | '/site/website/index.xml'     || false
        '('                          | '/site/website/index.xml'     || false
        '  '                         | '/site/website/index.xml'     || false
        '.*'                         | '  '                          || false
    }

    def 'isValidPattern accepts an empty pattern and rejects broken syntax'() {
        expect:
        PathRegexMatcher.isValidPattern(regex) == expected

        where:
        regex          || expected
        null           || true
        ''             || true
        '/site/.*'     || true
        '('            || false
        '[a-'          || false
    }
}
