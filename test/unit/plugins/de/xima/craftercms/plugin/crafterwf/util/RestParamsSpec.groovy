package plugins.de.xima.craftercms.plugin.crafterwf.util

import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import spock.lang.Specification

import java.time.Instant

class RestParamsSpec extends Specification {

    def 'requireString returns the trimmed value'() {
        expect:
        RestParams.requireString([title: '  Package  '], 'title') == 'Package'
    }

    def 'requireString rejects a missing or blank value with the parameter name'() {
        when:
        RestParams.requireString(params, 'title')

        then:
        def e = thrown(InvalidInputException)
        e.message == 'title is required'
        e.status == 400
        e.code == 'MISSING_PARAMETER'
        e.params == [name: 'title']

        where:
        params << [[:], [title: null], [title: '   ']]
    }

    def 'requireString uses a custom message when given'() {
        when:
        RestParams.requireString([:], 'title', 'A title is needed')

        then:
        def e = thrown(InvalidInputException)
        e.message == 'A title is needed'
        e.params == [name: 'title']
    }

    def 'optionalString returns the trimmed value or the default'() {
        expect:
        RestParams.optionalString(params, 'mode', 'all') == expected

        where:
        params             || expected
        [mode: ' any ']    || 'any'
        [mode: '  ']       || 'all'
        [:]                || 'all'
    }

    def 'optionalStringList accepts one value, several or a comma-separated one'() {
        expect:
        RestParams.optionalStringList([paths: raw], 'paths') == expected

        where:
        raw                                  || expected
        null                                 || []
        '/a'                                 || ['/a']
        ' /a , /b ,, /a '                    || ['/a', '/b']
        ['/a', '/b,/c', null, '']            || ['/a', '/b', '/c']
        ['/a', ' /b'] as String[]            || ['/a', '/b']
    }

    def 'requireOneOf returns the first parameter with a value'() {
        expect:
        RestParams.requireOneOf([id: ' ', itemId: ' 42 '], ['id', 'itemId']) == '42'
    }

    def 'requireOneOf names all candidates when none has a value'() {
        when:
        RestParams.requireOneOf([:], ['id', 'itemId'])

        then:
        def e = thrown(InvalidInputException)
        e.message == 'id or itemId is required'
        e.code == 'MISSING_PARAMETER'
        e.params == [name: 'id']
    }

    def 'parseLong rejects a value that is no number with the field name'() {
        when:
        RestParams.parseLong(value, 'page')

        then:
        def e = thrown(InvalidInputException)
        e.message == 'Invalid page: must be a number'
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'page']

        where:
        value << ['abc', null, '1.5']
    }

    def 'optionalLong is null for a missing or blank value and parses otherwise'() {
        expect:
        RestParams.optionalLong(params, 'userId') == expected

        where:
        params            || expected
        [:]               || null
        [userId: null]    || null
        [userId: ' ']     || null
        [userId: '42']    || 42L
    }

    def 'parseInt falls back to the default for a missing value and rejects garbage'() {
        expect:
        RestParams.parseInt(null, 'index', 7) == 7
        RestParams.parseInt(' ', 'index', 7) == 7
        RestParams.parseInt('3', 'index', 7) == 3

        when:
        RestParams.parseInt('three', 'index')

        then:
        def e = thrown(InvalidInputException)
        e.message == 'Invalid index: must be an integer'
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'index']
    }

    def 'parseBoolean reads #value as #expected'() {
        expect:
        RestParams.parseBoolean(value) == expected

        where:
        value   || expected
        true    || true
        'true'  || true
        1       || true
        '1'     || true
        false   || false
        'yes'   || false
        'TRUE'  || false
        null    || false
    }

    def 'parseBoolean uses the default only for null'() {
        expect:
        RestParams.parseBoolean(null, true)
        !RestParams.parseBoolean('false', true)
    }

    def 'optionalDateTime reads #value as #expected'() {
        expect:
        RestParams.optionalDateTime([dueOn: value], 'dueOn').toInstant() == Instant.parse(expected)

        where:
        value                           || expected
        '2026-12-20T09:30:00.000Z'      || '2026-12-20T09:30:00Z'
        '2026-12-20T10:30'              || '2026-12-20T10:30:00Z'
        '2026-12-20T10:30:00'           || '2026-12-20T10:30:00Z'
        '2026-12-20T10:30:00+01:00'     || '2026-12-20T09:30:00Z'
        '2026-12-20T10:30+01:00'        || '2026-12-20T09:30:00Z'
        '2026-12-20T10:30-02:00'        || '2026-12-20T12:30:00Z'
        '2026-12-20'                    || '2026-12-20T00:00:00Z'
        ' 2026-12-20 '                  || '2026-12-20T00:00:00Z'
    }

    def 'optionalDateTime is null for a missing or blank value'() {
        expect:
        RestParams.optionalDateTime(params, 'dueOn') == null

        where:
        params << [[:], [dueOn: null], [dueOn: '  ']]
    }

    def 'optionalDateTime rejects #value with the parameter name'() {
        when:
        RestParams.optionalDateTime([from: value], 'from')

        then:
        def e = thrown(InvalidInputException)
        e.message == "Invalid from format: ${value}"
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'from']

        where:
        value << ['tomorrow', '20.12.2026', '2026-12-20T10', '2026-12-20 10:30']
    }
}
