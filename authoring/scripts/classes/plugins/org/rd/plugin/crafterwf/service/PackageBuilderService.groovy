package plugins.org.rd.plugin.crafterwf.service

import plugins.org.rd.plugin.crafterwf.dao.StudioItemDao
import plugins.org.rd.plugin.crafterwf.dao.WorkflowPackageAttachmentDao
import plugins.org.rd.plugin.crafterwf.dao.WorkflowPackageDao
import plugins.org.rd.plugin.crafterwf.db.WorkflowDb
import plugins.org.rd.plugin.crafterwf.model.AuditOperation
import plugins.org.rd.plugin.crafterwf.model.AuditTargetType
import plugins.org.rd.plugin.crafterwf.util.AttachmentDisplayName
import plugins.org.rd.plugin.crafterwf.util.PackageBuilderJson
import plugins.org.rd.plugin.crafterwf.util.WorkflowBeanLookup

/**
 * Serves the "My unpublished work" dashlet: the editor's own unpublished content and the packages built from a
 * selection of it.
 *
 * Both ends read the {@code packageBuilder} block of every workflow themselves, so the dashlet neither knows
 * workflows nor decides where a package is written. A selection can therefore produce several packages, one per
 * workflow whose rules the paths match.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.12
 */
class PackageBuilderService {

    private final WorkflowDb db
    private final StudioItemDao studioItemDao
    private final WorkflowPackageDao packageDao
    private final WorkflowPackageAttachmentDao attachmentDao
    private final WorkflowDefinitionService definitionService
    private final AuditLogService auditLogService
    private final def applicationContext

    PackageBuilderService(WorkflowDb db, StudioItemDao studioItemDao, WorkflowPackageDao packageDao,
                          WorkflowPackageAttachmentDao attachmentDao, WorkflowDefinitionService definitionService,
                          AuditLogService auditLogService,
                          def applicationContext = null) {
        this.db = db
        this.studioItemDao = studioItemDao
        this.packageDao = packageDao
        this.attachmentDao = attachmentDao
        this.definitionService = definitionService
        this.auditLogService = auditLogService
        this.applicationContext = applicationContext
    }

    /**
     * Lists the unpublished content the given user modified last, across the rules of every configured workflow.
     *
     * @param siteId the Studio site id.
     * @param userId the database id of the requesting user.
     * @param systemTypes Studio system types the listing is narrowed to, empty for the unfiltered listing.
     * @param page one-based page number.
     * @param pageSize page size.
     * @return the page plus {@code configured}, which is false when no workflow configures a package builder and
     *         the dashlet has to say so instead of showing an empty list.
     */
    Map listUnpublishedWork(String siteId, Long userId, List<String> systemTypes, int page, int pageSize) {
        def configurations = loadConfigurations(siteId)
        if (!configurations) {
            return [configured: false, entries: [], total: 0, page: Math.max(page, 1), pageSize: pageSize,
                    totalPages: 0, hasNextPage: false, hasPreviousPage: false]
        }
        def contentTypeFilters = configurations.collectMany { it.config.contentTypeFilters ?: [] }
        def assetFilters = configurations.collectMany { it.config.assetFilters ?: [] }
        def result = studioItemDao.findUnpublishedByModifier(siteId, userId, contentTypeFilters, assetFilters,
                                                             systemTypes, page, pageSize)
        result.configured = true
        return result
    }

