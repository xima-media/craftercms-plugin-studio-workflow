package plugins.de.xima.craftercms.plugin.crafterwf.rest

import spock.lang.Specification

import java.time.Instant

class RequestInputSpec extends Specification {

    def 'requireString returns the trimmed value'() {
        expect:
        RequestInput.requireString([title: '  Package  '], 'title') == 'Package'
    }

    def 'requireString rejects a missing or blank value with the parameter name'() {
        when:
        RequestInput.requireString(params, 'title')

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
        RequestInput.requireString([:], 'title', 'A title is needed')

        then:
        def e = thrown(InvalidInputException)
        e.message == 'A title is needed'
        e.params == [name: 'title']
    }

    def 'requireString reads the number #value as its text'() {
        expect:
        RequestInput.requireString([title: value], 'title') == expected

        where:
        value || expected
        42    || '42'
        1.5   || '1.5'
    }

    def 'requireString rejects #value with 400 INVALID_PARAMETER'() {
        when:
        RequestInput.requireString([title: value], 'title')

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'title']

        where:
        value << [[text: 'x'], ['x'], true, false]
    }

    def 'optionalString rejects #value with 400 INVALID_PARAMETER'() {
        when:
        RequestInput.optionalString([mode: value], 'mode', 'all')

        then:
        def e = thrown(InvalidInputException)
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'mode']

        where:
        value << [[:], [], true]
    }

    def 'requireField accepts a field holding #value'() {
        when:
        RequestInput.requireField([description: value], 'description')

        then:
        noExceptionThrown()

        where:
        value << [null, '', 'text']
    }

    def 'requireField rejects a body without the field with 400 MISSING_PARAMETER'() {
        when:
        RequestInput.requireField([:], 'description')

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'MISSING_PARAMETER'
        e.params == [name: 'description']
    }

    def 'optionalString returns the trimmed value or the default'() {
        expect:
        RequestInput.optionalString(params, 'mode', 'all') == expected

        where:
        params             || expected
        [mode: ' any ']    || 'any'
        [mode: '  ']       || 'all'
        [:]                || 'all'
    }

    def 'optionalStringList accepts one value, several or a comma-separated one'() {
        expect:
        RequestInput.optionalStringList([paths: raw], 'paths') == expected

        where:
        raw                                  || expected
        null                                 || []
        '/a'                                 || ['/a']
        ' /a , /b ,, /a '                    || ['/a', '/b']
        ['/a', '/b,/c', null, '']            || ['/a', '/b', '/c']
        ['/a', ' /b'] as String[]            || ['/a', '/b']
    }

    def 'parseLong rejects a value that is no number with the field name'() {
        when:
        RequestInput.parseLong(value, 'page')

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
        RequestInput.optionalLong(params, 'userId') == expected

        where:
        params            || expected
        [:]               || null
        [userId: null]    || null
        [userId: ' ']     || null
        [userId: '42']    || 42L
    }

    def 'parseInt falls back to the default for a missing value and rejects garbage'() {
        expect:
        RequestInput.parseInt(null, 'index', 7) == 7
        RequestInput.parseInt(' ', 'index', 7) == 7
        RequestInput.parseInt('3', 'index', 7) == 3

        when:
        RequestInput.parseInt('three', 'index')

        then:
        def e = thrown(InvalidInputException)
        e.message == 'Invalid index: must be an integer'
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'index']
    }

    def 'parseBoolean reads #value as #expected'() {
        expect:
        RequestInput.parseBoolean(value) == expected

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
        RequestInput.parseBoolean(null, true)
        !RequestInput.parseBoolean('false', true)
    }

    def 'requireBoolean returns #value'() {
        expect:
        RequestInput.requireBoolean([resolved: value], 'resolved') == value

        where:
        value << [true, false]
    }

    def 'requireBoolean rejects a missing value with 400 MISSING_PARAMETER'() {
        when:
        RequestInput.requireBoolean(params, 'resolved')

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'MISSING_PARAMETER'
        e.params == [name: 'resolved']

        where:
        params << [[:], [resolved: null]]
    }

    def 'requireBoolean rejects #value with 400 INVALID_PARAMETER'() {
        when:
        RequestInput.requireBoolean([resolved: value], 'resolved')

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'resolved']

        where:
        value << ['true', 1, '', [true]]
    }

    def 'optionalBoolean reads #params as #expected with default #defaultValue'() {
        expect:
        RequestInput.optionalBoolean(params, 'confirmCollision', defaultValue) == expected

        where:
        params                    | defaultValue || expected
        [:]                       | false        || false
        [:]                       | true         || true
        [confirmCollision: null]  | true         || true
        [confirmCollision: true]  | false        || true
        [confirmCollision: false] | true         || false
    }

    def 'optionalBoolean rejects #value with 400 INVALID_PARAMETER'() {
        when:
        RequestInput.optionalBoolean([confirmCollision: value], 'confirmCollision', false)

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'confirmCollision']

        where:
        value << ['true', 1, '', [true]]
    }

    def 'optionalPositiveLongList reads #value as #expected'() {
        expect:
        RequestInput.optionalPositiveLongList([ids: value], 'ids') == expected

        where:
        value                       || expected
        null                        || []
        []                          || []
        [8, 9L]                     || [8L, 9L]
        [new BigInteger('42')]      || [42L]
    }

    def 'optionalPositiveLongList is empty without the field'() {
        expect:
        RequestInput.optionalPositiveLongList([:], 'ids') == []
    }

    def 'optionalPositiveLongList rejects #value with 400 INVALID_PARAMETER'() {
        when:
        RequestInput.optionalPositiveLongList([ids: value], 'ids')

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'ids']

        where:
        value << ['8', 8, ['abc'], ['8'], [0], [-1], [1.5], [null], [new BigInteger('9223372036854775808')]]
    }

    def 'requireStringList returns the trimmed entries in order'() {
        expect:
        RequestInput.requireStringList([ids: [' a ', 'b', 'a']], 'ids') == ['a', 'b', 'a']
    }

    def 'requireStringList rejects a missing or empty list with 400 MISSING_PARAMETER'() {
        when:
        RequestInput.requireStringList(params, 'ids')

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'MISSING_PARAMETER'
        e.params == [name: 'ids']

        where:
        params << [[:], [ids: null], [ids: []]]
    }

    def 'requireStringList rejects #value with 400 INVALID_PARAMETER'() {
        when:
        RequestInput.requireStringList([ids: value], 'ids')

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'ids']

        where:
        value << ['a', 8, [''], ['  '], [null], [8], ['a', [:]]]
    }

    def 'optionalDateTime reads #value as #expected'() {
        expect:
        RequestInput.optionalDateTime([dueOn: value], 'dueOn').toInstant() == Instant.parse(expected)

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
        RequestInput.optionalDateTime(params, 'dueOn') == null

        where:
        params << [[:], [dueOn: null], [dueOn: '  ']]
    }

    def 'optionalDateTime rejects #value with the parameter name'() {
        when:
        RequestInput.optionalDateTime([from: value], 'from')

        then:
        def e = thrown(InvalidInputException)
        e.message == "Invalid from format: ${value}"
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'from']

        where:
        value << ['tomorrow', '20.12.2026', '2026-12-20T10', '2026-12-20 10:30']
    }

    def 'requireSiteId returns the trimmed value'() {
        expect:
        RequestInput.requireSiteId([siteId: '  my-site  ']) == 'my-site'
    }

    def 'requireSiteId rejects a missing or blank value with 400 MISSING_PARAMETER'() {
        when:
        RequestInput.requireSiteId(params)

        then:
        def e = thrown(InvalidInputException)
        e.message == 'siteId is required'
        e.status == 400
        e.code == 'MISSING_PARAMETER'
        e.params == [name: 'siteId']

        where:
        params << [[:], [siteId: null], [siteId: ''], [siteId: '   ']]
    }

    def 'requireJsonBody returns the parsed object'() {
        expect:
        RequestInput.requireJsonBody(request('{"workflowPackageId": "p1", "index": 2}')) ==
            [workflowPackageId: 'p1', index: 2]
    }

    def 'requireJsonBody reads an empty body as an empty object'() {
        expect:
        RequestInput.requireJsonBody(request(text)) == [:]

        where:
        text << ['', '   ']
    }

    def 'requireJsonBody rejects #description with 400 INVALID_PARAMETER for the body'() {
        when:
        RequestInput.requireJsonBody(request(text))

        then:
        def e = thrown(InvalidInputException)
        e.status == 400
        e.code == 'INVALID_PARAMETER'
        e.params == [name: 'body']

        where:
        description   | text
        'broken JSON' | '{"workflowPackageId": '
        'an array'    | '["p1"]'
        'a string'    | '"p1"'
    }

    private static Map request(String text) {
        return [reader: new BufferedReader(new StringReader(text))]
    }
}
