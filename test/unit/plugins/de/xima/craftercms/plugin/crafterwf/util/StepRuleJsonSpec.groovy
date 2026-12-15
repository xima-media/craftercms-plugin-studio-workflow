package plugins.de.xima.craftercms.plugin.crafterwf.util

import spock.lang.Specification

class StepRuleJsonSpec extends Specification {

    def 'role mode #raw becomes #expected'() {
        expect:
        StepRuleJson.normalizeRoleMode(raw) == expected

        where:
        raw          || expected
        'include'    || 'include'
        ' EXCLUDE '  || 'exclude'
        'any'        || 'all'
        null         || 'all'
    }

    def 'content mode #raw becomes #expected'() {
        expect:
        StepRuleJson.normalizeContentMode(raw) == expected

        where:
        raw             || expected
        'any'           || 'any'
        'Restricted'    || 'any'
        'include'       || 'all'
        null            || 'all'
    }

    def 'a step without rules allows everything'() {
        expect:
        StepRuleJson.parseRoleRule(step) == [mode: 'all', roles: []]
        StepRuleJson.parseContentRule(step) == [mode: 'all', pathPatterns: [], contentTypes: []]

        where:
        step << [null, [:], [roleRule: 'admin', contentRule: ['/site/**']]]
    }

    def 'role rule trims and deduplicates roles and drops blanks'() {
        given:
        def step = [roleRule: [mode: 'include', roles: [' editor ', '', null, 'editor', 'admin']]]

        expect:
        StepRuleJson.parseRoleRule(step) == [mode: 'include', roles: ['editor', 'admin']]
        StepRuleJson.toRoleRuleDto(step) == StepRuleJson.parseRoleRule(step)
    }

    def 'role rule ignores roles that are no list'() {
        expect:
        StepRuleJson.parseRoleRule([roleRule: [mode: 'exclude', roles: 'editor']]) == [mode: 'exclude', roles: []]
    }

    def 'content rule trims and deduplicates patterns and types'() {
        given:
        def step = [contentRule: [
            mode        : 'any',
            pathPatterns: [' /site/website/** ', '/site/website/**', ''],
            contentTypes: ['/page/entry', null, ' /page/entry']
        ]]

        expect:
        StepRuleJson.parseContentRule(step) == [
            mode        : 'any',
            pathPatterns: ['/site/website/**'],
            contentTypes: ['/page/entry']
        ]
        StepRuleJson.toContentRuleDto(step) == StepRuleJson.parseContentRule(step)
    }
}
