package plugins.org.rd.plugin.crafterwf.dao

import plugins.org.rd.plugin.crafterwf.db.WorkflowDb
import plugins.org.rd.plugin.crafterwf.model.AssetCategory
import plugins.org.rd.plugin.crafterwf.util.PackageBuilderJson

/**
 * Reads Studio's own {@code item} table, which the plugin reaches because it shares Studio's connection pool.
 *
 * The package builder dashlet needs modifier, publication state and content type in one answer, so filtering, the
 * exclusion of content the editor already packaged and paging all happen in SQL, along the lines of the query
 * behind Studio's own unpublished dashlet.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.12
 */
class StudioItemDao {

    /** Studio's UNPUBLISHED_MASK, the NEW and MODIFIED bits of {@code item.state}. */
    private static final long UNPUBLISHED_MASK = 3L

    /** Length of the "/index.xml" suffix a page path carries in Studio but not always in an attachment. */
    private static final int INDEX_SUFFIX_LENGTH = 10

    private final WorkflowDb db

    StudioItemDao(WorkflowDb db) {
        this.db = db
    }

    /**
     * Lists the unpublished items the given user modified last that match the rules of all configured workflows,
     * without what already sits in an active package of that same user.
     *
     * @param siteId the Studio site id, matched against {@code site.site_id}.
     * @param userId the database id of the requesting user.
     * @param contentTypeFilters content type rules as normalized by
     *        {@link plugins.org.rd.plugin.crafterwf.util.PackageBuilderJson}.
     * @param assetFilters static asset rules of the same block, both lists empty matching nothing.
     * @param systemTypes Studio system types the listing is narrowed to, empty for no narrowing.
     * @param page one-based page number.
     * @param pageSize page size, capped at 200.
     * @return a page of items along with {@code total}, {@code page}, {@code pageSize}, {@code totalPages},
     *         {@code hasNextPage} and {@code hasPreviousPage}.
     */
    Map findUnpublishedByModifier(String siteId, Long userId, List<Map> contentTypeFilters, List<Map> assetFilters,
                                  List<String> systemTypes, int page, int pageSize) {
        def safePage = Math.max(page, 1)
        def safePageSize = Math.min(Math.max(pageSize, 1), 200)
        def offset = (safePage - 1) * safePageSize
        if (!contentTypeFilters && !assetFilters) {
            return emptyPage(safePage, safePageSize)
        }

        // The user filter goes first because item is indexed on last_modified_by while RLIKE cannot use an index,
        // so the patterns only run over the rows of the requesting user.
        def where = ['i.last_modified_by = ?', 's.site_id = ?', 's.deleted = 0', 'i.ignored = 0',
                     "i.system_type != 'folder'", '(i.state & ?) > 0']
        def args = [userId, siteId, UNPUBLISHED_MASK]
        def ruleClause = buildRuleClause(contentTypeFilters, assetFilters, args)
        if (!ruleClause) {
            return emptyPage(safePage, safePageSize)
        }
        where << ruleClause
        where << ownActivePackageExclusion()
        args.addAll([siteId, userId])
        def wantedTypes = (systemTypes ?: []).collect { it?.toString()?.trim() }.findAll { it }.unique()
        if (wantedTypes) {
            where << "i.system_type IN (${wantedTypes.collect { '?' }.join(', ')})"
            args.addAll(wantedTypes)
        }
        def whereClause = where.join(' AND ')
        def from = 'FROM item i INNER JOIN site s ON i.site_id = s.id WHERE ' + whereClause

        return db.withSql { sql ->
            def total = (sql.firstRow('SELECT COUNT(*) AS c ' + from, args)?.c ?: 0) as int
            def rows = sql.rows(
                'SELECT i.path, i.label, i.content_type_id, i.system_type, i.mime_type, i.state, i.preview_url, ' +
                'i.last_modified_on ' + from +
                ' ORDER BY i.last_modified_on DESC, i.path ASC LIMIT ? OFFSET ?',
                args + [safePageSize, offset]
            ).collect { toMap(it) }
            def totalPages = total > 0 ? (int) Math.ceil(total / (double) safePageSize) : 0
            return [
                entries        : rows,
                total          : total,
                page           : safePage,
                pageSize       : safePageSize,
                totalPages     : totalPages,
                hasNextPage    : safePage < totalPages,
                hasPreviousPage: safePage > 1
            ]
        }
    }

    /**
     * Reads system type, content type and MIME type of the given paths.
     *
     * Package creation matches the same rules the listing matched, and an asset rule needs the system and MIME
     * type, which no repository lookup carries. Reading them from the table the listing uses keeps both ends on
     * one source instead of resolving each path against the repository separately.
     *
     * @param siteId the Studio site id, matched against {@code site.site_id}.
     * @param paths the selected content paths; more than a page worth is fine, this is one statement.
     * @return one entry per path Studio knows, keyed by path; unknown paths are absent.
     */
    Map<String, Map> findItemsByPaths(String siteId, List<String> paths) {
        def wanted = (paths ?: []).collect { it?.toString()?.trim() }.findAll { it }.unique()
        if (!wanted) {
            return [:]
        }
        def placeholders = wanted.collect { '?' }.join(', ')
        return db.withSql { sql ->
            def rows = sql.rows(
                'SELECT i.path, i.label, i.content_type_id, i.system_type, i.mime_type ' +
                'FROM item i INNER JOIN site s ON i.site_id = s.id ' +
                "WHERE s.site_id = ? AND s.deleted = 0 AND i.path IN (${placeholders})",
                [siteId] + wanted
            )
            return rows.collectEntries { row ->
                [(row.path as String): [path         : row.path,
                                        label        : row.label,
                                        contentTypeId: row.content_type_id,
                                        systemType   : row.system_type,
                                        mimeType     : row.mime_type]]
            }
        }
    }

