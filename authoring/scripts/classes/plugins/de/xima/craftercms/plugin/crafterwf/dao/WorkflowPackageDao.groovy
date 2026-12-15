package plugins.de.xima.craftercms.plugin.crafterwf.dao

import plugins.de.xima.craftercms.plugin.crafterwf.db.WorkflowDb
import plugins.de.xima.craftercms.plugin.crafterwf.model.CommentTargetType

/**
 * Reads and writes workflow packages, including their position within a step, which a move changes under row locks.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowPackageDao {

    private static final BigDecimal POSITION_STRIDE = new BigDecimal('1000')

    private final WorkflowDb db

    WorkflowPackageDao(WorkflowDb db) {
        this.db = db
    }

    /**
     * Reads all packages of a workflow in board order.
     *
     * @param siteId the site the workflow belongs to.
     * @param workflowId the workflow to read.
     * @return the packages sorted by step and position, empty when the workflow has none.
     */
    List<Map> findByWorkflow(String siteId, String workflowId) {
        db.withSql { sql ->
            return sql.rows(
                'SELECT id, workflow_id, workflow_step_id, site_id, title, description, position, ' +
                'cover_color, due_on, created_by, created_by_username, created_on, modified_by, ' +
                'modified_on FROM ' +
                db.table('wf_workflow_package') +
                ' WHERE site_id = ? AND workflow_id = ? ' +
                'ORDER BY workflow_step_id, position ASC, created_on ASC, id ASC',
                [siteId, workflowId]
            ).collect { toMap(it) }
        }
    }

    Map findById(String siteId, String packageId) {
        db.withSql { sql ->
            def row = sql.firstRow(
                'SELECT id, workflow_id, workflow_step_id, site_id, title, description, position, ' +
                'cover_color, due_on, created_by, created_by_username, created_on, modified_by, ' +
                'modified_on FROM ' +
                db.table('wf_workflow_package') + ' WHERE site_id = ? AND id = ?',
                [siteId, packageId]
            )
            return row ? toMap(row) : null
        }
    }

    /**
     * Inserts a package behind the last package of its step.
     *
     * Two creates racing into an empty step both compute the first position, because there is no row to lock
     * yet, so the position alone is not unique there and the `created_on` plus `id` tiebreak of the read order
     * carries it until the next move renumbers the step.
     *
     * @param username creator name snapshot, may be null for system enrollment without a user context.
     * @return the inserted package as returned by {@link #findById}.
     */
    Map insertAtEnd(String siteId, String workflowId, String workflowStepId, String title, String description,
                    String coverColor, Long userId, String username) {
        def id = db.inTransaction { sql ->
            def ordered = readStepOrderForUpdate(sql, siteId, workflowStepId)
            def position = ordered ? (ordered.last().position as BigDecimal) + POSITION_STRIDE : POSITION_STRIDE
            return insertRow(sql, siteId, workflowId, workflowStepId, title, description, coverColor,
                position, userId, username)
        }
        return findById(siteId, id)
    }

    /**
     * Moves a package to the given index of a step and renumbers that step to gap-free multiples of 1000,
     * so that the index the board sends resolves to exactly one order.
     *
     * @param index target index within the step, counted without the moved package, past the end or below
     *              zero appends.
     * @return the moved package as returned by {@link #findById}.
     */
    Map moveIntoStepOrder(String siteId, String packageId, String workflowStepId, int index, Long userId) {
        db.inTransaction { sql ->
            def ordered = lockStepsForMove(sql, siteId, packageId, workflowStepId)
            def remaining = ordered
                .collect { it.id as String }
                .findAll { it != packageId }
            def target = (index < 0 || index > remaining.size()) ? remaining.size() : index
            remaining.add(target, packageId)
            applyStepOrder(sql, siteId, workflowStepId, remaining, packageId, userId)
        }
        return findById(siteId, packageId)
    }

    /**
     * Renumbers the packages of a step to gap-free multiples of 1000 without moving any of them.
     */
    void renumberStep(String siteId, String workflowStepId) {
        db.inTransaction { sql ->
            def ordered = readStepOrderForUpdate(sql, siteId, workflowStepId).collect { it.id as String }
            applyStepOrder(sql, siteId, workflowStepId, ordered, null, null)
        }
    }

    private String insertRow(sql, String siteId, String workflowId, String workflowStepId, String title,
                             String description, String coverColor, BigDecimal position, Long userId,
                             String username) {
        def id = WorkflowDb.uuid()
        def now = WorkflowDb.now()
        sql.executeInsert(
            'INSERT INTO ' + db.table('wf_workflow_package') +
            ' (id, workflow_id, workflow_step_id, site_id, title, description, position, cover_color, ' +
            'created_by, created_by_username, created_on, modified_by, modified_on) ' +
            'VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [id, workflowId, workflowStepId, siteId, title, description ?: '', position, coverColor,
             userId, username, now, userId, now]
        )
        return id
    }

    /**
     * Locks every row a move writes and returns the target step in board order.
     *
     * Besides the target step this covers the row of the moved package, which still sits in its source step.
     * Both steps are locked in ascending step id order, so two opposing cross-step moves cannot hold what the
     * other one is about to write and deadlock. The source step keeps its gaps, only the target is renumbered.
     *
     * @return rows of `id` and `position` of the target step, empty when it holds no package.
     */
    private List lockStepsForMove(sql, String siteId, String packageId, String workflowStepId) {
        def sourceStepId = sql.firstRow(
            'SELECT workflow_step_id FROM ' + db.table('wf_workflow_package') + ' WHERE site_id = ? AND id = ?',
            [siteId, packageId]
        )?.workflow_step_id as String
        def stepIds = [workflowStepId, sourceStepId].findAll { it }.unique().sort()
        def targetOrder = []
        stepIds.each { stepId ->
            def rows = readStepOrderForUpdate(sql, siteId, stepId)
            if (stepId == workflowStepId) {
                targetOrder = rows
            }
        }
        return targetOrder
    }

    /**
     * Reads the packages of a step in board order and locks them until the surrounding transaction ends.
     *
     * @return rows of `id` and `position`, empty when the step holds no package.
     */
    private List readStepOrderForUpdate(sql, String siteId, String workflowStepId) {
        return sql.rows(
            'SELECT id, position FROM ' + db.table('wf_workflow_package') +
            ' WHERE site_id = ? AND workflow_step_id = ? ' +
            'ORDER BY position ASC, created_on ASC, id ASC FOR UPDATE',
            [siteId, workflowStepId]
        )
    }

    /**
     * Writes `position` for every id in the given order, and the step plus modification stamp for the moved one.
     *
     * Siblings keep their modification stamp, otherwise a move would push foreign packages to the top of every
     * change view and destabilize the `created_on` tiebreak.
     *
     * @param orderedIds package ids in their target order, the index decides the position.
     * @param movedPackageId the package that changes its step, or null when only renumbering.
     * @param userId modifying user, only read when a package is moved.
     */
    private void applyStepOrder(sql, String siteId, String workflowStepId, List<String> orderedIds,
                                String movedPackageId, Long userId) {
        def now = WorkflowDb.now()
        orderedIds.eachWithIndex { id, idx ->
            def position = POSITION_STRIDE * (idx + 1)
            if (id == movedPackageId) {
                sql.executeUpdate(
                    'UPDATE ' + db.table('wf_workflow_package') +
                    ' SET workflow_step_id = ?, position = ?, modified_by = ?, modified_on = ? ' +
                    'WHERE site_id = ? AND id = ?',
                    [workflowStepId, position, userId, now, siteId, id]
                )
            } else {
                sql.executeUpdate(
                    'UPDATE ' + db.table('wf_workflow_package') +
                    ' SET position = ? WHERE site_id = ? AND id = ?',
                    [position, siteId, id]
                )
            }
        }
    }

    void updateTitle(String siteId, String packageId, String title, Long userId) {
        def now = WorkflowDb.now()
        db.withSql { sql ->
            sql.executeUpdate(
                'UPDATE ' + db.table('wf_workflow_package') +
                ' SET title = ?, modified_by = ?, modified_on = ? WHERE site_id = ? AND id = ?',
                [title, userId, now, siteId, packageId]
            )
        }
    }

    void updateDueOn(String siteId, String packageId, Date dueOn, Long userId) {
        def now = WorkflowDb.now()
        db.withSql { sql ->
            sql.executeUpdate(
                'UPDATE ' + db.table('wf_workflow_package') +
                ' SET due_on = ?, modified_by = ?, modified_on = ? WHERE site_id = ? AND id = ?',
                [dueOn, userId, now, siteId, packageId]
            )
        }
    }

    void updateDescription(String siteId, String packageId, String description, Long userId) {
        def now = WorkflowDb.now()
        db.withSql { sql ->
            sql.executeUpdate(
                'UPDATE ' + db.table('wf_workflow_package') +
                ' SET description = ?, modified_by = ?, modified_on = ? WHERE site_id = ? AND id = ?',
                [description ?: '', userId, now, siteId, packageId]
            )
        }
    }

    /**
     * Deletes a package with its notifications, its comments and its content references in one transaction, so that
     * either all of them are gone or nothing changed, leaving audit entries and the site's content untouched.
     *
     * @param siteId the site the package belongs to.
     * @param packageId the package to delete.
     * @return true when the package existed and was deleted.
     */
    boolean delete(String siteId, String packageId) {
        return db.inTransaction { sql ->
            deleteDependentRows(sql, siteId, packageId)
            return sql.executeUpdate(
                'DELETE FROM ' + db.table('wf_workflow_package') + ' WHERE site_id = ? AND id = ?',
                [siteId, packageId]
            ) > 0
        }
    }

    /**
     * Deletes the notifications and comments that target a package and its content references, on the given connection
     * instead of through their DAOs so that they share the package's transaction.
     *
     * @param sql connection of the running transaction.
     * @param siteId the site the package belongs to.
     * @param packageId the package whose rows are deleted.
     */
    private void deleteDependentRows(sql, String siteId, String packageId) {
        sql.executeUpdate(
            'DELETE FROM ' + db.table('wf_notification') + ' WHERE site_id = ? AND target_type = ? AND target_id = ?',
            [siteId, CommentTargetType.WORKFLOW_PACKAGE, packageId]
        )
        sql.executeUpdate(
            'DELETE FROM ' + db.table('wf_comment') + ' WHERE site_id = ? AND target_type = ? AND target_id = ?',
            [siteId, CommentTargetType.WORKFLOW_PACKAGE, packageId]
        )
        sql.executeUpdate(
            'DELETE FROM ' + db.table('wf_workflow_package_content_ref') + ' WHERE site_id = ? AND workflow_package_id = ?',
            [siteId, packageId]
        )
    }

    /**
     * Counts the content references attached to a package and its comments that are not archived.
     *
     * @param siteId the site the package belongs to
     * @param packageId the package to count for
     * @return a map with the counts under {@code attachments} and {@code comments}, both 0 for an unknown package
     */
    Map countAttachments(String siteId, String packageId) {
        db.withSql { sql ->
            def content = sql.firstRow(
                'SELECT COUNT(*) AS c FROM ' + db.table('wf_workflow_package_content_ref') +
                ' WHERE site_id = ? AND workflow_package_id = ?',
                [siteId, packageId]
            )?.c ?: 0
            def comments = sql.firstRow(
                'SELECT COUNT(*) AS c FROM ' + db.table('wf_comment') +
                ' WHERE site_id = ? AND target_type = ? AND target_id = ? AND archived_on IS NULL',
                [siteId, 'workflow_package', packageId]
            )?.c ?: 0
            return [attachments: content as int, comments: comments as int]
        }
    }

    /**
     * Counts the packages of a workflow.
     *
     * @param siteId the site the workflow belongs to.
     * @param workflowId the workflow.
     * @return the number of packages, 0 for an unknown workflow.
     */
    int countByWorkflow(String siteId, String workflowId) {
        db.withSql { sql ->
            return (sql.firstRow(
                'SELECT COUNT(*) AS c FROM ' + db.table('wf_workflow_package') +
                ' WHERE site_id = ? AND workflow_id = ?',
                [siteId, workflowId]
            )?.c ?: 0) as int
        }
    }

    /**
     * Counts the packages on a step.
     *
     * @param siteId the site the step belongs to.
     * @param workflowStepId the step.
     * @return the number of packages, 0 for an unknown step.
     */
    int countByStep(String siteId, String workflowStepId) {
        db.withSql { sql ->
            return (sql.firstRow(
                'SELECT COUNT(*) AS c FROM ' + db.table('wf_workflow_package') +
                ' WHERE site_id = ? AND workflow_step_id = ?',
                [siteId, workflowStepId]
            )?.c ?: 0) as int
        }
    }

    /**
     * Finds the most recently changed package of a workflow with exactly the given title.
     *
     * @param siteId the site the workflow belongs to.
     * @param workflowId the workflow to search.
     * @param title compared after trimming, a blank title finds nothing.
     * @return the package, or null when none matches.
     */
    Map findByWorkflowAndTitle(String siteId, String workflowId, String title) {
        if (!title?.trim()) {
            return null
        }
        db.withSql { sql ->
            def row = sql.firstRow(
                'SELECT id, workflow_id, workflow_step_id, site_id, title, description, position, ' +
                'cover_color, due_on, created_by, created_by_username, created_on, modified_by, ' +
                'modified_on FROM ' +
                db.table('wf_workflow_package') +
                ' WHERE site_id = ? AND workflow_id = ? AND title = ? ' +
                'ORDER BY modified_on DESC LIMIT 1',
                [siteId, workflowId, title.trim()]
            )
            return row ? toMap(row) : null
        }
    }

    /**
     * Finds the most recently changed package of a workflow that holds the given content.
     *
     * @param siteId the site the workflow belongs to.
     * @param workflowId the workflow to search.
     * @param contentPath compared after trimming, a blank path finds nothing.
     * @return the package, or null when none matches.
     */
    Map findByWorkflowAndContentPath(String siteId, String workflowId, String contentPath) {
        if (!contentPath?.trim()) {
            return null
        }
        db.withSql { sql ->
            def row = sql.firstRow(
                'SELECT p.id, p.workflow_id, p.workflow_step_id, p.site_id, p.title, p.description, p.position, ' +
                'p.cover_color, p.due_on, p.created_by, p.created_by_username, p.created_on, ' +
                'p.modified_by, p.modified_on ' +
                'FROM ' + db.table('wf_workflow_package') + ' p ' +
                'INNER JOIN ' + db.table('wf_workflow_package_content_ref') + ' r ' +
                'ON r.workflow_package_id = p.id AND r.site_id = p.site_id ' +
                'WHERE p.site_id = ? AND p.workflow_id = ? AND r.content_path = ? ' +
                'ORDER BY p.modified_on DESC LIMIT 1',
                [siteId, workflowId, contentPath.trim()]
            )
            return row ? toMap(row) : null
        }
    }

    void reassignPackagesStep(String siteId, String fromStepId, String toStepId, Long userId) {
        def now = WorkflowDb.now()
        db.withSql { sql ->
            sql.executeUpdate(
                'UPDATE ' + db.table('wf_workflow_package') +
                ' SET workflow_step_id = ?, modified_by = ?, modified_on = ? ' +
                'WHERE site_id = ? AND workflow_step_id = ?',
                [toStepId, userId, now, siteId, fromStepId]
            )
        }
    }

    private static Map toMap(row) {
        return [
            id                  : row.id,
            workflow_id         : row.workflow_id,
            workflow_step_id    : row.workflow_step_id,
            site_id             : row.site_id,
            title               : row.title,
            description         : row.description,
            position            : row.position,
            cover_color         : row.cover_color,
            due_on              : row.due_on,
            created_by          : row.created_by,
            created_by_username : row.created_by_username,
            created_on          : row.created_on,
            modified_by         : row.modified_by,
            modified_on         : row.modified_on
        ]
    }
}
