/**
 * Support for the active workflows toolbar button: grouping the packages that hold the previewed content by workflow,
 * opening such a group on the board and starting a new package for the content. The update event lets the board tell the
 * button that packages have changed.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import type { IntlShape } from 'react-intl';
import type { Dispatch } from 'redux';

import { fetchSandboxItem } from '@craftercms/studio-ui/services/content';

import { getWorkflow, WorkflowSummary } from '../api/adminApi';
import {
  attachContent,
  createPackage,
  ContentPackageWithComments,
  getStepActionFailureMessage
} from '../api/workflowApi';
import { isValidContentPath, resolveAttachmentLabel } from './attachmentUtils';
import { openWorkflowBoard } from './openWorkflowBoard';
import { showStudioErrorSnack } from './showStudioErrorSnack';

export const WORKFLOWS_UPDATED_EVENT = 'crafterwf:workflows-updated';

export interface WorkflowPackageGroup {
  workflowId: string;
  workflowName: string;
  packages: ContentPackageWithComments[];
}

export function notifyWorkflowsUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(WORKFLOWS_UPDATED_EVENT));
  }
}

/**
 * Groups packages by their workflow, sorted by workflow name.
 *
 * @param packages the packages to group
 * @param fallbackWorkflowName the name shown for packages that carry no workflow name, already translated
 * @return one group per workflow id, packages without a workflow id share the group `unknown`
 */
export function groupPackagesByWorkflow(
  packages: ContentPackageWithComments[],
  fallbackWorkflowName: string
): WorkflowPackageGroup[] {
  const groups = new Map<string, WorkflowPackageGroup>();
  packages.forEach((pkg) => {
    const workflowId = pkg.workflowId || 'unknown';
    const workflowName = pkg.workflowName || fallbackWorkflowName;
    const existing = groups.get(workflowId);
    if (existing) {
      existing.packages.push(pkg);
    } else {
      groups.set(workflowId, { workflowId, workflowName, packages: [pkg] });
    }
  });
  return Array.from(groups.values()).sort((a, b) => a.workflowName.localeCompare(b.workflowName));
}

function previewServerAddress(): string {
  if (typeof window === 'undefined') {
    return '';
  }
  return `${window.location.protocol}//${window.location.hostname}${window.location.port ? `:${window.location.port}` : ''}`;
}

export function openWorkflowBoardForGroup(dispatch: Dispatch, group: WorkflowPackageGroup) {
  const openPackageId = group.packages.length === 1 ? group.packages[0].workflowPackageId : undefined;
  openWorkflowBoard(dispatch, group.workflowName, {
    workflowId: group.workflowId,
    openPackageId
  });
}

/**
 * Starts a workflow for a content item: creates a package in the first step, attaches the content and opens the board,
 * rejecting with a `PluginApiError` when a plugin call fails and with a plain `Error` when the workflow has no steps.
 * A failed step action of the first step does not stop it, its message goes to Studio's snackbar as on the board.
 *
 * @param dispatch the Studio Redux dispatch
 * @param siteId the project
 * @param contentPath the content to put into the workflow
 * @param workflow the workflow to start
 * @param formatMessage the caller's `formatMessage`, which decides the language of the step action message
 * @returns a promise that resolves once the board opens, also when the first step removed the new package at once.
 */
export function startWorkflowPackageForContent(
  dispatch: Dispatch,
  siteId: string,
  contentPath: string,
  workflow: WorkflowSummary,
  formatMessage: IntlShape['formatMessage']
): Promise<void> {
  return new Promise((resolve, reject) => {
    getWorkflow(siteId, workflow.id).subscribe({
      next(detail) {
        const steps = detail.steps ?? [];
        if (!steps.length) {
          reject(new Error('This workflow has no steps.'));
          return;
        }
        const firstStep = [...steps].sort((a, b) => (a.position ?? 0) - (b.position ?? 0))[0];
        const firstStepId = firstStep?.id;
        if (!firstStepId) {
          reject(new Error('Could not resolve the first workflow step.'));
          return;
        }

        resolveContentLabel(siteId, contentPath)
          .then((title) => {
            createPackage(siteId, firstStepId, title, '', firstStep.color || 'blue').subscribe({
              next(created) {
                const packageId = created.id;
                if (!packageId) {
                  reject(new Error('Failed to create workflow package.'));
                  return;
                }
                const stepActionFailure = getStepActionFailureMessage(created, formatMessage, steps);
                if (stepActionFailure) {
                  showStudioErrorSnack(stepActionFailure);
                }
                if (created.removed) {
                  // The first step removes every package that enters it, so there is nothing to attach the content to.
                  openWorkflowBoard(dispatch, workflow.name, { workflowId: workflow.id });
                  notifyWorkflowsUpdated();
                  resolve();
                  return;
                }
                attachContent(siteId, packageId, contentPath, title, previewServerAddress()).subscribe({
                  next() {
                    openWorkflowBoard(dispatch, workflow.name, {
                      workflowId: workflow.id,
                      openPackageId: packageId
                    });
                    notifyWorkflowsUpdated();
                    resolve();
                  },
                  error(err) {
                    console.error(err);
                    openWorkflowBoard(dispatch, workflow.name, {
                      workflowId: workflow.id,
                      openPackageId: packageId
                    });
                    notifyWorkflowsUpdated();
                    reject(err);
                  }
                });
              },
              error(err) {
                reject(err);
              }
            });
            // Without it a failing label lookup would leave the returned promise pending forever.
          })
          .catch(reject);
      },
      error(err) {
        console.error(err);
        reject(err);
      }
    });
  });
}

export async function resolveContentLabel(siteId: string, contentPath: string): Promise<string> {
  if (!isValidContentPath(contentPath)) {
    return resolveAttachmentLabel(contentPath);
  }
  return new Promise((resolve) => {
    fetchSandboxItem(siteId, contentPath, { castAsDetailedItem: true }).subscribe({
      next(item) {
        resolve(resolveAttachmentLabel(item as unknown as Record<string, unknown>));
      },
      error() {
        resolve(resolveAttachmentLabel(contentPath));
      }
    });
  });
}
