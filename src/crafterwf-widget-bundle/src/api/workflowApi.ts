/**
 * Client calls and types for the board, its packages and the comments on packages and content, together with the
 * move rules the board checks before it asks the backend.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import { defineMessages, IntlShape, MessageDescriptor } from 'react-intl';
import type { Observable } from 'rxjs';

import { pluginGet, pluginPost } from './pluginHttp';
import { PLUGIN_SERVICE_BASE, pluginApiGet, pluginApiPost } from './pluginApi';
import CardRecord from '../types/CardRecord';
import { normalizeStepActionType, StepActionType } from '../stepActions';
import {
  defaultContentRule,
  evaluateStepMove,
  hasResponsibleRoles,
  isResponsibleForStep,
  StepContentRule
} from '../stepRules';
import { NOT_RESPONSIBLE_FOR_STEP_MESSAGE } from './pluginErrorMessages';

const messages = defineMessages({
  transitionBlocked: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowApi.transitionBlocked',
    defaultMessage: 'Packages cannot be moved directly to that step'
  },
  stepActionFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowApi.stepActionFailed',
    defaultMessage: 'The step action failed. The package was moved back to the previous step.'
  }
});

export interface BoardView {
  board: {
    id: string;
    name: string;
    url: null;
  };
  lists: Array<{
    id: string;
    name: string;
    color?: string;
    actionType?: StepActionType;
    allowAddPackage?: boolean;
    /** Studio roles responsible for the step, only users with one of them may move packages out of it. */
    responsibleRoles?: string[];
    contentRule?: StepContentRule;
    /** Empty = packages may move to any step. Non-empty = only these target step ids. */
    transitionStepIds?: string[];
    moveBlocked?: boolean;
    moveBlockedMessage?: string;
    cards: CardRecord[];
  }>;
  currentUsername?: string;
  /** The signed-in user's Studio roles in the site. */
  currentUserRoles?: string[];
}

export interface BoardStepPackageApi {
  id: string;
  title: string;
  description?: string;
  position: number;
  coverColor?: string;
  createdByUsername?: string;
  attachmentCount: number;
  commentCount: number;
  dueOn?: string;
  contentPaths?: string[];
  contentTypes?: string[];
}

export interface BoardApiResponse {
  currentUser?: {
    username?: string;
    roles?: string[];
  };
  workflow: {
    id: string;
    name: string;
    position?: number;
  };
  workflowSteps: Array<{
    id: string;
    name: string;
    position: number;
    color?: string;
    actionType?: string;
    allowAddPackage?: boolean;
    responsibleRoles?: string[];
    contentRule?: StepContentRule;
    transitionStepIds?: string[];
    workflowPackages: BoardStepPackageApi[];
  }>;
}

function normalizeContentRule(rule?: StepContentRule): StepContentRule {
  if (!rule) {
    return defaultContentRule();
  }
  return {
    mode: rule.mode === 'any' ? 'any' : 'all',
    pathPatterns: rule.pathPatterns ?? [],
    contentTypes: rule.contentTypes ?? []
  };
}

export const TRANSITION_BLOCKED_MESSAGE: MessageDescriptor = messages.transitionBlocked;

/**
 * Checks whether the source step's transitions allow a move into the target step.
 *
 * @param sourceList the step the package leaves, no configured transitions allow every target
 * @param targetStepId the step the package enters
 * @param formatMessage the caller's `formatMessage`, which decides the language of the reason
 * @return whether the move is allowed, with the translated reason when it is not
 */
export function isTransitionMoveAllowed(
  sourceList: Pick<BoardView['lists'][number], 'transitionStepIds'>,
  targetStepId: string,
  formatMessage: IntlShape['formatMessage']
): { allowed: boolean; message?: string } {
  const allowedTargets = sourceList.transitionStepIds ?? [];
  if (!allowedTargets.length) {
    return { allowed: true };
  }
  return allowedTargets.includes(targetStepId)
    ? { allowed: true }
    : { allowed: false, message: formatMessage(TRANSITION_BLOCKED_MESSAGE) };
}

