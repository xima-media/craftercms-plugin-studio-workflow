package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * Kinds of object an audit log entry can refer to, as stored in {@code wf_audit_log.target_type}.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class AuditTargetType {

    static final String WORKFLOW = 'workflow'
    static final String PACKAGE = 'package'
    static final String CONTENT = 'content'

    /**
     * Validates a target type before it is recorded or searched for, ignoring case and surrounding whitespace.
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
        switch (trimmed.toLowerCase()) {
            case WORKFLOW:
            case PACKAGE:
            case CONTENT:
                return trimmed.toLowerCase()
            default:
                throw new IllegalArgumentException("Invalid audit target type: ${value}")
        }
    }
}
