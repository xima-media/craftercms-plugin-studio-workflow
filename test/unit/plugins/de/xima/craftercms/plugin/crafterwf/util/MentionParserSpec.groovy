package plugins.de.xima.craftercms.plugin.crafterwf.util

import spock.lang.Specification

class MentionParserSpec extends Specification {

    def 'extracts #expected from "#text"'() {
        expect:
        MentionParser.extractUsernames(text) == expected

        where:
        text                                     || expected
        'Please check @anna and @bob.smith'      || ['anna', 'bob.smith']
        '(@anna) @max-power'                     || ['anna', 'max-power']
        '@anna, then @anna again'                || ['anna']
        'Write to anna@example.com'              || []
        'Two at signs @@anna'                    || []
        'Nothing to see'                         || []
        '   '                                    || []
        null                                     || []
    }

    def 'cuts a username after 64 characters'() {
        expect:
        MentionParser.extractUsernames('@' + 'a' * 70) == ['a' * 64]
    }
}