    /**
     * Creates one package per workflow whose rules the selected paths match, each holding the paths that matched
     * it.
     *
     * The selection is not checked again: content may sit in several packages, published content may come along,
     * and a path deleted meanwhile does not fail the call. A path matching no workflow is skipped and named in the
     * response.
     *
     * @param siteId the Studio site id.
     * @param title the free part of the title, may be empty, the configured prefix is put in front of it.
     * @param description carried over to every package unchanged.
     * @param contentPaths the selected paths.
     * @param localDate the editor's local date as an ISO string, used for the {@code date} placeholder of the
     *        prefix, falls back to the server date when absent.
     * @param userId the database id of the requesting user, stored as the creator of every package.
     * @param username the login name of the requesting user, resolved to a full name for the creator placeholder.
     * @return {@code packages} with one entry per created package and {@code skippedPaths}; both may be empty,
     *         packaging nothing is not an error here.
     * @throws IllegalArgumentException if no path is given, or if a configured target step no longer exists.
     * @throws IllegalStateException if no workflow configures a package builder.
     */
    Map createPackages(String siteId, String title, String description, List contentPaths, String localDate,
                       Long userId, String username) {
        def paths = (contentPaths ?: []).collect { it?.toString()?.trim() }.findAll { it }.unique()
        if (!paths) {
            throw new IllegalArgumentException('contentPaths is required')
        }
        def configurations = loadConfigurations(siteId)
        if (!configurations) {
            throw new IllegalStateException('Package builder is not configured')
        }

        // System type and MIME type decide the asset rules, and no repository lookup carries them.
        def items = studioItemDao.findItemsByPaths(siteId, paths)
        def matched = [] as Set
        def assignments = []
        configurations.each { entry ->
            def workflowPaths = paths.findAll { path ->
                PackageBuilderJson.matchesAnyRule(entry.config, items[path] as Map)
            }
            if (!workflowPaths) {
                return
            }
            matched.addAll(workflowPaths)
            assignments << [entry: entry, paths: workflowPaths]
        }

        // Every target step is resolved before the first package is written. Each package has its own transaction,
        // so a step deleted since would otherwise leave the packages of the earlier workflows behind.
        assignments.each { assignment ->
            assignment.step = definitionService.findStep(siteId, assignment.entry.workflowId as String,
                assignment.entry.config.stepId as String)
        }

        def created = assignments.collect { assignment ->
            createPackageForWorkflow(siteId, assignment.entry, assignment.step, assignment.paths, items,
                title, description, localDate, userId, username)
        }

        return [packages: created, skippedPaths: paths.findAll { !matched.contains(it) }]
    }

    /**
     * Writes one package and its attachments in a single transaction.
     *
     * @param siteId the Studio site id.
     * @param entry the configuration entry of this workflow, with {@code workflowId} and {@code config}.
     * @param step the resolved target step, its name going into the audit entry.
     * @param paths the paths that matched this workflow.
     * @param items the item data of the whole selection, keyed by path, read once by the caller.
     * @param title the free part of the title.
     * @param description carried over unchanged.
     * @param localDate the editor's local date as an ISO string.
     * @param userId the database id of the requesting user.
     * @param username the login name of the requesting user.
     * @return the created package with {@code workflowId}, {@code workflowPackageId}, {@code workflowStepId},
     *         {@code title} and {@code attachedCount}.
     */
    private Map createPackageForWorkflow(String siteId, Map entry, Map step, List paths, Map items,
                                         String title, String description, String localDate, Long userId,
                                         String username) {
        def workflowId = entry.workflowId as String
        def stepId = entry.config.stepId as String
        def packageTitle = buildTitle(entry.config.titlePrefix as String, title, localDate, username)
        def attachments = paths.collect { path ->
            def item = items[path] as Map
            // The label of the item table is the name Studio shows, already read with the matching data.
            [path: path, displayName: AttachmentDisplayName.normalize(item?.label?.toString(), path),
             contentType: item?.contentTypeId]
        }

        def packageId = db.inTransaction { sql ->
            def id = packageDao.insertAtEndInTransaction(sql, siteId, workflowId, stepId, packageTitle,
                description ?: '', null, userId, username)
            attachments.each { attachment ->
                attachmentDao.insertContentRefInTransaction(sql, siteId, id, attachment.path as String,
                    attachment.displayName as String, userId, attachment.contentType as String)
            }
            return id
        }

        // Step actions stay out, as on the listener path: the editor packages work for review, and a publish
        // action on the target step would defeat that.
        auditLogService.record(siteId, userId, username, AuditOperation.PACKAGE_CREATED, AuditTargetType.PACKAGE,
            packageId, "Created package \"${packageTitle}\" in step \"${step.name}\" from the package builder")

        return [workflowId: workflowId, workflowPackageId: packageId, workflowStepId: stepId,
                title: packageTitle, attachedCount: attachments.size()]
    }

