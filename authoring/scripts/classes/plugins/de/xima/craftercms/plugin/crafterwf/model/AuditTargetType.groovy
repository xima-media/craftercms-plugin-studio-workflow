package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * Kinds of object an audit log entry can refer to, as stored in {@code wf_audit_log.target_type}.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class AuditTargetType {

    /** A workflow definition, the target ID is the workflow ID. */
    static final String WORKFLOW = 'workflow'
    /** A workflow package, the target ID is the package ID. */
    static final String PACKAGE = 'package'
    /** A content item, the target ID is its path. */
    static final String CONTENT = 'content'

    /** Every target type, in the spelling stored and accepted as filter by the API. */
    static final List<String> VALUES = [WORKFLOW, PACKAGE, CONTENT].asImmutable()

    /**
     * Validates a target type before it is recorded, ignoring case and surrounding whitespace.
     *
     * @param value the target type to check, may be null or blank.
     * @return the target type in lower case, null for a missing value.
     * @throws IllegalArgumentException when the value is none of the known target types.
     */
    static String normalize(String value) {
        def trimmed = value?.trim()
        if (!trimmed) {
            return null
        }
        def lowerCase = trimmed.toLowerCase()
        if (!(lowerCase in VALUES)) {
            throw new IllegalArgumentException("Invalid audit target type: ${value}")
        }
        return lowerCase
    }
}