/**
 * Checks a package being dragged between steps in the order the server does: responsibility for the source step,
 * then its transitions, then the target step's content rule.
 *
 * @param sourceList the step the package leaves, `undefined` or the target itself always allows the drop
 * @param targetList the step the package would enter
 * @param packageSummary the package's content paths and types, matched against the content rule
 * @param userRoles the current user's Studio roles in the site, matched against the source step's responsible roles
 * @param formatMessage the caller's `formatMessage`, which decides the language of the reason
 * @returns whether the drop is allowed, with the reason when it is not
 */
export function isListDropAllowedForDraggedPackage(
  sourceList: BoardView['lists'][number] | undefined,
  targetList: BoardView['lists'][number],
  packageSummary: { contentPaths?: string[]; contentTypes?: string[] },
  userRoles: string[],
  formatMessage: IntlShape['formatMessage']
): { allowed: boolean; message?: string } {
  if (!sourceList || sourceList.id === targetList.id) {
    return { allowed: true };
  }
  if (
    hasResponsibleRoles(sourceList.responsibleRoles) &&
    !isResponsibleForStep(sourceList.responsibleRoles, userRoles)
  ) {
    return { allowed: false, message: formatMessage(NOT_RESPONSIBLE_FOR_STEP_MESSAGE) };
  }
  const transition = isTransitionMoveAllowed(sourceList, targetList.id, formatMessage);
  if (!transition.allowed) {
    return transition;
  }
  const blocked = isListMoveBlockedForPackage(targetList, packageSummary, formatMessage);
  if (blocked.blocked) {
    return { allowed: false, message: blocked.message };
  }
  return { allowed: true };
}

/**
 * Checks whether the target step's content rule refuses a package.
 *
 * @param list the target step, a server-side `moveBlocked` flag wins over the rule
 * @param packageSummary the package's content paths and types, matched against the content rule
 * @param formatMessage the caller's `formatMessage`, which decides the language of the reason
 * @returns whether the move is blocked, with the server's reason as is or the translated rule reason
 */
export function isListMoveBlockedForPackage(
  list: Pick<BoardView['lists'][number], 'contentRule' | 'moveBlocked' | 'moveBlockedMessage'>,
  packageSummary: { contentPaths?: string[]; contentTypes?: string[] },
  formatMessage: IntlShape['formatMessage']
): { blocked: boolean; message?: string } {
  if (list.moveBlocked) {
    return { blocked: true, message: list.moveBlockedMessage };
  }
  const result = evaluateStepMove(
    normalizeContentRule(list.contentRule),
    packageSummary.contentPaths ?? [],
    packageSummary.contentTypes ?? []
  );
  return { blocked: !result.allowed, message: result.message ? formatMessage(result.message) : undefined };
}

/**
 * Turns the response of `workflow/board` into the view model the board renders.
 *
 * @param result the unwrapped `result` of the board response.
 * @returns the board with its steps and their packages, step rules normalized and missing counts and lists defaulted.
 */
export function mapBoardResponse(result: BoardApiResponse): BoardView {
  return {
    board: {
      id: result.workflow.id,
      name: result.workflow.name,
      url: null
    },
    currentUsername: result.currentUser?.username,
    currentUserRoles: result.currentUser?.roles ?? [],
    lists: result.workflowSteps.map((step) => {
      const contentRule = normalizeContentRule(step.contentRule);
      return {
        id: step.id,
        name: step.name,
        color: step.color,
        actionType: normalizeStepActionType(step.actionType),
        allowAddPackage: step.allowAddPackage === true,
        responsibleRoles: step.responsibleRoles ?? [],
        contentRule,
        transitionStepIds: step.transitionStepIds ?? [],
        cards: step.workflowPackages.map((pkg) => ({
          id: pkg.id,
          name: pkg.title,
          desc: pkg.description || '',
          dueOn: pkg.dueOn,
          createdByUsername: pkg.createdByUsername,
          url: null,
          cover: { color: pkg.coverColor || 'blue' },
          badges: {
            attachments: pkg.attachmentCount || 0,
            comments: pkg.commentCount || 0
          },
          contentPaths: pkg.contentPaths ?? [],
          contentTypes: pkg.contentTypes ?? []
        }))
      };
    })
  };
}

