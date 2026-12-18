/**
 * Client calls and types for the plugin's administration: the workflow database schema, the workflow definitions
 * together with the layout of their flow editor, and the publishing targets a step action can choose from.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import type { Observable } from 'rxjs';
import { pluginApiGet, pluginApiPost } from './pluginApi';

/** State of the plugin's database schema as the schema endpoints report it. */
export interface SchemaStatus {
  /** True once the schema and its version table exist. */
  installed: boolean;
  /** True when no migration is pending, the only state in which the plugin serves requests. */
  upToDate: boolean;
  /** Highest applied migration, 0 without schema. */
  version: number;
  /** Migration the installed plugin expects. */
  latestVersion: number;
  schemaName: string;
}

export interface WorkflowSummary {
  id: string;
  name: string;
  position?: number;
  isDefault?: boolean;
  stepCount: number;
  packageCount: number;
}

import { StepActionType } from '../stepActions';
import { StepContentRule } from '../stepRules';
import { WorkflowEventListener } from '../eventListeners';

export interface WorkflowFlowNodePosition {
  x: number;
  y: number;
}

/** Canvas positions keyed by step id (persisted in workflow JSON). */
export type WorkflowFlowLayout = Record<string, WorkflowFlowNodePosition>;

/** Curve shape overrides for manual Move edges, keyed by "sourceId::targetId". */
export interface WorkflowFlowEdgePath {
  /** Offset of the curve midpoint from the straight line between endpoints (flow coords). */
  offsetX?: number;
  offsetY?: number;
  /** Legacy scalar curvature; migrated to offsetX/offsetY when the edge is edited. */
  curvature?: number;
}

export type WorkflowFlowEdgeLayout = Record<string, WorkflowFlowEdgePath>;

/** React Flow pan/zoom state (persisted in workflow JSON). */
export interface WorkflowFlowViewport {
  x: number;
  y: number;
  zoom: number;
}

export const DEFAULT_FLOW_VIEWPORT: WorkflowFlowViewport = { x: 0, y: 0, zoom: 1 };

export function normalizeFlowViewport(value: unknown): WorkflowFlowViewport | null {
  if (!value || typeof value !== 'object') {
    return null;
  }
  const record = value as Record<string, unknown>;
  const x = typeof record.x === 'number' ? record.x : Number(record.x);
  const y = typeof record.y === 'number' ? record.y : Number(record.y);
  const zoom = typeof record.zoom === 'number' ? record.zoom : Number(record.zoom);
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(zoom) || zoom <= 0) {
    return null;
  }
  return { x, y, zoom: Math.min(1.75, Math.max(0.5, zoom)) };
}

export interface WorkflowStepDto {
  id?: string;
  name: string;
  description?: string;
  position?: number;
  color?: string;
  allowAddPackage?: boolean;
  clientKey?: string;
  actionType?: StepActionType;
  actionSuccessStepId?: string;
  actionSuccessStepClientKey?: string;
  /** Step ids packages may be manually dragged to from this step (empty = any step). */
  transitionStepIds?: string[];
  /** Editor-only client keys for transitionStepIds. */
  transitionStepClientKeys?: string[];
  /** Studio roles of the site responsible for the step, empty when the step has no responsibility of its own. */
  responsibleRoles?: string[];
  contentRule?: StepContentRule;
}

/** Publishing targets of the site that a step action can publish to. */
export interface PublishingTargetsInfo {
  /** True when the site publishes to a staging target besides live. */
  stagingEnabled: boolean;
  /** Names of the targets, live first. */
  targets: string[];
  /** Name of the live target. */
  live: string;
  /** Name of the staging target, null when the site has none. */
  staging: string | null;
}

export interface WorkflowDetail {
  workflow: {
    id: string;
    name: string;
    position?: number;
    isDefault?: boolean;
    createListeners?: WorkflowEventListener[];
    editListeners?: WorkflowEventListener[];
    /** React Flow node positions keyed by step id. */
    flowLayout?: WorkflowFlowLayout;
    /** Saved bezier curvature for Move transition edges keyed by "sourceStepId::targetStepId". */
    flowEdgeLayout?: WorkflowFlowEdgeLayout;
    /** Saved canvas pan/zoom for the workflow flow editor. */
    flowViewport?: WorkflowFlowViewport | null;
  };
  steps: WorkflowStepDto[];
  createListeners?: WorkflowEventListener[];
  editListeners?: WorkflowEventListener[];
}

/**
 * Reads the state of the workflow database schema without changing it.
 *
 * @param siteId the active site.
 * @returns the schema status, or a `PluginApiError` with `INTERNAL_ERROR` when it cannot be read.
 */