    /**
     * Builds the stored package title from the configured prefix and the free part the editor entered.
     *
     * @param prefix the configured prefix, supports the placeholders {@code date} and {@code creator}, an unknown
     *        placeholder stays as text.
     * @param title the free part, may be empty.
     * @param localDate the editor's local date as an ISO string.
     * @param username the requesting user, resolved to their full name for the creator placeholder.
     * @return the title as it is stored on the package.
     */
    private String buildTitle(String prefix, String title, String localDate, String username) {
        def resolvedPrefix = (prefix ?: '')
            .replace('{date}', resolveDate(localDate))
            .replace('{creator}', resolveCreatorName(username))
        return resolvedPrefix + (title?.trim() ?: '')
    }

    /**
     * Reduces the date the editor sent to its day.
     *
     * @param localDate the editor's local date as an ISO string, an ISO timestamp being cut down to the day.
     * @return the day as {@code yyyy-MM-dd}, the server's own day when the editor sent none.
     */
    private static String resolveDate(String localDate) {
        def value = localDate?.trim()
        if (value) {
            // The editor sends their own date, an ISO timestamp is cut down to the day.
            return value.length() > 10 ? value.substring(0, 10) : value
        }
        return new Date().format('yyyy-MM-dd')
    }

    /**
     * Resolves the display name of the creator, first and last name as people write them.
     *
     * Studio serves the names through two unrelated beans and neither is guaranteed: the v2 user service carries
     * them as properties, the v1 security service as a profile map with snake_case keys.
     *
     * @param username the login name to resolve, empty yielding an empty name.
     * @return the full name, or the login name when neither bean knows one.
     */
    private String resolveCreatorName(String username) {
        if (!username) {
            return ''
        }
        def fromUserService = creatorNameFromUserService(username)
        if (fromUserService) {
            return fromUserService
        }
        def fromProfile = creatorNameFromProfile(username)
        return fromProfile ?: username
    }

    /**
     * Reads the name from Studio's v2 user service, which carries it as properties on the user.
     *
     * @param username the login name to resolve.
     * @return the full name, or null when the bean is absent, refuses the call or knows no name.
     */
    private String creatorNameFromUserService(String username) {
        try {
            def userService = WorkflowBeanLookup.resolve(applicationContext, 'userService')
            def user = userService?.getUserByIdOrUsername(-1L, username)
            return joinName(user?.firstName, user?.lastName)
        } catch (Exception ignored) {
            return null
        }
    }

    /**
     * Reads the name from Studio's v1 security service, which carries it as a profile map with snake_case keys.
     *
     * @param username the login name to resolve.
     * @return the full name, or null when the bean is absent, refuses the call or knows no name.
     */
    private String creatorNameFromProfile(String username) {
        try {
            def securityService = WorkflowBeanLookup.resolve(applicationContext, 'securityService')
                ?: WorkflowBeanLookup.resolve(applicationContext, 'cstudioSecurityService')
            def profile = securityService?.getUserProfile(username)
            if (profile instanceof Map) {
                return joinName(profile['first_name'], profile['last_name'])
            }
        } catch (Exception ignored) {
        }
        return null
    }

    /**
     * Joins first and last name, skipping whichever is missing.
     *
     * @param firstName the first name, may be null or blank.
     * @param lastName the last name, may be null or blank.
     * @return the joined name, or null when neither part carries anything.
     */
    private static String joinName(def firstName, def lastName) {
        def parts = [firstName, lastName].collect { it?.toString()?.trim() }.findAll { it }
        return parts ? parts.join(' ') : null
    }

    /**
     * Reads the package builder block of every workflow of the site.
     *
     * @param siteId the Studio site id.
     * @return one entry of {@code workflowId} and {@code config} per configured workflow, in workflow id order.
     */
    private List<Map> loadConfigurations(String siteId) {
        def configurations = []
        definitionService.listWorkflowIds(siteId).each { workflowId ->
            def definition = definitionService.tryLoadDefinition(siteId, workflowId)
            def config = PackageBuilderJson.toPackageBuilderDto(definition?.packageBuilder)
            if (config && config.stepId && (config.contentTypeFilters || config.assetFilters)) {
                configurations << [workflowId: workflowId, config: config]
            }
        }
        return configurations
    }
}