/**
 * Loads the board of a workflow.
 *
 * @param siteId the active site
 * @param workflowId the workflow to show, `undefined` for the site's default workflow
 * @returns the board response, or a `PluginApiError` with `WORKFLOW_NOT_FOUND` or `NO_WORKFLOW`
 */
export function loadBoard(siteId: string, workflowId?: string): Observable<BoardApiResponse> {
  return pluginApiGet<BoardApiResponse>(siteId, 'workflow/board', { workflowId });
}

/**
 * Creates a package at the end of a step, which runs the step's action.
 *
 * @param siteId the active site
 * @param workflowStepId the step to create the package in
 * @param title the package title
 * @param description the package description, may be empty
 * @param coverColor the card color
 * @returns the package with the step action result, only `id` and `removed` when the action removed it, or a
 *   `PluginApiError` with `STEP_NOT_FOUND` or `ADD_PACKAGE_NOT_ALLOWED`
 */
export function createPackage(
  siteId: string,
  workflowStepId: string,
  title: string,
  description: string,
  coverColor: string
): Observable<PackageActionResult> {
  return pluginApiPost<PackageActionResult>(siteId, 'workflow-package/create', {
    workflowStepId,
    title,
    description,
    coverColor
  });
}

/**
 * Moves a package to a position in a step, which runs the target step's action when the step changes, and fails with a
 * `PluginApiError` with `NOT_RESPONSIBLE_FOR_STEP`, `PACKAGE_NOT_FOUND` or `STEP_NOT_FOUND`.
 *
 * @param siteId the active site
 * @param workflowPackageId the package to move
 * @param workflowStepId the target step
 * @param index the position in the target step, counted without the moved package
 * @returns the package with the step action result or `moveBlocked`, only `id` and `removed` when the action removed it
 */
export function movePackage(
  siteId: string,
  workflowPackageId: string,
  workflowStepId: string,
  index: number
): Observable<PackageActionResult> {
  return pluginApiPost<PackageActionResult>(siteId, 'workflow-package/move', {
    workflowPackageId,
    workflowStepId,
    index
  });
}

/**
 * Deletes a package for good with its comments, notifications and content references.
 *
 * @param siteId the active site
 * @param workflowPackageId the package to remove
 * @returns the removed package's ID, or a `PluginApiError` with `PACKAGE_NOT_FOUND`
 */
export function removePackage(siteId: string, workflowPackageId: string) {
  return pluginApiPost<{ removed: boolean; workflowPackageId: string }>(siteId, 'workflow-package/remove', {
    workflowPackageId
  });
}

export interface PackageActionResult {
  /** The package, missing only when the call failed before the server answered with a package. */
  id?: string;
  /** True when the step action deleted the package, the result then holds nothing else of it. */
  removed?: boolean;
  stepActionFailed?: boolean | number | string;
  stepActionStatus?: string;
  stepActionMessage?: string;
  userMessage?: string;
  /** Some API serializers may expose the failure text as `message`. */
  message?: string;
  reverted?: boolean;
  workflowStepId?: string;
  step_action_failed?: boolean | number | string;
  step_action_status?: string;
  step_action_message?: string;
  user_message?: string;
  moveBlocked?: boolean;
  moveBlockedReason?: string;
}

