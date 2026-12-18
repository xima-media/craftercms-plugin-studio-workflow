package plugins.de.xima.craftercms.plugin.crafterwf.rest

/**
 * Error codes the plugin's REST endpoints return in {@code result.error.code}, which the frontend maps to a translated
 * message and which therefore must not change once released.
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
    /** The site has no workflow definition at all. */
    static final String NO_WORKFLOW = 'NO_WORKFLOW'
    /** The plugin's database schema is missing or outdated, an administrator has to install or update it. */
    static final String SCHEMA_NOT_READY = 'SCHEMA_NOT_READY'
    /** Studio's database user lacks the privileges to create or migrate the plugin's schema. */
    static final String SCHEMA_PRIVILEGES_MISSING = 'SCHEMA_PRIVILEGES_MISSING'
    /** Another call holds the schema migration lock, the installation can be retried later. */
    static final String SCHEMA_MIGRATION_LOCKED = 'SCHEMA_MIGRATION_LOCKED'
    /** The request failed for a reason the endpoint does not expect, the cause is only in the log. */
    static final String INTERNAL_ERROR = 'INTERNAL_ERROR'
}
