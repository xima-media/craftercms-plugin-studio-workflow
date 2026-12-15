package plugins.de.xima.craftercms.plugin.crafterwf

import groovy.json.JsonSlurper
import plugins.de.xima.craftercms.plugin.crafterwf.dao.AuditLogDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.CommentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationPreferenceDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.RecycleBinDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.db.WorkflowDb
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ApiErrorCode
import plugins.de.xima.craftercms.plugin.crafterwf.rest.InvalidInputException
import plugins.de.xima.craftercms.plugin.crafterwf.service.AuditLogService
import plugins.de.xima.craftercms.plugin.crafterwf.service.CommentService
import plugins.de.xima.craftercms.plugin.crafterwf.service.NotificationEmailService
import plugins.de.xima.craftercms.plugin.crafterwf.service.NotificationService
import plugins.de.xima.craftercms.plugin.crafterwf.service.RecycleBinService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowAdminService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowBoardService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowDefinitionService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowPackageService
import plugins.de.xima.craftercms.plugin.crafterwf.service.StepRuleService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowBypassService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowContentEventService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowStepActionService
import plugins.de.xima.craftercms.plugin.crafterwf.util.WorkflowBeanLookup

/**
 * Factory for plugin services backed by Studio's JDBC pool.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowContext {

    final WorkflowDb db
    final WorkflowBoardService boardService
    final WorkflowPackageService packageService
    final CommentService commentService
    final NotificationService notificationService
    final AuditLogService auditLogService
    final WorkflowAdminService adminService
    final StepRuleService stepRuleService
    final WorkflowContentEventService contentEventService
    final WorkflowBypassService bypassService
    final RecycleBinService recycleBinService

    /**
     * Wires all plugin services and their DAOs onto one database connection, in the order their dependencies require.
     *
     * @param db the plugin database, already migrated.
     * @param applicationContext Studio's Spring context, passed on to the services that look up Studio beans.
     */
    private WorkflowContext(WorkflowDb db, def applicationContext) {
        this.db = db
        def packageDao = new WorkflowPackageDao(db)
        def definitionService = new WorkflowDefinitionService(applicationContext)
        def attachmentDao = new WorkflowPackageAttachmentDao(db)
        def commentDao = new CommentDao(db)
        def notificationDao = new NotificationDao(db)
        def preferenceDao = new NotificationPreferenceDao(db)
        def auditLogDao = new AuditLogDao(db)
        this.auditLogService = new AuditLogService(auditLogDao)
        def emailService = new NotificationEmailService(applicationContext, preferenceDao)
        this.notificationService = new NotificationService(
            notificationDao, preferenceDao, emailService, packageDao
        )
        this.commentService = new CommentService(commentDao, packageDao, definitionService, notificationService, applicationContext)
        this.stepRuleService = new StepRuleService(applicationContext, attachmentDao, db.jdbcDataSource)
        this.boardService = new WorkflowBoardService(
            definitionService, packageDao, attachmentDao, stepRuleService, applicationContext, db.jdbcDataSource
        )
        this.packageService = new WorkflowPackageService(
            packageDao, attachmentDao, commentService, definitionService, auditLogService, stepRuleService,
            applicationContext
        )
        def stepActionService = new WorkflowStepActionService(
            definitionService, packageDao, attachmentDao, auditLogService, applicationContext, packageService
        )
        packageService.setStepActionService(stepActionService)
        this.adminService = new WorkflowAdminService(db, packageDao, definitionService, applicationContext)
        this.contentEventService = new WorkflowContentEventService(definitionService, packageService, applicationContext)
        this.bypassService = new WorkflowBypassService(definitionService, attachmentDao)
        this.recycleBinService = new RecycleBinService(
            new RecycleBinDao(db),
            attachmentDao,
            auditLogService,
            applicationContext
        )
    }

    static WorkflowContext create(def applicationContext, def pluginConfig = null, boolean ignoredAutoMigrate = true) {
        def db = new WorkflowDb(applicationContext)
        db.migrate()
        return new WorkflowContext(db, applicationContext)
    }

    /**
     * Reads the JSON body of a request for scripts that check the result themselves.
     *
     * @param request the servlet request.
     * @return the body, an empty map for an empty body, or {@code __invalidJson} with {@code detail} for invalid JSON.
     * @deprecated use {@link #requireJsonBody}, which rejects an invalid body with HTTP 400.
     */
    @Deprecated
    static Map parseJsonBody(def request) {
        try {
            def text = request?.reader?.text
            if (!text?.trim()) {
                return [:]
            }
            return new JsonSlurper().parseText(text) as Map
        } catch (Exception e) {
            return [__invalidJson: true, detail: e.message]
        }
    }

    /**
     * Reads the JSON body of a request for an endpoint following the REST contract.
     *
     * @param request the servlet request.
     * @return the body, an empty map for an empty body.
     * @throws InvalidInputException with {@link ApiErrorCode#INVALID_PARAMETER} for {@code body} when it is no JSON object.
     */
    static Map requireJsonBody(def request) {
        def text = request?.reader?.text
        if (!text?.trim()) {
            return [:]
        }
        def body
        try {
            body = new JsonSlurper().parseText(text)
        } catch (Exception ignored) {
            body = null
        }
        if (!(body instanceof Map)) {
            throw new InvalidInputException(ApiErrorCode.INVALID_PARAMETER, [name: 'body'], 'The body is no JSON object')
        }
        return body as Map
    }

    static Long resolveUserId(def applicationContext, def request = null) {
        def username = resolveUsername(applicationContext, request)
        def userId = resolveUserIdByUsername(applicationContext, username)
        return userId != null ? userId : 0L
    }

    static String resolveUsername(def applicationContext, def request = null) {
        try {
            def fromRequest = request?.remoteUser
            if (!fromRequest && request != null) {
                fromRequest = request.getRemoteUser()
            }
            if (fromRequest instanceof String && fromRequest.trim()) {
                return fromRequest.trim()
            }
        } catch (Exception ignored) {
        }

        try {
            def securityService = WorkflowBeanLookup.resolve(applicationContext, 'securityService')
                ?: WorkflowBeanLookup.resolve(applicationContext, 'cstudioSecurityService')
            if (securityService != null) {
                def current = securityService.getCurrentUser()
                if (current instanceof String && current.trim()) {
                    return current.trim()
                }
                if (current?.username) {
                    return current.username as String
                }
                if (current?.name) {
                    return current.name as String
                }
                def auth = securityService.getAuthentication()
                def principal = auth?.principal
                if (principal instanceof String && principal.trim()) {
                    return principal.trim()
                }
                if (principal?.username) {
                    return principal.username as String
                }
            }
        } catch (Exception ignored) {
        }
        return 'unknown'
    }

    static Long resolveUserIdByUsername(def applicationContext, String username) {
        if (!username?.trim() || username.trim() == 'unknown') {
            return null
        }
        try {
            def userService = WorkflowBeanLookup.resolve(applicationContext, 'userService')
            if (userService != null) {
                def user = userService.getUserByIdOrUsername(-1L, username.trim())
                if (user?.id != null) {
                    return user.id as Long
                }
            }
        } catch (Exception ignored) {
        }
        return null
    }

    /**
     * Reads the site every plugin endpoint needs.
     *
     * @param params the request parameters, or a map holding {@code siteId} from a JSON body.
     * @return the site ID.
     * @throws InvalidInputException with {@link ApiErrorCode#MISSING_PARAMETER} when {@code siteId} is absent or empty.
     */
    static String requireSiteId(params) {
        def siteId = params.siteId
        if (!siteId) {
            throw new InvalidInputException(ApiErrorCode.MISSING_PARAMETER, [name: 'siteId'], 'siteId is required')
        }
        return siteId as String
    }
}
