package plugins.de.xima.craftercms.plugin.crafterwf.rest

/**
 * Error codes the plugin's REST endpoints return in {@code result.error.code}, or for a failed step action or a blocked
 * move in {@code result.stepActionError} or {@code result.moveBlocked}, which the frontend maps to a translated message
 * and which therefore must not change once released.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class ApiErrorCode {

    /** A required parameter is absent or blank, its name in {@code params.name}. */
    static final String MISSING_PARAMETER = 'MISSING_PARAMETER'
    /** A parameter has a value of the wrong format, its name in {@code params.name}. */
    static final String INVALID_PARAMETER = 'INVALID_PARAMETER'
    /** No package with the given ID exists in the site, the ID in {@code params.workflowPackageId}. */
    static final String PACKAGE_NOT_FOUND = 'PACKAGE_NOT_FOUND'
    /** The package has no attachment with the given ID, the ID in {@code params.attachmentId}. */
    static final String ATTACHMENT_NOT_FOUND = 'ATTACHMENT_NOT_FOUND'
    /** No comment with the given ID exists in the site, the ID in {@code params.commentId}. */
    static final String COMMENT_NOT_FOUND = 'COMMENT_NOT_FOUND'
    /** The signed-in user has no notification with the given ID in the site, the ID in {@code params.notificationId}. */
    static final String NOTIFICATION_NOT_FOUND = 'NOTIFICATION_NOT_FOUND'
    /** No workflow definition with the given ID exists in the site, the ID in {@code params.workflowId}. */
    static final String WORKFLOW_NOT_FOUND = 'WORKFLOW_NOT_FOUND'
    /** The workflow still holds packages and cannot be deleted, their number in {@code params.packageCount}. */
    static final String WORKFLOW_HAS_PACKAGES = 'WORKFLOW_HAS_PACKAGES'
    /** No step with the given ID exists in the workflow, the ID in {@code params.workflowStepId}. */
    static final String STEP_NOT_FOUND = 'STEP_NOT_FOUND'
    /** The step does not allow adding packages, its ID in {@code params.workflowStepId}. */
    static final String ADD_PACKAGE_NOT_ALLOWED = 'ADD_PACKAGE_NOT_ALLOWED'
    /** The caller has none of the roles responsible for the package's step, which is in {@code params.workflowStepId}. */
    static final String NOT_RESPONSIBLE_FOR_STEP = 'NOT_RESPONSIBLE_FOR_STEP'
    /** The signed-in user lacks write permission on the recycle bin root and may not use the recycle bin. */
    static final String RECYCLE_BIN_ACCESS_DENIED = 'RECYCLE_BIN_ACCESS_DENIED'
    /** The signed-in user may not delete the content at the path in {@code params.path}, so may not bin or purge it. */
    static final String RECYCLE_BIN_CONTENT_DENIED = 'RECYCLE_BIN_CONTENT_DENIED'
    /** No recycle bin entry with the given ID exists in the site, the ID in {@code params.id}. */
    static final String RECYCLE_BIN_ITEM_NOT_FOUND = 'RECYCLE_BIN_ITEM_NOT_FOUND'
    /** No content exists at the path in {@code params.path}. */
    static final String CONTENT_NOT_FOUND = 'CONTENT_NOT_FOUND'
    /** The recycle bin entry in {@code params.id} was already restored or purged, its state in {@code params.state}. */
    static final String RECYCLE_BIN_ITEM_NOT_BINNED = 'RECYCLE_BIN_ITEM_NOT_BINNED'
    /** The path in {@code params.path} lies in the recycle bin or its content is already binned. */
    static final String RECYCLE_BIN_ALREADY_BINNED = 'RECYCLE_BIN_ALREADY_BINNED'
    /** Content now exists at the entry's original path in {@code params.originalPath}, restoring needs confirmation. */
    static final String RESTORE_PATH_TAKEN = 'RESTORE_PATH_TAKEN'
    /** The binned content of the entry in {@code params.id} no longer exists in the recycle bin. */
    static final String BINNED_CONTENT_MISSING = 'BINNED_CONTENT_MISSING'
    /** The site has no workflow definition at all. */
    static final String NO_WORKFLOW = 'NO_WORKFLOW'
    /** The step's action publishes to staging, which the site has not enabled, the step in {@code params.workflowStepId}. */
    static final String STEP_ACTION_STAGING_DISABLED = 'STEP_ACTION_STAGING_DISABLED'
    /** The package has no publishable content below /site/ for the step in {@code params.workflowStepId} to publish. */
    static final String STEP_ACTION_NO_CONTENT = 'STEP_ACTION_NO_CONTENT'
    /** Studio denied the publish of the step's action for lack of permission, the step in {@code params.workflowStepId}. */
    static final String STEP_ACTION_PUBLISH_NOT_PERMITTED = 'STEP_ACTION_PUBLISH_NOT_PERMITTED'
    /** Studio failed to publish for the step's action for another reason, the step in {@code params.workflowStepId}. */
    static final String STEP_ACTION_PUBLISH_FAILED = 'STEP_ACTION_PUBLISH_FAILED'
    /** The success step configured in {@code params.successStepId} does not exist, the step in {@code params.workflowStepId}. */
    static final String STEP_ACTION_INVALID_SUCCESS_STEP = 'STEP_ACTION_INVALID_SUCCESS_STEP'
    /** Removing the package on the remove step in {@code params.workflowStepId} failed. */
    static final String STEP_ACTION_REMOVE_FAILED = 'STEP_ACTION_REMOVE_FAILED'
    /** A chain of step actions entered the step in {@code params.workflowStepId} a third time and stopped there. */
    static final String STEP_ACTION_LOOP = 'STEP_ACTION_LOOP'
    /** The action of the step in {@code params.workflowStepId} failed for a reason without a code of its own. */
    static final String STEP_ACTION_FAILED = 'STEP_ACTION_FAILED'
    /** The transitions of the package's step do not include the target step in {@code params.workflowStepId}. */
    static final String MOVE_TRANSITION_NOT_ALLOWED = 'MOVE_TRANSITION_NOT_ALLOWED'
    /** The content rule of the target step in {@code params.workflowStepId} rejects the content in {@code params.contentPath}. */
    static final String MOVE_CONTENT_NOT_ALLOWED = 'MOVE_CONTENT_NOT_ALLOWED'
    /** The plugin's database schema is missing or outdated, an administrator has to install or update it. */
    static final String SCHEMA_NOT_READY = 'SCHEMA_NOT_READY'
    /** Studio's database user lacks the privileges to create or migrate the plugin's schema. */
    static final String SCHEMA_PRIVILEGES_MISSING = 'SCHEMA_PRIVILEGES_MISSING'
    /** Another call holds the schema migration lock, the installation can be retried later. */
    static final String SCHEMA_MIGRATION_LOCKED = 'SCHEMA_MIGRATION_LOCKED'
    /** The request failed for a reason the endpoint does not expect, the cause is only in the log. */
    static final String INTERNAL_ERROR = 'INTERNAL_ERROR'
}