function isStepActionFailed(result?: PackageActionResult): boolean {
  if (!result) {
    return false;
  }
  if (result.stepActionStatus === 'failed' || result.step_action_status === 'failed') {
    return true;
  }
  const userMessage = (result.userMessage || result.user_message || '').trim();
  if (userMessage.length > 0) {
    return true;
  }
  const flag = result.stepActionFailed ?? result.step_action_failed;
  if (flag === true || flag === 1 || flag === 'true') {
    return true;
  }
  if (result.reverted === true) {
    const note = (result.stepActionMessage || result.step_action_message || result.message || '').trim();
    return note.length > 0;
  }
  return false;
}

/**
 * Returns the message to show when the server reports a failed step action for a package.
 *
 * @param result the step action result of a move or create response, may be `undefined`
 * @param formatMessage the caller's `formatMessage`, used only when the server sends no text of its own
 * @return the server's message as is, else a translated generic one, or `null` when nothing failed
 */
export function getStepActionFailureMessage(
  result: PackageActionResult | undefined,
  formatMessage: IntlShape['formatMessage']
): string | null {
  if (!isStepActionFailed(result)) {
    return null;
  }
  const text = (
    result?.stepActionMessage ||
    result?.step_action_message ||
    result?.userMessage ||
    result?.user_message ||
    result?.moveBlockedReason ||
    result?.message ||
    ''
  ).trim();
  return text || formatMessage(messages.stepActionFailed);
}

export function updatePackageTitle(siteId: string, workflowPackageId: string, title: string) {
  const url =
    `${PLUGIN_SERVICE_BASE}/workflow-package/update-title.json?siteId=${encodeURIComponent(siteId)}` +
    `&workflowPackageId=${encodeURIComponent(workflowPackageId)}` +
    `&title=${encodeURIComponent(title)}`;
  return pluginPost(url);
}

export function updatePackageDescription(siteId: string, workflowPackageId: string, description: string) {
  const url =
    `${PLUGIN_SERVICE_BASE}/workflow-package/update-description.json?siteId=${encodeURIComponent(siteId)}` +
    `&workflowPackageId=${encodeURIComponent(workflowPackageId)}` +
    `&description=${encodeURIComponent(description)}`;
  return pluginPost(url);
}

export function updatePackageDueOn(siteId: string, workflowPackageId: string, dueOn: string | null) {
  let url =
    `${PLUGIN_SERVICE_BASE}/workflow-package/update-due-on.json?siteId=${encodeURIComponent(siteId)}` +
    `&workflowPackageId=${encodeURIComponent(workflowPackageId)}`;
  url += dueOn ? `&dueOn=${encodeURIComponent(dueOn)}` : '&dueOn=';
  return pluginPost(url);
}

/** Result of `workflow-package/get`, reduced to the fields the frontend reads. */
export interface WorkflowPackageResult {
  workflowPackage: { id: string; workflowId: string; workflowStepId: string; title: string };
}

/**
 * Loads a package through the endpoint contract.
 *
 * @param siteId the active project
 * @param workflowPackageId the package to load
 * @returns the package, or a `PluginApiError` with `PACKAGE_NOT_FOUND` when it no longer exists
 */
export function getWorkflowPackage(siteId: string, workflowPackageId: string): Observable<WorkflowPackageResult> {
  return pluginApiGet<WorkflowPackageResult>(siteId, 'workflow-package/get', { workflowPackageId });
}

export function loadPackageDetails(siteId: string, workflowPackageId: string, server: string) {
  const url =
    `${PLUGIN_SERVICE_BASE}/workflow-package/details.json?siteId=${encodeURIComponent(siteId)}` +
    `&workflowPackageId=${encodeURIComponent(workflowPackageId)}` +
    `&server=${encodeURIComponent(server)}`;
  return pluginGet(url);
}

