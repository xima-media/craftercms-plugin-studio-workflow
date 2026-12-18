package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.AuditLogDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditTargetType

/**
 * Records plugin actions in the audit log and searches it with filters and paging.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class AuditLogService {

    private final AuditLogDao auditLogDao

    AuditLogService(AuditLogDao auditLogDao) {
        this.auditLogDao = auditLogDao
    }

    /**
     * Records one action of a user in the audit log.
     *
     * @param siteId the site the action belongs to.
     * @param userId the Studio user ID of the acting user, may be null.
     * @param username the acting user's name, required.
     * @param operation the action, one of {@link plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation}.
     * @param targetType the kind of target, normalized by {@link AuditTargetType#normalize}.
     * @param targetId the ID or path of the target, required.
     * @param note a readable description of the action, may be null.
     * @return the stored entry.
     * @throws IllegalArgumentException when username, operation or targetId is blank.
     */
    Map record(String siteId, Long userId, String username, String operation,
               String targetType, String targetId, String note) {
        def safeUsername = username?.trim()
        if (!safeUsername) {
            throw new IllegalArgumentException('username is required')
        }
        def safeOperation = operation?.trim()
        if (!safeOperation) {
            throw new IllegalArgumentException('operation is required')
        }
        def safeTargetType = AuditTargetType.normalize(targetType)
        def safeTargetId = targetId?.trim()
        if (!safeTargetId) {
            throw new IllegalArgumentException('targetId is required')
        }
        def entry = auditLogDao.insert(
            siteId,
            userId,
            safeUsername,
            safeOperation,
            safeTargetType,
            safeTargetId,
            note?.trim()
        )
        return toDto(entry)
    }

    Map search(String siteId, Map filters) {
        def result = auditLogDao.search(siteId, filters ?: [:])
        return [
            entries          : result.entries.collect { toDto(it) },
            total            : result.total,
            page             : result.page,
            pageSize         : result.pageSize,
            totalPages       : result.totalPages,
            hasNextPage      : result.hasNextPage,
            hasPreviousPage  : result.hasPreviousPage
        ]
    }

    private static Map toDto(Map row) {
        return [
            id         : row.id,
            siteId     : row.siteId,
            userId     : row.userId,
            username   : row.username,
            operation  : row.operation,
            targetType : row.targetType,
            targetId   : row.targetId,
            note       : row.note,
            createdOn  : row.createdOn
        ]
    }
}
