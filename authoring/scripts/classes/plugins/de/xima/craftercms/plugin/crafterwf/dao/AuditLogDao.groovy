package plugins.de.xima.craftercms.plugin.crafterwf.dao

import plugins.de.xima.craftercms.plugin.crafterwf.db.WorkflowDb

/**
 * Writes audit log entries and searches them with filters, sorting and paging.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class AuditLogDao {

    /** Columns the entries can be sorted by, keyed by the field name the API accepts as {@code sortBy}. */
    static final Map<String, String> SORT_COLUMNS = [
        createdOn: 'created_on',
        username : 'username',
        operation: 'operation',
        note     : 'note'
    ].asImmutable()

    /** The {@code sortBy} keys whose column holds a username, sorted by the shown name rather than by the column. */
    static final Set<String> USER_SORT_FIELDS = ['username'].toSet().asImmutable()

    private static final Map<String, String> SORT_ORDERS = [asc: 'ASC', desc: 'DESC'].asImmutable()

    private final WorkflowDb db

    AuditLogDao(WorkflowDb db) {
        this.db = db
    }

    /**
     * Stores one entry with a new ID and the current time.
     *
     * @param siteId the site the entry belongs to.
     * @param userId the Studio ID of the acting user.
     * @param username the username of the acting user, stored as it is.
     * @param operation the action.
     * @param targetType the kind of target.
     * @param targetId the ID or path of the target.
     * @param note a readable description, may be null.
     */
    void insert(String siteId, Long userId, String username, String operation,
                String targetType, String targetId, String note) {
        def id = WorkflowDb.uuid()
        def now = WorkflowDb.now()
        db.withSql { sql ->
            sql.executeInsert(
                'INSERT INTO ' + db.table('wf_audit_log') +
                ' (id, site_id, user_id, username, operation, target_type, target_id, note, created_on) ' +
                'VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [id, siteId, userId, username, operation, targetType, targetId, note, now]
            )
        }
    }

    /**
     * Reads the distinct usernames of the entries a search with the same filters finds, ignoring sorting and paging.
     *
     * @param siteId the site whose entries are searched.
     * @param filters the values {@link #search} takes.
     * @return the stored usernames, null for entries without one.
     */
    List<String> findDistinctUsernames(String siteId, Map filters) {
        def where = whereClause(siteId, filters)
        return db.withSql { sql ->
            sql.rows(
                'SELECT DISTINCT username FROM ' + db.table('wf_audit_log') + ' WHERE ' + where.clause,
                where.args
            ).collect { it.username as String }
        }
    }

    /**
     * Searches the entries of a site, filtered, sorted and paged with values the caller has already checked. A given
     * user order sorts by the position of the username in it, entries without a username or with one not in it first
     * in ascending and last in descending order, and by time, newest first, within one user.
     *
     * @param siteId the site whose entries are searched.
     * @param filters the values {@link plugins.de.xima.craftercms.plugin.crafterwf.service.AuditLogService#search} takes.
     * @param userOrder the usernames in ascending order, null to sort by the column of {@code sortBy}.
     * @return the entries of the page under {@code entries} with {@code total}, the paging values and {@code totalPages}.
     * @throws IllegalArgumentException when {@code sortBy} is no key of {@link #SORT_COLUMNS} or sortOrder neither asc nor desc.
     */
    Map search(String siteId, Map filters, List<String> userOrder) {
        def sortColumn = SORT_COLUMNS[filters.sortBy as String]
        if (!sortColumn) {
            // Guards the ORDER BY clause, which cannot take the column as a bound parameter.
            throw new IllegalArgumentException("Unknown sort field: ${filters.sortBy}")
        }
        def sortOrder = SORT_ORDERS[filters.sortOrder as String]
        if (!sortOrder) {
            throw new IllegalArgumentException("Unknown sort order: ${filters.sortOrder}")
        }
        def page = filters.page as int
        def pageSize = filters.pageSize as int
        // As long, so a page beyond the last one reads nothing instead of overflowing.
        def offset = (page - 1L) * pageSize

        def where = whereClause(siteId, filters)
        def order = userOrder == null
            ? "${sortColumn} ${sortOrder}"
            : SqlOrder.byValueOrder('username', userOrder, sortOrder) + ', created_on DESC, id'
        def orderArgs = userOrder ?: []
        def table = db.table('wf_audit_log')

        return db.withSql { sql ->
            def total = (sql.firstRow(
                'SELECT COUNT(*) AS c FROM ' + table + ' WHERE ' + where.clause,
                where.args
            )?.c ?: 0) as int

            def rows = sql.rows(
                'SELECT id, site_id, user_id, username, operation, target_type, target_id, note, created_on FROM ' +
                table + ' WHERE ' + where.clause + ' ORDER BY ' + order + ' LIMIT ? OFFSET ?',
                where.args + orderArgs + [pageSize, offset]
            ).collect { toMap(it) }

            def totalPages = total > 0 ? (int) Math.ceil(total / pageSize) : 0
            return [
                entries    : rows,
                total      : total,
                page       : page,
                pageSize   : pageSize,
                totalPages : totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1
            ]
        }
    }

    /**
     * Builds the WHERE clause of a search from its filters.
     *
     * @param siteId the site whose entries are searched.
     * @param filters the values {@link #search} takes, sorting and paging ignored.
     * @return the conditions joined by AND under {@code clause} and their bound values under {@code args}.
     */
    private static Map whereClause(String siteId, Map filters) {
        def where = ['site_id = ?']
        def args = [siteId]

        if (filters.username?.trim()) {
            where << 'username = ?'
            args << filters.username.trim()
        }
        if (filters.operation?.trim()) {
            where << 'operation = ?'
            args << filters.operation.trim()
        }
        if (filters.targetType?.trim()) {
            where << 'target_type = ?'
            args << filters.targetType.trim()
        }
        if (filters.targetId?.trim()) {
            where << 'target_id = ?'
            args << filters.targetId.trim()
        }
        if (filters.fromDate) {
            where << 'created_on >= ?'
            args << filters.fromDate
        }
        if (filters.toDate) {
            where << 'created_on <= ?'
            args << filters.toDate
        }
        if (filters.q?.trim()) {
            def like = '%' + filters.q.trim() + '%'
            where << '(note LIKE ? OR username LIKE ? OR target_id LIKE ? OR operation LIKE ?)'
            args.addAll([like, like, like, like])
        }
        return [clause: where.join(' AND '), args: args]
    }

    private static Map toMap(row) {
        return [
            id         : row.id,
            siteId     : row.site_id,
            userId     : row.user_id,
            username   : row.username,
            operation  : row.operation,
            targetType : row.target_type,
            targetId   : row.target_id,
            note       : row.note,
            createdOn  : row.created_on
        ]
    }
}