export function getSchemaStatus(siteId: string): Observable<SchemaStatus> {
  return pluginApiGet<SchemaStatus>(siteId, 'admin/schema/status');
}

/**
 * Creates the workflow database schema or migrates it to the version the plugin expects.
 *
 * @param siteId the active site.
 * @returns the schema status afterwards, or a `PluginApiError` with `SCHEMA_PRIVILEGES_MISSING` or
 *   `SCHEMA_MIGRATION_LOCKED`.
 */
export function installSchema(siteId: string): Observable<SchemaStatus> {
  return pluginApiPost<SchemaStatus>(siteId, 'admin/schema/install', {});
}

/**
 * Lists the workflow definitions of the site with their step and package counts.
 *
 * @param siteId the active site.
 * @returns the workflows under `workflows`, or a `PluginApiError` with `SCHEMA_NOT_READY`.
 */
export function listWorkflows(siteId: string): Observable<{ workflows: WorkflowSummary[] }> {
  return pluginApiGet<{ workflows: WorkflowSummary[] }>(siteId, 'admin/workflow/list');
}

/**
 * Loads a workflow definition as the editor reads it.
 *
 * @param siteId the active site.
 * @param workflowId the workflow to load.
 * @returns the workflow with its steps, or a `PluginApiError` with `WORKFLOW_NOT_FOUND`.
 */
export function getWorkflow(siteId: string, workflowId: string): Observable<WorkflowDetail> {
  return pluginApiGet<WorkflowDetail>(siteId, 'admin/workflow/get', { workflowId });
}

/**
 * Lists the Studio roles of the site's role mapping, which a step can name as responsible roles.
 *
 * @param siteId the active site.
 * @returns the role names, each once and sorted, or a `PluginApiError`.
 */
export function listSiteRoles(siteId: string): Observable<{ roles: string[] }> {
  return pluginApiGet<{ roles: string[] }>(siteId, 'admin/site-roles/list');
}

/**
 * Creates a workflow with the default steps, failing with a `PluginApiError` with `INVALID_PARAMETER` or
 * `SCHEMA_NOT_READY`.
 *
 * @param siteId the active site.
 * @param name the workflow name, the server falls back to `Workflow` when it is blank.
 * @returns the new workflow as {@link getWorkflow} reads it.
 */
export function createWorkflow(siteId: string, name: string): Observable<WorkflowDetail> {
  return pluginApiPost<WorkflowDetail>(siteId, 'admin/workflow/create', { name, withDefaultSteps: true });
}

/**
 * Deletes a workflow definition, which the server refuses while the workflow still holds packages.
 *
 * @param siteId the active site.
 * @param workflowId the workflow to delete.
 * @returns the deleted workflow's ID, or a `PluginApiError` with `WORKFLOW_HAS_PACKAGES` or `WORKFLOW_NOT_FOUND`.
 */
export function deleteWorkflow(siteId: string, workflowId: string) {
  return pluginApiPost<{ deleted: boolean; workflowId: string }>(siteId, 'admin/workflow/delete', { workflowId });
}

/**
 * Saves a workflow definition, sending the listeners both at the root and inside `workflow`, and fails with a
 * `PluginApiError` with `WORKFLOW_NOT_FOUND`, or with `INVALID_PARAMETER` for invalid steps.
 *
 * @param siteId the active site.
 * @param workflowId the workflow to save.
 * @param payload the workflow with its steps and listeners.
 * @returns the saved workflow as {@link getWorkflow} reads it.
 */
export function saveWorkflowDefinition(
  siteId: string,
  workflowId: string,
  payload: WorkflowDetail
): Observable<WorkflowDetail> {
  const createListeners = payload.createListeners ?? payload.workflow.createListeners ?? [];
  const editListeners = payload.editListeners ?? payload.workflow.editListeners ?? [];
  return pluginApiPost<WorkflowDetail>(siteId, 'admin/workflow/save', {
    workflowId,
    workflow: {
      ...payload.workflow,
      createListeners,
      editListeners
    },
    steps: payload.steps,
    createListeners,
    editListeners
  });
}

/**
 * Reads the publishing targets of the site, which decide whether the workflow editor offers publishing to staging.
 *
 * @param siteId the active site.
 * @returns the targets, or a `PluginApiError` with `SCHEMA_NOT_READY`.
 */
export function getPublishingTargets(siteId: string): Observable<PublishingTargetsInfo> {
  return pluginApiGet<PublishingTargetsInfo>(siteId, 'admin/publishing/targets');
}
