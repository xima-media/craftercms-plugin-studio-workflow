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

    Map record(String siteId, Long userId, String username, String operation,
               String targetType, String targetId, String note) {
        def safeUsername = username?.trim() ?: 'unknown'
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