export function attachContent(
  siteId: string,
  workflowPackageId: string,
  contentPath: string,
  displayName: string,
  server: string
) {
  const resolvedName =
    displayName?.trim() && displayName !== 'undefined' && displayName !== 'null'
      ? displayName.trim()
      : contentPath.split('/').filter(Boolean).pop() || contentPath;

  const url =
    `${PLUGIN_SERVICE_BASE}/workflow-package/attach-content.json?siteId=${encodeURIComponent(siteId)}` +
    `&workflowPackageId=${encodeURIComponent(workflowPackageId)}` +
    `&contentPath=${encodeURIComponent(contentPath)}` +
    `&displayName=${encodeURIComponent(resolvedName)}` +
    `&server=${encodeURIComponent(server)}`;
  return pluginPost(url);
}

/**
 * Detaches a content reference from a package.
 *
 * @param siteId the site the package belongs to
 * @param workflowPackageId the package to detach from
 * @param attachmentId the content reference as the package details list it
 * @return an rxjs `Observable` of Studio's `AjaxResponse`, emitting once the backend has removed the reference
 */
export function removeAttachment(siteId: string, workflowPackageId: string, attachmentId: string) {
  const url =
    `${PLUGIN_SERVICE_BASE}/workflow-package/remove-attachment.json?siteId=${encodeURIComponent(siteId)}` +
    `&workflowPackageId=${encodeURIComponent(workflowPackageId)}` +
    `&attachmentId=${encodeURIComponent(attachmentId)}`;
  return pluginPost(url);
}

export const COMMENT_TARGET = {
  WORKFLOW_PACKAGE: 'workflow_package',
  CONTENT: 'content'
} as const;

export type CommentTargetType = (typeof COMMENT_TARGET)[keyof typeof COMMENT_TARGET];

export interface WorkflowComment {
  id: string;
  targetId: string;
  targetType: CommentTargetType;
  body: string;
  authorId?: number;
  authorUsername?: string;
  workflowStepId?: string;
  workflowStepName?: string;
  createdOn?: string;
  resolvedOn?: string | null;
  resolved?: boolean;
  archivedOn?: string | null;
  archived?: boolean;
}

export interface ContentPackageWithComments {
  workflowPackageId: string;
  workflowId?: string;
  workflowName?: string;
  title: string;
  coverColor?: string;
  workflowStepId?: string;
  workflowStepName?: string;
  dueOn?: string;
  comments: WorkflowComment[];
}

export interface ContentCommentsResult {
  contentPath: string;
  contentComments: WorkflowComment[];
  packages: ContentPackageWithComments[];
}

/**
 * Loads the comments of a content item together with every package holding it and the comments of those packages.
 *
 * @param siteId the active site
 * @param contentPath the content item, e.g. `/site/website/index.xml`
 * @param includeResolved false to leave out resolved comments
 * @param includeArchived true to include archived comments
 * @returns the comments and packages, or a `PluginApiError` with `MISSING_PARAMETER` or `SCHEMA_NOT_READY`
 */
export function findPackagesByContentPath(
  siteId: string,
  contentPath: string,
  includeResolved = true,
  includeArchived = false
): Observable<ContentCommentsResult> {
  return pluginApiGet<ContentCommentsResult>(siteId, 'workflow-package/packages-by-content', {
    contentPath,
    includeResolved,
    includeArchived
  });
}

/**
 * Lists the comments on a package or content item, oldest first.
 *
 * @param siteId the active site
 * @param targetType the kind of target
 * @param targetId the package ID or content path
 * @param includeResolved false to leave out resolved comments
 * @param includeArchived true to include archived comments
 * @returns the comments, or a `PluginApiError` with `PACKAGE_NOT_FOUND` for a package that no longer exists
 */
export function listComments(
  siteId: string,
  targetType: CommentTargetType,
  targetId: string,
  includeResolved = true,
  includeArchived = false
): Observable<{ comments: WorkflowComment[] }> {
  return pluginApiGet<{ comments: WorkflowComment[] }>(siteId, 'comment/list', {
    targetType,
    targetId,
    includeResolved,
    includeArchived
  });
}

