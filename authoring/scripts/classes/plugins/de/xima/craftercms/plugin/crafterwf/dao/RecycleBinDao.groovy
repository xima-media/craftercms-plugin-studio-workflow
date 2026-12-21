package plugins.de.xima.craftercms.plugin.crafterwf.dao

import plugins.de.xima.craftercms.plugin.crafterwf.db.WorkflowDb
import plugins.de.xima.craftercms.plugin.crafterwf.model.RecycleBinState

/**
 * Reads and writes recycle bin entries of a site and records their restore and purge.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class RecycleBinDao {

    private static final String COLUMNS =
        'id, site_id, bin_path, internal_name, original_path, original_last_modifier, ' +
        'original_modified_on, original_created_on, original_created_by, original_sandbox_state, ' +
        'state, binned_on, binned_by_user_id, binned_by_username, ' +
        'restored_on, restored_by_user_id, restored_by_username, ' +
        'purged_on, purged_by_user_id, purged_by_username'

    /** Columns the entries can be sorted by, keyed by the field name the API accepts as {@code sortBy}. */
    static final Map<String, String> SORT_COLUMNS = [
        binnedOn             : 'binned_on',
        internalName         : 'internal_name',
        originalPath         : 'original_path',
        originalModifiedOn   : 'original_modified_on',
        originalCreatedOn    : 'original_created_on',
        originalLastModifier : 'original_last_modifier',
        binnedByUsername     : 'binned_by_username'
    ].asImmutable()

    /** The {@code sortBy} keys whose column holds a username, sorted by the shown name rather than by the column. */
    static final Set<String> USER_SORT_FIELDS = ['originalLastModifier', 'binnedByUsername'].toSet().asImmutable()

    private static final Map<String, String> SORT_ORDERS = [asc: 'ASC', desc: 'DESC'].asImmutable()

    private final WorkflowDb db

    RecycleBinDao(WorkflowDb db) {
        this.db = db
    }

    Map findById(String siteId, String id) {
        db.withSql { sql ->
            def row = sql.firstRow(
                'SELECT ' + COLUMNS + ' FROM ' + db.table('wf_recycle_bin_item') +
                ' WHERE site_id = ? AND id = ?',
                [siteId, id]
            )
            return row ? toMap(row) : null
        }
    }

    Map findActiveByOriginalPath(String siteId, String originalPath) {
        db.withSql { sql ->
            def row = sql.firstRow(
                'SELECT ' + COLUMNS + ' FROM ' + db.table('wf_recycle_bin_item') +
                ' WHERE site_id = ? AND original_path = ? AND state = ? ORDER BY binned_on DESC LIMIT 1',
                [siteId, originalPath, RecycleBinState.BINNED]
            )
            return row ? toMap(row) : null
        }
    }

    /**
     * Reads the distinct values of a user column over the entries {@link #listPaged} finds with the same state and
     * search term, ignoring sorting and paging.
     *
     * @param siteId the site of the entries.
     * @param state the state of the entries, one of {@link RecycleBinState#VALUES}.
     * @param sortBy the user column by its API name, one of {@link #USER_SORT_FIELDS}.
     * @param q the search term, null or blank for no filter.
     * @return the stored usernames, null for entries without one.
     * @throws IllegalArgumentException when sortBy is not one of {@link #USER_SORT_FIELDS}.
     */
    List<String> findDistinctUsers(String siteId, String state, String sortBy, String q) {
        if (!(sortBy in USER_SORT_FIELDS)) {
            // Guards the SELECT clause, which cannot take the column as a bound parameter.
            throw new IllegalArgumentException("Not a user sort field: ${sortBy}")
        }
        def column = SORT_COLUMNS[sortBy]
        def where = whereClause(siteId, state, q)
        db.withSql { sql ->
            sql.rows(
                'SELECT DISTINCT ' + column + ' AS username FROM ' + db.table('wf_recycle_bin_item') + where.clause,
                where.args
            ).collect { it.username as String }
        }
    }

    /**
     * Reads one page of the site's entries in one state, optionally filtered by a search term over names, paths, users,
     * sandbox state and dates, taking every value as it is because the caller validates them. A given user order sorts
     * by the position of the user in it, entries without a user or with one not in it first in ascending and last in
     * descending order, and by binning time, newest first, within one user.
     *
     * @param siteId the site of the entries.
     * @param state the state of the entries, one of {@link RecycleBinState#VALUES}.
     * @param page the 1-based page, at least 1.
     * @param pageSize the entries per page, at least 1.
     * @param sortBy the field to sort by, a key of {@link #SORT_COLUMNS}.
     * @param sortOrder {@code asc} or {@code desc}.
     * @param q the search term, null or blank for no filter.
     * @param userOrder the values of the sortBy column in ascending order, null to sort by the column itself.
     * @return the entries under {@code items} with {@code total}, {@code page}, {@code pageSize} and {@code totalPages}.
     * @throws IllegalArgumentException when sortBy is no key of {@link #SORT_COLUMNS} or sortOrder neither asc nor desc.
     */
    Map listPaged(String siteId, String state, int page, int pageSize, String sortBy, String sortOrder, String q,
                  List<String> userOrder) {
        def orderColumn = SORT_COLUMNS[sortBy]
        if (!orderColumn) {
            // Guards the ORDER BY clause, which cannot take the column as a bound parameter.
            throw new IllegalArgumentException("Unknown sort field: ${sortBy}")
        }
        def orderDir = SORT_ORDERS[sortOrder]
        if (!orderDir) {
            throw new IllegalArgumentException("Unknown sort order: ${sortOrder}")
        }
        def order = userOrder == null
            ? "${orderColumn} ${orderDir}"
            : SqlOrder.byValueOrder(orderColumn, userOrder, orderDir) + ', binned_on DESC, id'
        def orderArgs = userOrder ?: []
        def where = whereClause(siteId, state, q)
        db.withSql { sql ->
            def total = (sql.firstRow(
                'SELECT COUNT(*) AS c FROM ' + db.table('wf_recycle_bin_item') + where.clause,
                where.args
            )?.c ?: 0) as int

            // As long, so a page beyond the last one reads nothing instead of overflowing.
            def offset = (page - 1L) * pageSize
            def query = 'SELECT ' + COLUMNS + ' FROM ' + db.table('wf_recycle_bin_item') +
                where.clause + ' ORDER BY ' + order + ' LIMIT ? OFFSET ?'
            def rows = sql.rows(query, where.args + orderArgs + [pageSize, offset]).collect { toMap(it) }
            return [
                items      : rows,
                total      : total,
                page       : page,
                pageSize   : pageSize,
                totalPages : (int) Math.ceil(total / pageSize)
            ]
        }
    }

    /**
     * Builds the WHERE clause of a listing from state and search term.
     *
     * @param siteId the site of the entries.
     * @param state the state of the entries.
     * @param q the search term, null or blank for no filter.
     * @return the clause with a leading space under {@code clause} and its bound values under {@code args}.
     */
    private static Map whereClause(String siteId, String state, String q) {
        def where = ' WHERE site_id = ? AND state = ?'
        def args = [siteId, state]
        if (q?.trim()) {
            def like = '%' + q.trim() + '%'
            where += ' AND (' +
                'internal_name LIKE ? OR original_path LIKE ? OR bin_path LIKE ? OR ' +
                'original_last_modifier LIKE ? OR original_created_by LIKE ? OR binned_by_username LIKE ? OR ' +
                'original_sandbox_state LIKE ? OR ' +
                'CAST(original_modified_on AS CHAR) LIKE ? OR ' +
                'CAST(original_created_on AS CHAR) LIKE ? OR ' +
                'CAST(binned_on AS CHAR) LIKE ?' +
                ')'
            args.addAll([like, like, like, like, like, like, like, like, like, like])
        }
        return [clause: where, args: args]
    }

    /**
     * Stores a new recycle bin entry, in state binned unless the fields say otherwise.
     *
     * @param fields the column values by field name, {@code binnedByUserId} and {@code binnedByUsername} required.
     * @return the stored entry.
     */
    Map insert(Map fields) {
        db.withSql { sql ->
            sql.executeInsert(
                'INSERT INTO ' + db.table('wf_recycle_bin_item') +
                ' (id, site_id, bin_path, internal_name, original_path, original_last_modifier, ' +
                'original_modified_on, original_created_on, original_created_by, original_sandbox_state, ' +
                'state, binned_on, binned_by_user_id, binned_by_username) ' +
                'VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [
                    sqlString(fields.id),
                    sqlString(fields.siteId),
                    sqlString(fields.binPath),
                    sqlString(fields.internalName),
                    sqlString(fields.originalPath),
                    sqlString(fields.originalLastModifier),
                    fields.originalModifiedOn,
                    fields.originalCreatedOn,
                    sqlString(fields.originalCreatedBy),
                    sqlString(fields.originalSandboxState),
                    sqlString(fields.state ?: RecycleBinState.BINNED),
                    fields.binnedOn ?: new Date(),
                    fields.binnedByUserId,
                    sqlString(fields.binnedByUsername)
                ]
            )
        }
        return findById(sqlString(fields.siteId), sqlString(fields.id))
    }

    void markRestored(String siteId, String id, Long userId, String username, Date restoredOn = new Date()) {
        db.withSql { sql ->
            sql.executeUpdate(
                'UPDATE ' + db.table('wf_recycle_bin_item') +
                ' SET state = ?, restored_on = ?, restored_by_user_id = ?, restored_by_username = ? ' +
                'WHERE site_id = ? AND id = ?',
                [RecycleBinState.RESTORED, restoredOn, userId, sqlString(username), sqlString(siteId), sqlString(id)]
            )
        }
    }

    void markPurged(String siteId, String id, Long userId, String username, Date purgedOn = new Date()) {
        db.withSql { sql ->
            sql.executeUpdate(
                'UPDATE ' + db.table('wf_recycle_bin_item') +
                ' SET state = ?, purged_on = ?, purged_by_user_id = ?, purged_by_username = ? ' +
                'WHERE site_id = ? AND id = ?',
                [RecycleBinState.PURGED, purgedOn, userId, sqlString(username), sqlString(siteId), sqlString(id)]
            )
        }
    }

    /** JDBC does not accept Groovy GString — coerce to java.lang.String. */
    private static String sqlString(value) {
        return value == null ? null : value.toString()
    }

    private static Map toMap(row) {
        return [
            id                    : row.id,
            siteId                : row.site_id,
            binPath               : row.bin_path,
            internalName          : row.internal_name,
            originalPath          : row.original_path,
            originalLastModifier  : row.original_last_modifier,
            originalModifiedOn    : row.original_modified_on,
            originalCreatedOn     : row.original_created_on,
            originalCreatedBy     : row.original_created_by,
            originalSandboxState  : row.original_sandbox_state,
            state                 : row.state,
            binnedOn              : row.binned_on,
            binnedByUserId        : row.binned_by_user_id,
            binnedByUsername      : row.binned_by_username,
            restoredOn            : row.restored_on,
            restoredByUserId      : row.restored_by_user_id,
            restoredByUsername    : row.restored_by_username,
            purgedOn              : row.purged_on,
            purgedByUserId        : row.purged_by_user_id,
            purgedByUsername      : row.purged_by_username
        ]
    }
}
