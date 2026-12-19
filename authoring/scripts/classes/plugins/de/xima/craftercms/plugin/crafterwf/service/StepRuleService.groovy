package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.rest.AccessDeniedException
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.util.ContentTypeSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.PathPatternMatcher
import plugins.de.xima.craftercms.plugin.crafterwf.util.SiteRoleSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.StepRuleJson

/**
 * Checks the rules of a step around a move: whether the user is responsible for the step a package leaves and whether
 * the content rule of the step it enters accepts the package.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class StepRuleService {

    static final String CONTENT_BLOCKED_MESSAGE =
        'Content associated with package not allowed in Step'

    private final SiteRoleSupport siteRoleSupport
    private final ContentTypeSupport contentTypeSupport
    private final WorkflowPackageAttachmentDao attachmentDao

    StepRuleService(SiteRoleSupport siteRoleSupport, ContentTypeSupport contentTypeSupport,
                    WorkflowPackageAttachmentDao attachmentDao) {
        this.siteRoleSupport = siteRoleSupport
        this.contentTypeSupport = contentTypeSupport
        this.attachmentDao = attachmentDao
    }

    /**
     * Ensures the signed-in user may move a package out of a step, which a step with responsible roles allows only to users
     * having one of them in the site, compared case-insensitively and without an exception for any role.
     *
     * @param siteId the site whose role mapping resolves the user's roles, loaded only when the step has responsible roles.
     * @param step the step the package leaves.
     * @throws AccessDeniedException with NOT_RESPONSIBLE_FOR_STEP and the step id when the user has none of the roles.
     */
    void requireResponsibleForStep(String siteId, Map step) {
        def responsibleRoles = StepRuleJson.parseResponsibleRoles(step)
        if (!responsibleRoles) {
            return
        }
        def userRoles = siteRoleSupport.getCurrentUserRoleNames(siteId).collect { it.toLowerCase() } as Set
        if (responsibleRoles.any { userRoles.contains(it.toLowerCase()) }) {
            return
        }
        throw new AccessDeniedException(
            ApiErrorCode.NOT_RESPONSIBLE_FOR_STEP,
            [workflowStepId: step.id as String],
            "Not responsible for step ${step.id}"
        )
    }

    /**
     * Checks whether a step accepts a package moving into it, which only its content rule decides.
     *
     * @param siteId the site of the package.
     * @param step the target step.
     * @param workflowPackageId the package to move.
     * @return `allowed` true, or false with the reason and the offending content as {@link #validateContentRule} builds it.
     */
    Map validateMoveToStep(String siteId, Map step, String workflowPackageId) {
        return validateContentRule(siteId, step, workflowPackageId)
    }

    Map validateContentRule(String siteId, Map step, String workflowPackageId) {
        def rule = StepRuleJson.parseContentRule(step)
        if (rule.mode == 'all') {
            return [allowed: true]
        }
        def paths = rule.pathPatterns
        def types = rule.contentTypes
        if (!paths && !types) {
            return [allowed: true]
        }
        def refs = attachmentDao.findContentRefs(siteId, workflowPackageId)
        if (!refs) {
            return [allowed: true]
        }
        for (def ref in refs) {
            def contentPath = ref.content_path as String
            if (!contentPath?.trim()) {
                continue
            }
            def contentType = ref.content_type ?: contentTypeSupport.resolveContentType(siteId, contentPath)
            def pathMatch = paths ? PathPatternMatcher.matchesAny(contentPath, paths) : false
            def typeMatch = types && contentType ? types.any { configured ->
                contentType == configured || contentType.endsWith(configured)
            } : false
            if (!pathMatch && !typeMatch) {
                return blocked(
                    CONTENT_BLOCKED_MESSAGE,
                    'content',
                    rule,
                    contentPath,
                    contentType
                )
            }
        }
        return [allowed: true]
    }

    private static Map blocked(String message, String ruleType, Map rule, String contentPath = null, String contentType = null) {
        def result = [
            allowed      : false,
            reason       : message,
            userMessage  : message,
            ruleType     : ruleType,
            rule         : rule
        ]
        if (contentPath) {
            result.contentPath = contentPath
        }
        if (contentType) {
            result.contentType = contentType
        }
        return result
    }
}