/**
 * Lists the comments on a package, see {@link listComments}.
 *
 * @param siteId the active site
 * @param workflowPackageId the package
 * @param includeResolved false to leave out resolved comments
 * @param includeArchived true to include archived comments
 * @returns the comments, or a `PluginApiError` with `PACKAGE_NOT_FOUND`
 */
export function listPackageComments(
  siteId: string,
  workflowPackageId: string,
  includeResolved = true,
  includeArchived = false
): Observable<{ comments: WorkflowComment[] }> {
  return listComments(siteId, COMMENT_TARGET.WORKFLOW_PACKAGE, workflowPackageId, includeResolved, includeArchived);
}

/**
 * Stores a comment on a package or content item, which notifies the mentioned users.
 *
 * @param siteId the active site
 * @param targetType the kind of target
 * @param targetId the package ID or content path
 * @param body the comment text, must not be blank
 * @param mentionedUserIds the Studio user IDs to notify besides the `@username` mentions in the text, may be omitted
 * @returns the stored comment, or a `PluginApiError` with `MISSING_PARAMETER` for a blank text or `PACKAGE_NOT_FOUND`
 */
export function createComment(
  siteId: string,
  targetType: CommentTargetType,
  targetId: string,
  body: string,
  mentionedUserIds: number[] = []
): Observable<WorkflowComment> {
  return pluginApiPost<WorkflowComment>(siteId, 'comment/create', { targetType, targetId, body, mentionedUserIds });
}

/**
 * Stores a comment on a package, see {@link createComment}.
 *
 * @param siteId the active site
 * @param workflowPackageId the package
 * @param body the comment text, must not be blank
 * @param mentionedUserIds the Studio user IDs to notify, may be omitted
 * @returns the stored comment, or a `PluginApiError` with `MISSING_PARAMETER` or `PACKAGE_NOT_FOUND`
 */
export function createPackageComment(
  siteId: string,
  workflowPackageId: string,
  body: string,
  mentionedUserIds?: number[]
): Observable<WorkflowComment> {
  return createComment(siteId, COMMENT_TARGET.WORKFLOW_PACKAGE, workflowPackageId, body, mentionedUserIds);
}

/**
 * Stores a comment on a content item, see {@link createComment}.
 *
 * @param siteId the active site
 * @param contentPath the content item
 * @param body the comment text, must not be blank
 * @param mentionedUserIds the Studio user IDs to notify, may be omitted
 * @returns the stored comment, or a `PluginApiError` with `MISSING_PARAMETER`
 */
export function createContentComment(
  siteId: string,
  contentPath: string,
  body: string,
  mentionedUserIds?: number[]
): Observable<WorkflowComment> {
  return createComment(siteId, COMMENT_TARGET.CONTENT, contentPath, body, mentionedUserIds);
}

/**
 * Marks a comment as resolved or reopens it.
 *
 * @param siteId the active site
 * @param commentId the comment
 * @param resolved true to resolve, false to reopen
 * @returns the changed comment, or a `PluginApiError` with `COMMENT_NOT_FOUND`
 */
export function resolveComment(siteId: string, commentId: string, resolved: boolean): Observable<WorkflowComment> {
  return pluginApiPost<WorkflowComment>(siteId, 'comment/resolve', { commentId, resolved });
}

/**
 * Archives a comment, which hides it from the default lists, or restores it.
 *
 * @param siteId the active site
 * @param commentId the comment
 * @param archived true to archive, false to restore
 * @returns the changed comment, or a `PluginApiError` with `COMMENT_NOT_FOUND`
 */
export function archiveComment(siteId: string, commentId: string, archived: boolean): Observable<WorkflowComment> {
  return pluginApiPost<WorkflowComment>(siteId, 'comment/archive', { commentId, archived });
}
