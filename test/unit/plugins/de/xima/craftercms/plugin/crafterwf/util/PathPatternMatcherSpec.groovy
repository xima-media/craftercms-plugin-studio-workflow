package plugins.de.xima.craftercms.plugin.crafterwf.util

import spock.lang.PendingFeature
import spock.lang.Specification

class PathPatternMatcherSpec extends Specification {

    def 'pattern #pattern matches #path: #expected'() {
        expect:
        PathPatternMatcher.matches(path, pattern) == expected

        where:
        pattern                      | path                                 || expected
        '*'                          | '/site/website/a/index.xml'          || true
        '**'                         | '/site/website/a/index.xml'          || true
        '/*'                         | '/site/website/a/index.xml'          || true
        '/site/website/**'           | '/site/website'                      || true
        '/site/website/**'           | '/site/website/a/b/index.xml'        || true
        '/site/website/**'           | '/site/websites/index.xml'           || false
        '/site/website/*'            | '/site/website/a/index.xml'          || false
        '/site/*/index.xml'          | '/site/website/index.xml'            || true
        '/site/*/index.xml'          | '/site/website/a/index.xml'          || false
        '/site/**/index.xml'         | '/site/website/a/index.xml'          || true
        '/site/website/*.xml'        | '/site/website/indexXxml'            || false
        '/site/website'              | '/site/website'                      || true
        '/site/website'              | '/site/website/a/index.xml'          || true
        '/site/website'              | '/site/websites/index.xml'           || false
        'site/website'               | '/site/website/index.xml'            || true
        ''                           | '/site/website/index.xml'            || false
        null                         | '/site/website/index.xml'            || false
        '/site/**'                   | null                                 || false
    }

    @PendingFeature(reason = 'the prefix of a pattern ending in /* keeps its trailing slash, so no path ever matches')
    def 'single-level pattern #pattern matches #path: #expected'() {
        expect:
        PathPatternMatcher.matches(path, pattern) == expected

        where:
        pattern                | path                          || expected
        '/site/website/*'      | '/site/website'               || true
        '/site/website/*'      | '/site/website/index.xml'     || true
    }

    def 'matchesAny normalizes the path and matches if any pattern does'() {
        expect:
        PathPatternMatcher.matchesAny('site/website/index.xml', ['/static-assets/**', '/site/website/**'])
        !PathPatternMatcher.matchesAny('/site/components/c.xml', ['/static-assets/**', '/site/website/**'])
    }

    def 'matchesAny is false without a path or without patterns'() {
        expect:
        !PathPatternMatcher.matchesAny(path, patterns)

        where:
        path                | patterns
        null                | ['*']
        '  '                | ['*']
        '/site/a.xml'       | []
        '/site/a.xml'       | null
    }

    def 'normalizePath trims and adds a leading slash'() {
        expect:
        PathPatternMatcher.normalizePath(path) == expected

        where:
        path              || expected
        ' site/a.xml '    || '/site/a.xml'
        '/site/a.xml'     || '/site/a.xml'
        null              || '/'
    }
}
