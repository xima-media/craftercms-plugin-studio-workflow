package plugins.de.xima.craftercms.plugin.crafterwf

import plugins.de.xima.craftercms.plugin.crafterwf.dao.AuditLogDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.CommentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationPreferenceDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.RecycleBinDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.db.WorkflowDb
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
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport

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
    final StudioUserSupport studioUserSupport

    /**
     * Wires all plugin services, their DAOs and the Studio user lookup onto one database connection, in the order their
     * dependencies require.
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
        this.studioUserSupport = new StudioUserSupport(applicationContext)
        this.commentService = new CommentService(
            commentDao, packageDao, definitionService, notificationService, studioUserSupport
        )
        this.stepRuleService = new StepRuleService(applicationContext, attachmentDao)
        this.boardService = new WorkflowBoardService(
            definitionService, packageDao, attachmentDao, stepRuleService, applicationContext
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

    /**
     * Migrates the plugin database to the current schema and wires all services onto it, on every call.
     *
     * @param applicationContext Studio's Spring context, either the script binding or a raw {@code ApplicationContext}.
     * @return the wired services.
     */
    static WorkflowContext create(def applicationContext) {
        def db = new WorkflowDb(applicationContext)
        db.migrate()
        return new WorkflowContext(db, applicationContext)
    }
}
