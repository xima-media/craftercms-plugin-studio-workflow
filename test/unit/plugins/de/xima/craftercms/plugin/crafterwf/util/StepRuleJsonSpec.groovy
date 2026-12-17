package plugins.de.xima.craftercms.plugin.crafterwf.util

import spock.lang.Specification

class StepRuleJsonSpec extends Specification {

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

    def 'a step without rules has no responsible roles and allows all content'() {
        expect:
        StepRuleJson.parseResponsibleRoles(step) == []
        StepRuleJson.parseContentRule(step) == [mode: 'all', pathPatterns: [], contentTypes: []]

        where:
        step << [null, [:], [responsibleRoles: 'reviewer', contentRule: ['/site/**']]]
    }

    def 'responsible roles are trimmed and deduplicated, blanks dropped and the spelling kept'() {
        expect:
        StepRuleJson.parseResponsibleRoles([responsibleRoles: [' Reviewer ', '', null, 'Reviewer', 'publisher']]) ==
            ['Reviewer', 'publisher']
    }

    def 'a former role rule is ignored'() {
        expect:
        StepRuleJson.parseResponsibleRoles([roleRule: [mode: 'include', roles: ['reviewer']]]) == []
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