    /**
     * Excludes items that already sit in an active package created by the requesting user, because what has been
     * submitted does not need submitting again, while a package of someone else must not hide anyone's own work.
     *
     * The path comparison mirrors {@code WorkflowPackageAttachmentDao.expandContentPathVariants}: a page reaches
     * the attachments either as its index document or as the folder holding it, so comparing against
     * {@code item.path} alone would miss half of them.
     *
     * @return the clause; its two parameters are the site id and the user id, in that order.
     */
    private String ownActivePackageExclusion() {
        return 'NOT EXISTS (SELECT 1 FROM ' + db.table('wf_workflow_package_content_ref') + ' r ' +
            'INNER JOIN ' + db.table('wf_workflow_package') + ' p ' +
            'ON p.id = r.workflow_package_id AND p.site_id = r.site_id ' +
            "WHERE r.site_id = ? AND p.status = 'active' AND p.created_by = ? AND (" +
            'r.content_path = i.path ' +
            "OR (i.path LIKE '%/index.xml' AND CHAR_LENGTH(i.path) > " + INDEX_SUFFIX_LENGTH + ' ' +
            'AND r.content_path = SUBSTRING(i.path, 1, CHAR_LENGTH(i.path) - ' + INDEX_SUFFIX_LENGTH + ')) ' +
            "OR (LOCATE('.', i.path) = 0 AND r.content_path = CONCAT(i.path, '/index.xml'))))"
    }

    /**
     * Builds the OR-joined rule groups of both lists and appends their values to the argument list.
     *
     * @param contentTypeFilters content type rules, each an exact type or, with an empty type, every content item.
     * @param assetFilters static asset rules, each one MIME category or the union of them all.
     * @param args argument list of the surrounding query, extended in place.
     * @return the clause, or null when no rule is given and the groups would match nothing.
     */
    private static String buildRuleClause(List<Map> contentTypeFilters, List<Map> assetFilters, List args) {
        def groups = []
        def groupArgs = []

        for (filter in contentTypeFilters) {
            // A content type rule reaches content, which is everything under /site/ carrying a content type.
            def conditions = ['i.path LIKE ?']
            groupArgs << (PackageBuilderJson.CONTENT_PATH_PREFIX + '%')
            def contentType = filter?.contentType?.toString()?.trim()
            if (contentType) {
                conditions << 'i.content_type_id = ?'
                groupArgs << contentType
            } else {
                conditions << 'i.content_type_id IS NOT NULL'
            }
            appendPathCondition(filter, conditions, groupArgs)
            groups << '(' + conditions.join(' AND ') + ')'
        }

        for (filter in assetFilters) {
            def conditions = ['i.system_type = ?']
            groupArgs << PackageBuilderJson.ASSET_SYSTEM_TYPE
            // Without a category this is the union pattern of all categories.
            def mimePattern = AssetCategory.mimePattern(filter?.category?.toString())
            if (mimePattern) {
                conditions << 'i.mime_type RLIKE ?'
                groupArgs << mimePattern
            }
            appendPathCondition(filter, conditions, groupArgs)
            groups << '(' + conditions.join(' AND ') + ')'
        }

        if (!groups) {
            return null
        }
        args.addAll(groupArgs)
        return '(' + groups.join(' OR ') + ')'
    }

    /**
     * Adds the optional path pattern of a rule, anchored so that MariaDB matches the whole path the way
     * {@link plugins.org.rd.plugin.crafterwf.util.PathRegexMatcher} does when a package is created.
     *
     * Both ends read the same pattern, MariaDB here and Java there, so a pattern relying on a Java-only construct
     * can list an item that package creation then reports as skipped.
     *
     * @param filter the rule; without a pathRegex nothing is added.
     * @param conditions conditions of the rule group, extended in place.
     * @param groupArgs argument list of the rule groups, extended in place.
     */
    private static void appendPathCondition(Map filter, List conditions, List groupArgs) {
        def pathRegex = filter?.pathRegex?.toString()?.trim()
        if (!pathRegex) {
            return
        }
        // RLIKE matches anywhere in the value, hence the anchors.
        conditions << 'i.path RLIKE ?'
        groupArgs << ('^(?:' + pathRegex + ')$')
    }

    private static Map emptyPage(int page, int pageSize) {
        return [entries: [], total: 0, page: page, pageSize: pageSize, totalPages: 0,
                hasNextPage: false, hasPreviousPage: false]
    }

    private static Map toMap(def row) {
        return [
            path          : row.path,
            label         : row.label,
            contentTypeId : row.content_type_id,
            systemType    : row.system_type,
            mimeType      : row.mime_type,
            state         : row.state,
            previewUrl    : row.preview_url,
            lastModifiedOn: row.last_modified_on
        ]
    }
}
