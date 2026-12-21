package plugins.de.xima.craftercms.plugin.crafterwf.service

import plugins.de.xima.craftercms.plugin.crafterwf.dao.AuditLogDao
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation
import plugins.de.xima.craftercms.plugin.crafterwf.model.AuditTargetType
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport

/**
 * Records plugin actions in the audit log and searches it with filters and paging.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class AuditLogService {

    /** Upper bound of {@code pageSize} in {@link #search}, so a search cannot read the whole table. */
    static final int MAX_PAGE_SIZE = 200

    private static final List<String> SORT_ORDERS = ['asc', 'desc'].asImmutable()

    private final AuditLogDao auditLogDao
    private final StudioUserSupport studioUserSupport

    AuditLogService(AuditLogDao auditLogDao, StudioUserSupport studioUserSupport) {
        this.auditLogDao = auditLogDao
        this.studioUserSupport = studioUserSupport
    }

    /**
     * Records one action of a user in the audit log.
     *
     * @param siteId the site the action belongs to.
     * @param currentUser the user who performs the action, required.
     * @param operation the action, one of {@link plugins.de.xima.craftercms.plugin.crafterwf.model.AuditOperation}.
     * @param targetType the kind of target, normalized by {@link AuditTargetType#normalize}.
     * @param targetId the ID or path of the target, required.
     * @param note a readable description of the action, may be null.
     * @throws IllegalArgumentException when currentUser is null or operation or targetId is blank.
     */
    void record(String siteId, CurrentUser currentUser, String operation,
                String targetType, String targetId, String note) {
        CurrentUser.require(currentUser)
        def safeOperation = operation?.trim()
        if (!safeOperation) {
            throw new IllegalArgumentException('operation is required')
        }
        def safeTargetType = AuditTargetType.normalize(targetType)
        def safeTargetId = targetId?.trim()
        if (!safeTargetId) {
            throw new IllegalArgumentException('targetId is required')
        }
        auditLogDao.insert(
            siteId,
            currentUser.id,
            currentUser.username,
            safeOperation,
            safeTargetType,
            safeTargetId,
            note?.trim()
        )
    }

    /**
     * Searches the audit log of a site by the exact {@code username}, {@code operation}, {@code targetType} and
     * {@code targetId}, by {@code q} in note, username, target ID and operation and by the inclusive bounds
     * {@code fromDate} and {@code toDate}, sorted by {@code sortBy} and {@code sortOrder} and cut to {@code page}. A sort
     * by user follows the shown name across all pages, see {@link StudioUserSupport#sortByDisplayName}. The values are
     * compared exactly: a page from 1, a pageSize up to {@link #MAX_PAGE_SIZE}, a key of
     * {@link AuditLogDao#SORT_COLUMNS}, asc or desc and a value of {@link AuditOperation#VALUES} or
     * {@link AuditTargetType#VALUES}.
     *
     * @param siteId the site whose entries are searched.
     * @param filters the values named above under their names, a null filter left out.
     * @return the page under {@code entries}, each user as a person resolved once for the page, with total, page,
     *     pageSize, totalPages, hasNextPage and hasPreviousPage.
     * @throws InvalidInputException with INVALID_PARAMETER naming the first value outside its allowed range.
     */
    Map search(String siteId, Map filters) {
        if (!(filters.page instanceof Integer) || filters.page < 1) {
            throw invalid('page', 'page must be at least 1')
        }
        if (!(filters.pageSize instanceof Integer) || filters.pageSize < 1 || filters.pageSize > MAX_PAGE_SIZE) {
            throw invalid('pageSize', "pageSize must be from 1 to ${MAX_PAGE_SIZE}".toString())
        }
        requireAllowed('sortBy', filters.sortBy, AuditLogDao.SORT_COLUMNS.keySet())
        requireAllowed('sortOrder', filters.sortOrder, SORT_ORDERS)
        if (filters.operation != null) {
            requireAllowed('operation', filters.operation, AuditOperation.VALUES)
        }
        if (filters.targetType != null) {
            requireAllowed('targetType', filters.targetType, AuditTargetType.VALUES)
        }
        List<String> userOrder = null
        Map<String, Map> users = null
        if (filters.sortBy in AuditLogDao.USER_SORT_FIELDS) {
            // The users of all matching entries cover those of the page, so they are resolved only once.
            def usernames = auditLogDao.findDistinctUsernames(siteId, filters)
            users = studioUserSupport.resolvePersons(usernames)
            userOrder = StudioUserSupport.sortByDisplayName(usernames, users)
        }
        def result = auditLogDao.search(siteId, filters, userOrder)
        if (users == null) {
            users = studioUserSupport.resolvePersons(result.entries.collect { it.username as String })
        }
        return [
            entries          : result.entries.collect { toDto(it, StudioUserSupport.personOf(users, it.username)) },
            total            : result.total,
            page             : result.page,
            pageSize         : result.pageSize,
            totalPages       : result.totalPages,
            hasNextPage      : result.hasNextPage,
            hasPreviousPage  : result.hasPreviousPage
        ]
    }

    /**
     * Checks that a search value is one of the allowed ones, compared exactly.
     *
     * @param name the parameter name, returned in {@code params.name}.
     * @param value the value to check.
     * @param allowed the allowed values.
     * @throws InvalidInputException with {@link ApiErrorCode#INVALID_PARAMETER} for any other value.
     */
    private static void requireAllowed(String name, def value, Collection<String> allowed) {
        if (!(value in allowed)) {
            throw invalid(name, "${name} must be one of ${allowed.join(', ')}".toString())
        }
    }

    /**
     * Builds the failure for a search value outside its allowed range.
     *
     * @param name the parameter name, returned in {@code params.name}.
     * @param detail the English detail.
     * @return the exception to throw.
     */
    private static InvalidInputException invalid(String name, String detail) {
        return new InvalidInputException(ApiErrorCode.INVALID_PARAMETER, [name: name], detail)
    }

    private static Map toDto(Map row, Map user) {
        return [
            id         : row.id,
            siteId     : row.siteId,
            userId     : row.userId,
            user       : user,
            operation  : row.operation,
            targetType : row.targetType,
            targetId   : row.targetId,
            note       : row.note,
            createdOn  : row.createdOn
        ]
    }
}
