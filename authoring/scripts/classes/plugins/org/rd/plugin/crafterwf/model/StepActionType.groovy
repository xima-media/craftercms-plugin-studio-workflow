package plugins.org.rd.plugin.crafterwf.model

/**
 * Automatic actions a workflow step runs when a package enters it, as stored in the `actionType` field of a step in
 * the workflow definition, together with the helpers that classify and label them.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class StepActionType {

    /** The step runs no automatic action. */
    static final String NONE = 'none'
    /** Submits the package's content to Studio's own workflow for publishing to staging. */
    static final String REQUEST_PUBLISH_STAGING = 'request_publish_staging'
    /** Submits the package's content to Studio's own workflow for publishing to live. */
    static final String REQUEST_PUBLISH_LIVE = 'request_publish_live'
    /** Publishes the package's content to staging. */
    static final String PUBLISH_STAGING = 'publish_staging'
    /** Publishes the package's content to live. */
    static final String PUBLISH_LIVE = 'publish_live'
    /** Archives the package. */
    static final String ARCHIVE_PACKAGE = 'archive_package'

    private static final Set<String> ALL = [
        NONE,
        REQUEST_PUBLISH_STAGING,
        REQUEST_PUBLISH_LIVE,
        PUBLISH_STAGING,
        PUBLISH_LIVE,
        ARCHIVE_PACKAGE
    ] as Set

    /**
     * Reduces a stored action value to a known action that does something.
     *
     * @param value the raw `actionType` of a step, may be null.
     * @return the trimmed action, or null for {@link #NONE}, blank and unknown values.
     */
    static String normalize(def value) {
        def type = value?.toString()?.trim()
        if (!type || type == 'null') {
            return null
        }
        return ALL.contains(type) && type != NONE ? type : null
    }

    /**
     * Tells whether a step with this action runs anything at all.
     *
     * @param actionType the raw action value, may be null.
     * @return true for every known action except {@link #NONE}.
     */
    static boolean isActionStep(String actionType) {
        return normalize(actionType) != null
    }

    /**
     * Tells whether the action publishes or submits content, as opposed to archiving the package.
     *
     * @param actionType the raw action value, may be null.
     * @return true for the publish and request publish actions.
     */
    static boolean isPublishAction(String actionType) {
        def type = normalize(actionType)
        return type != null && type != ARCHIVE_PACKAGE
    }

    /**
     * Tells whether the action archives the package.
     *
     * @param actionType the raw action value, may be null.
     * @return true only for {@link #ARCHIVE_PACKAGE}.
     */
    static boolean isArchiveAction(String actionType) {
        return normalize(actionType) == ARCHIVE_PACKAGE
    }

    /**
     * Tells whether the action targets the staging environment, which the site must have enabled.
     *
     * @param actionType an already normalized action value.
     * @return true for the staging variants of publish and request publish.
     */
    static boolean requiresStaging(String actionType) {
        return actionType == REQUEST_PUBLISH_STAGING || actionType == PUBLISH_STAGING
    }

    /**
     * Returns the English label of an action for log messages, audit notes and error texts.
     *
     * @param actionType an already normalized action value, may be null.
     * @return the label, the value itself when it is unknown, or a generic label for null.
     */
    static String displayLabel(String actionType) {
        switch (actionType) {
            case REQUEST_PUBLISH_STAGING: return 'Request publish to staging'
            case REQUEST_PUBLISH_LIVE: return 'Request publish to live'
            case PUBLISH_STAGING: return 'Publish to staging'
            case PUBLISH_LIVE: return 'Publish to live'
            case ARCHIVE_PACKAGE: return 'Archive package'
            default: return actionType ?: 'Step action'
        }
    }
}
