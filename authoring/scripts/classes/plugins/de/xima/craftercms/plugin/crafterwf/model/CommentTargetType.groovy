package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * Kinds of object a comment can be attached to: a workflow package or a content item.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class CommentTargetType {

    /** The comment belongs to a workflow package, the target ID is the package ID. */
    static final String WORKFLOW_PACKAGE = 'workflow_package'
    /** The comment belongs to a content item, the target ID is its content path. */
    static final String CONTENT = 'content'

    /**
     * Tells whether a value names one of the target types.
     *
     * @param value the value to check, may be null.
     * @return true for {@link #WORKFLOW_PACKAGE} or {@link #CONTENT}, false otherwise.
     */
    static boolean isKnown(String value) {
        return value == WORKFLOW_PACKAGE || value == CONTENT
    }
}
