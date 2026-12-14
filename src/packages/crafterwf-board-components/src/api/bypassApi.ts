/**
 * Client call and types for the server check behind the workflow bypass guard, which decides whether a Studio dialog
 * acts on content of a package and has to be blocked.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import { Observable } from 'rxjs';
import { AjaxResponse } from 'rxjs/ajax';
import { pluginGet } from './pluginHttp';
import { PLUGIN_SERVICE_BASE } from './workflowApi';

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

export type WorkflowBypassCheckResponse = { result: WorkflowBypassCheckResult };

/**
 * Asks the server whether a Studio action on the given content bypasses the workflow of a package holding it.
 *
 * @param siteId the active site.
 * @param contentPaths sandbox paths of the dialog items, empty entries are dropped.
 * @param action the Studio action the dialog would run.
 * @returns the plugin response, its `result` is {@link WorkflowBypassCheckResult}.
 */
export function checkWorkflowBypass(
  siteId: string,
  contentPaths: string[],
  action: WorkflowBypassStudioAction
): Observable<AjaxResponse<WorkflowBypassCheckResponse>> {
  const paths = contentPaths.filter(Boolean).join(',');
  return pluginGet(
    `${PLUGIN_SERVICE_BASE}/workflow-bypass/check.json?siteId=${encodeURIComponent(siteId)}` +
      `&contentPaths=${encodeURIComponent(paths)}` +
      `&action=${encodeURIComponent(action)}`
  ) as Observable<AjaxResponse<WorkflowBypassCheckResponse>>;
}
