package plugins.de.xima.craftercms.plugin.crafterwf.model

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
    /** Publishes the package's content to staging. */
    static final String PUBLISH_STAGING = 'publish_staging'
    /** Publishes the package's content to live. */
    static final String PUBLISH_LIVE = 'publish_live'
    /** Removes the package with its dependent data from workflow and database. */
    static final String REMOVE_PACKAGE = 'remove_package'

    private static final Set<String> ALL = [
        NONE,
        PUBLISH_STAGING,
        PUBLISH_LIVE,
        REMOVE_PACKAGE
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
     * Tells whether the action publishes content, as opposed to removing the package.
     *
     * @param actionType the raw action value, may be null.
     * @return true for {@link #PUBLISH_STAGING} and {@link #PUBLISH_LIVE}.
     */
    static boolean isPublishAction(String actionType) {
        def type = normalize(actionType)
        return type != null && type != REMOVE_PACKAGE
    }

    /**
     * Tells whether the action removes the package.
     *
     * @param actionType the raw action value, may be null.
     * @return true only for {@link #REMOVE_PACKAGE}.
     */
    static boolean isRemoveAction(String actionType) {
        return normalize(actionType) == REMOVE_PACKAGE
    }

    /**
     * Tells whether the action targets the staging environment, which the site must have enabled.
     *
     * @param actionType an already normalized action value.
     * @return true only for {@link #PUBLISH_STAGING}.
     */
    static boolean requiresStaging(String actionType) {
        return actionType == PUBLISH_STAGING
    }

    /**
     * Returns the English label of an action for log messages, audit notes and error texts.
     *
     * @param actionType an already normalized action value, may be null.
     * @return the label, the value itself when it is unknown, or a generic label for null.
     */
    static String displayLabel(String actionType) {
        switch (actionType) {
            case PUBLISH_STAGING: return 'Publish to staging'
            case PUBLISH_LIVE: return 'Publish to live'
            case REMOVE_PACKAGE: return 'Remove package'
            default: return actionType ?: 'Step action'
        }
    }
}
