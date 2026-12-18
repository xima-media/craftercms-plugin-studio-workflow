/**
 * Client call and types for the server check behind the workflow bypass guard, which decides whether a Studio dialog
 * acts on content of a package and has to be blocked.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import type { Observable } from 'rxjs';
import { pluginApiGet } from './pluginApi';

export type WorkflowBypassStudioAction = 'publish' | 'request_publish' | 'reject';

export interface WorkflowBypassViolation {
  contentPath: string;
  packageId: string;
  packageTitle: string;
  workflowName: string;
  currentStepName: string;
}

export interface WorkflowBypassCheckResult {
  action: WorkflowBypassStudioAction;
  blocked: boolean;
  violations: WorkflowBypassViolation[];
}

/**
 * Asks the server whether a Studio action on the given content bypasses the workflow of a package holding it.
 *
 * @param siteId the active site.
 * @param contentPaths sandbox paths of the dialog items, empty entries are dropped and the rest sent comma-separated.
 * @param action the Studio action the dialog would run.
 * @returns the check result, or a `PluginApiError`, with `SCHEMA_NOT_READY` while the schema is not up to date.
 */
export function checkWorkflowBypass(
  siteId: string,
  contentPaths: string[],
  action: WorkflowBypassStudioAction
): Observable<WorkflowBypassCheckResult> {
  return pluginApiGet<WorkflowBypassCheckResult>(siteId, 'workflow-bypass/check', {
    contentPaths: contentPaths.filter(Boolean).join(','),
    action
  });
}
