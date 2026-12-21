package plugins.de.xima.craftercms.plugin.crafterwf

import plugins.de.xima.craftercms.plugin.crafterwf.dao.AuditLogDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.CommentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.NotificationPreferenceDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.RecycleBinDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.de.xima.craftercms.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.de.xima.craftercms.plugin.crafterwf.db.WorkflowDb
import plugins.de.xima.craftercms.plugin.crafterwf.rest.ServiceUnavailableException
import plugins.de.xima.craftercms.plugin.crafterwf.service.AuditLogService
import plugins.de.xima.craftercms.plugin.crafterwf.service.CommentService
import plugins.de.xima.craftercms.plugin.crafterwf.service.NotificationEmailService
import plugins.de.xima.craftercms.plugin.crafterwf.service.NotificationService
import plugins.de.xima.craftercms.plugin.crafterwf.service.PublishingEnvironmentSupport
import plugins.de.xima.craftercms.plugin.crafterwf.service.RecycleBinService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowAdminService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowBoardService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowDefinitionService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowPackageService
import plugins.de.xima.craftercms.plugin.crafterwf.service.StepRuleService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowBypassService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowContentEventService
import plugins.de.xima.craftercms.plugin.crafterwf.service.WorkflowStepActionService
import plugins.de.xima.craftercms.plugin.crafterwf.util.ContentTypeSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.RecycleBinPermissionSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.SiteRoleSupport
import plugins.de.xima.craftercms.plugin.crafterwf.util.StudioUserSupport

/**
 * Factory for plugin services backed by Studio's JDBC pool and the Studio beans from {@link StudioBeans}, built once and
 * shared by all requests and content events until Studio reloads the plugin's classes.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowContext {

    // Built from the first caller's context, script binding or raw ApplicationContext, both serve the same singleton
    // beans. Reloading Studio's script engine loads this class anew, so the new class starts without an instance.
    private static volatile WorkflowContext shared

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
     * Wires all plugin services, their DAOs and helpers onto the plugin database, in the order their dependencies
     * require, handing each the Studio beans it needs. A bean Studio does not provide fails the wiring.
     *
     * @param db the plugin database.
     * @param studioBeans the Studio beans.
     * @throws IllegalStateException when Studio does not provide a bean the services need.
     */
    private WorkflowContext(WorkflowDb db, StudioBeans studioBeans) {
        this.db = db
        def contentService = studioBeans.contentService
        def legacyContentService = studioBeans.legacyContentService
        def packageDao = new WorkflowPackageDao(db)
        def definitionService = new WorkflowDefinitionService(
            contentService, legacyContentService, studioBeans.configurationService
        )
        def contentTypeSupport = new ContentTypeSupport(contentService)
        def siteRoleSupport = new SiteRoleSupport(studioBeans.userService, studioBeans.configurationService)
        def publishingEnvironmentSupport = new PublishingEnvironmentSupport(studioBeans.publishService)
        def attachmentDao = new WorkflowPackageAttachmentDao(db)
        def commentDao = new CommentDao(db)
        def notificationDao = new NotificationDao(db)
        def preferenceDao = new NotificationPreferenceDao(db)
        def auditLogDao = new AuditLogDao(db)
        this.studioUserSupport = new StudioUserSupport(studioBeans.userService, studioBeans.legacySecurityService)
        this.auditLogService = new AuditLogService(auditLogDao, studioUserSupport)
        def emailService = new NotificationEmailService(
            preferenceDao, studioBeans.userService, studioBeans.studioConfiguration, studioBeans.mailSender,
            studioBeans.mailSenderNoAuth, studioBeans.servicesConfig
        )
        this.notificationService = new NotificationService(
            notificationDao, preferenceDao, emailService, packageDao
        )
        this.commentService = new CommentService(
            commentDao, packageDao, definitionService, notificationService, studioUserSupport
        )
        this.stepRuleService = new StepRuleService(siteRoleSupport, contentTypeSupport, attachmentDao)
        this.boardService = new WorkflowBoardService(
            definitionService, packageDao, attachmentDao, stepRuleService, siteRoleSupport, studioUserSupport
        )
        def stepActionService = new WorkflowStepActionService(
            definitionService, attachmentDao, auditLogService, publishingEnvironmentSupport, studioBeans.workflowService
        )
        this.packageService = new WorkflowPackageService(
            packageDao, attachmentDao, commentService, definitionService, auditLogService, stepRuleService,
            contentTypeSupport, stepActionService
        )
        this.adminService = new WorkflowAdminService(db, packageDao, definitionService, publishingEnvironmentSupport)
        this.contentEventService = new WorkflowContentEventService(definitionService, packageService, contentTypeSupport)
        this.bypassService = new WorkflowBypassService(definitionService, attachmentDao)
        this.recycleBinService = new RecycleBinService(
            new RecycleBinDao(db),
            attachmentDao,
            auditLogService,
            contentService,
            legacyContentService,
            new RecycleBinPermissionSupport(studioBeans.legacySecurityService),
            studioUserSupport
        )
    }

    /**
     * Returns the shared services after making sure the schema is up to date, which every request that reads or changes
     * plugin data goes through, except the two schema endpoints. Every call goes through the schema check of
     * {@link WorkflowDb#requireReady}, also when the services already exist.
     *
     * @param applicationContext Studio's Spring context, either the script binding or a raw {@code ApplicationContext}.
     * @return the shared services.
     * @throws IllegalStateException when Studio does not provide a bean the services need.
     * @throws ServiceUnavailableException with SCHEMA_NOT_READY when the schema is missing or outdated.
     */
    static WorkflowContext create(def applicationContext) {
        def context = sharedContext(applicationContext)
        context.db.requireReady()
        return context
    }

    /**
     * Returns the shared services without checking the schema, the only exception to {@link #create} and reserved for
     * the endpoints {@code admin/schema/status} and {@code admin/schema/install}, which have to work on a missing schema.
     *
     * @param applicationContext Studio's Spring context, either the script binding or a raw {@code ApplicationContext}.
     * @return the shared services.
     * @throws IllegalStateException when Studio does not provide a bean the services need.
     */
    static WorkflowContext createForSchemaSetup(def applicationContext) {
        return sharedContext(applicationContext)
    }

    /**
     * Discards the shared services, so the next call builds them anew. Only specs call it.
     */
    static void resetShared() {
        synchronized (WorkflowContext) {
            shared = null
        }
    }

    /**
     * Returns the shared services, building them on the first call without opening a database connection. A build that
     * fails is not kept, so the next call tries again.
     *
     * @param applicationContext Studio's Spring context, only read when the services are built.
     * @return the shared services.
     * @throws IllegalStateException when Studio does not provide a bean the services need.
     */
    private static WorkflowContext sharedContext(def applicationContext) {
        def context = shared
        if (context != null) {
            return context
        }
        synchronized (WorkflowContext) {
            if (shared == null) {
                def studioBeans = new StudioBeans(applicationContext)
                shared = new WorkflowContext(new WorkflowDb(studioBeans.dataSource), studioBeans)
            }
            return shared
        }
    }
}
