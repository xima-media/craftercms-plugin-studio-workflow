package plugins.de.xima.craftercms.plugin.crafterwf.api

import spock.lang.Requires

/**
 * Covers only what moves no content, because the specs must leave the site as they found it. Binning, restoring and
 * purging themselves are covered by the unit spec of the recycle bin service.
 */
class RecycleBinApiSpec extends ApiSpecification {

    static final String UNKNOWN = '00000000-0000-0000-0000-000000000000'
    static final String MISSING_PATH = '/site/website/cwf-it-missing/index.xml'
    static final Set<String> PERSON_FIELDS = ['username', 'firstName', 'lastName'] as Set

    def 'access is answered as a result'() {
        when:
        def response = api.get('recycle-bin/can-access')

        then:
        response.status == 200
        response.result.allowed == true
    }

    def 'listing returns a page of entries with its paging values'() {
        when:
        def response = api.get('recycle-bin/list', [state: state, page: '1', pageSize: '100', sortBy: 'internalName',
                                                    sortOrder: 'asc'])

        then:
        response.status == 200
        response.result.items instanceof List
        response.result.items.every { it.state == state }
        response.result.items.every { item ->
            ['originalCreatedBy', 'originalLastModifier', 'binnedBy', 'restoredBy', 'purgedBy'].every { field ->
                item.containsKey(field) && (item[field] == null || item[field].keySet() == PERSON_FIELDS)
            }
        }
        response.result.total instanceof Number
        response.result.page == 1
        response.result.pageSize == 100
        response.result.totalPages instanceof Number

        where:
        state << ['binned', 'restored', 'purged']
    }

    def 'listing without parameters uses the defaults'() {
        when:
        def response = api.get('recycle-bin/list')

        then:
        response.status == 200
        response.result.page == 1
        response.result.pageSize == 10
        response.result.items.every { it.state == 'binned' }
    }

    def 'listing the largest page answers with an empty page'() {
        when:
        def response = api.get('recycle-bin/list', [page: String.valueOf(Integer.MAX_VALUE)])

        then:
        response.status == 200
        response.result.page == Integer.MAX_VALUE
        response.result.items == []
    }

    def 'listing with #name #value is answered with 400 INVALID_PARAMETER'() {
        when:
        def response = api.get('recycle-bin/list', [(name): value])

        then:
        response.status == 400
        response.error.code == 'INVALID_PARAMETER'
        response.error.params == [name: name]

        where:
        name        | value
        'state'     | 'deleted'
        'page'      | '0'
        'page'      | 'first'
        'pageSize'  | '0'
        'pageSize'  | '101'
        'sortBy'    | 'bin_path'
        'sortOrder' | 'up'
    }

    def 'checking the restore of an unknown entry is answered with 404 RECYCLE_BIN_ITEM_NOT_FOUND'() {
        when:
        def response = api.get('recycle-bin/check-restore', [id: UNKNOWN])

        then:
        response.status == 404
        response.error.code == 'RECYCLE_BIN_ITEM_NOT_FOUND'
        response.error.params == [id: UNKNOWN]
    }

    def 'checking a restore without id is answered with 400 MISSING_PARAMETER'() {
        when:
        def response = api.get('recycle-bin/check-restore')

        then:
        response.status == 400
        response.error.code == 'MISSING_PARAMETER'
        response.error.params == [name: 'id']
    }

    def '#endpoint of an unknown entry is answered with 404 RECYCLE_BIN_ITEM_NOT_FOUND'() {
        when:
        def response = api.postJson(endpoint, [id: UNKNOWN])

        then:
        response.status == 404
        response.error.code == 'RECYCLE_BIN_ITEM_NOT_FOUND'
        response.error.params == [id: UNKNOWN]

        where:
        endpoint << ['recycle-bin/restore', 'recycle-bin/purge']
    }

    def '#endpoint with body #body is answered with 400 #code'() {
        when:
        def response = api.postJson(endpoint, body)

        then:
        response.status == 400
        response.error.code == code
        response.error.params == [name: name]

        where:
        endpoint              | body                                   || code                | name
        'recycle-bin/restore' | [:]                                    || 'MISSING_PARAMETER' | 'id'
        'recycle-bin/restore' | [id: UNKNOWN, confirmCollision: 'yes'] || 'INVALID_PARAMETER' | 'confirmCollision'
        'recycle-bin/purge'   | [id: ' ']                              || 'MISSING_PARAMETER' | 'id'
        'recycle-bin/bin'     | [:]                                    || 'MISSING_PARAMETER' | 'paths'
        'recycle-bin/bin'     | [paths: []]                            || 'MISSING_PARAMETER' | 'paths'
        'recycle-bin/bin'     | [paths: MISSING_PATH]                  || 'INVALID_PARAMETER' | 'paths'
        'recycle-bin/bin'     | [paths: [MISSING_PATH, ' ']]           || 'INVALID_PARAMETER' | 'paths'
    }

    def 'binning a body that is no JSON object is answered with 400 INVALID_PARAMETER'() {
        when:
        def response = api.postRaw('recycle-bin/bin', '[]')

        then:
        response.status == 400
        response.error.code == 'INVALID_PARAMETER'
        response.error.params == [name: 'body']
    }

    def 'binning only a path without content is answered with 404 CONTENT_NOT_FOUND and bins nothing'() {
        when:
        def response = api.postJson('recycle-bin/bin', [paths: [MISSING_PATH]])

        then:
        response.status == 404
        response.error.code == 'CONTENT_NOT_FOUND'
        response.error.params == [path: MISSING_PATH]
        api.get('recycle-bin/list', [q: MISSING_PATH]).result.total == 0
    }

    def 'binning only a path inside the recycle bin is answered with 409 RECYCLE_BIN_ALREADY_BINNED'() {
        given:
        def path = "/recyclebin/${UNKNOWN}${MISSING_PATH}".toString()

        when:
        def response = api.postJson('recycle-bin/bin', [paths: [path]])

        then:
        response.status == 409
        response.error.code == 'RECYCLE_BIN_ALREADY_BINNED'
        response.error.params == [path: path]
    }

    @Requires(value = { RecycleBinApiSpec.authorLacksAccess() }, reason = 'needs an author without access to /recyclebin')
    def 'an author without access is answered with 403 RECYCLE_BIN_ACCESS_DENIED by #endpoint'() {
        when:
        def response = body == null ? authorApi.get(endpoint, [id: UNKNOWN]) : authorApi.postJson(endpoint, body)

        then:
        response.status == 403
        response.error.code == 'RECYCLE_BIN_ACCESS_DENIED'
        response.error.params == [:]

        where:
        endpoint                    | body
        'recycle-bin/list'          | null
        'recycle-bin/check-restore' | null
        'recycle-bin/bin'           | [paths: [MISSING_PATH]]
        'recycle-bin/restore'       | [id: UNKNOWN]
        'recycle-bin/purge'         | [id: UNKNOWN]
    }

    /**
     * Tells whether the author token is set and its user may not use the recycle bin, the condition of the 403 features.
     *
     * @return true when the author's `recycle-bin/can-access` answers `allowed: false`.
     */
    static boolean authorLacksAccess() {
        if (!hasAuthorToken()) {
            return false
        }
        def response = StudioApi.fromEnvironment(AUTHOR_TOKEN_VARIABLE).get('recycle-bin/can-access')
        return response.success && response.result.allowed == false
    }
}
