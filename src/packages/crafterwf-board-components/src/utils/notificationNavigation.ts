/**
 * Labels for the target of a notification, a content item, a package or a task, and the navigation that opens it.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { defineMessages, IntlShape } from 'react-intl';
import type { Dispatch } from 'redux';

import { COMMENT_TARGET, getWorkflowPackage } from '../api/workflowApi';
import { getTask, openWorkflowPackage, TASK_TARGET } from '../api/taskApi';
import { buildOpenIcePanelAction } from './studioPreview';

const TASKS_PANEL_WIDGET_ID = 'org.rd.plugin.crafterwf.tasksPanel';

const messages = defineMessages({
  targetContent: {
    id: 'org.rd.plugin.crafterwf.notificationNavigation.targetContent',
    defaultMessage: 'Content'
  },
  targetWorkflowPackage: {
    id: 'org.rd.plugin.crafterwf.notificationNavigation.targetWorkflowPackage',
    defaultMessage: 'Workflow Package'
  },
  targetTask: {
    id: 'org.rd.plugin.crafterwf.notificationNavigation.targetTask',
    defaultMessage: 'Task'
  },
  open: {
    id: 'org.rd.plugin.crafterwf.notificationNavigation.open',
    defaultMessage: 'Open'
  },
  tasksPanelTitle: {
    id: 'org.rd.plugin.crafterwf.notificationNavigation.tasksPanelTitle',
    defaultMessage: 'Tasks'
  }
});

export const NOTIFICATION_TARGET = {
  CONTENT: COMMENT_TARGET.CONTENT,
  WORKFLOW_PACKAGE: COMMENT_TARGET.WORKFLOW_PACKAGE,
  TASK: 'task'
} as const;

export interface NotificationTargetRef {
  targetType?: string;
  targetId?: string;
  targetTitle?: string;
  targetWorkflowId?: string;
  targetPackageId?: string;
}

/**
 * Names the kind of object a notification points to.
 *
 * @param targetType the notification's target type, an unknown type is returned as is
 * @param formatMessage the caller's `formatMessage`, so the name follows the user's Studio language
 * @return the translated name, or `null` when the notification has no target type
 */
export function notificationTargetTypeLabel(
  targetType: string | undefined,
  formatMessage: IntlShape['formatMessage']
): string | null {
  switch (targetType) {
    case NOTIFICATION_TARGET.CONTENT:
      return formatMessage(messages.targetContent);
    case NOTIFICATION_TARGET.WORKFLOW_PACKAGE:
      return formatMessage(messages.targetWorkflowPackage);
    case NOTIFICATION_TARGET.TASK:
      return formatMessage(messages.targetTask);
    default:
      return targetType || null;
  }
}

/**
 * Picks the text of the link to a notification's target.
 *
 * @param notification the notification whose target is linked
 * @param formatMessage the caller's `formatMessage`, used only for the generic fallback text
 * @return the target's title, else its id, else a translated generic "Open"
 */
export function notificationTargetLinkLabel(
  notification: NotificationTargetRef,
  formatMessage: IntlShape['formatMessage']
): string {
  if (notification.targetTitle) {
    return notification.targetTitle;
  }
  if (notification.targetId) {
    return notification.targetId;
  }
  return formatMessage(messages.open);
}

export function canOpenNotificationTarget(notification: NotificationTargetRef): boolean {
  return Boolean(notification.targetType && notification.targetId);
}

/**
 * Opens a notification's target: content in inspect mode or preview, a package on its board, a task on its package or,
 * failing that, in the tasks panel.
 *
 * @param dispatch Studio's Redux dispatch
 * @param siteId the active project, nothing opens without it
 * @param notification the notification whose target is opened, nothing opens without target type and id
 * @param formatMessage the caller's `formatMessage`, for the title of the tasks panel
 * @param previewPath opens a content path in preview, used when `inspectPath` is missing
 * @param inspectPath opens a content path in inspect mode, preferred for content targets
 */
export function openNotificationTarget(
  dispatch: Dispatch,
  siteId: string,
  notification: NotificationTargetRef,
  formatMessage: IntlShape['formatMessage'],
  previewPath: (path: string, label?: string) => void,
  inspectPath?: (path: string, label?: string) => void
) {
  const tasksPanelTitle = formatMessage(messages.tasksPanelTitle);
  const { targetType, targetId, targetWorkflowId, targetPackageId } = notification;
  if (!targetType || !targetId || !siteId) {
    return;
  }

  switch (targetType) {
    case NOTIFICATION_TARGET.CONTENT:
      if (inspectPath) {
        inspectPath(targetId, notification.targetTitle || targetId);
      } else {
        previewPath(targetId, notification.targetTitle || targetId);
      }
      break;

    case NOTIFICATION_TARGET.WORKFLOW_PACKAGE:
      if (targetWorkflowId) {
        openWorkflowPackage(dispatch, targetWorkflowId, targetId);
      } else {
        getWorkflowPackage(siteId, targetId).subscribe({
          next(response) {
            const workflowId = response.response?.result?.workflowPackage?.workflowId;
            if (workflowId) {
              openWorkflowPackage(dispatch, workflowId, targetId);
            }
          },
          error(e) {
            console.error(e);
          }
        });
      }
      break;

    case NOTIFICATION_TARGET.TASK:
      if (targetWorkflowId && targetPackageId) {
        openWorkflowPackage(dispatch, targetWorkflowId, targetPackageId);
        break;
      }
      getTask(siteId, targetId).subscribe({
        next(response) {
          const task = response.response?.result;
          if (
            task?.targetType === TASK_TARGET.WORKFLOW_PACKAGE &&
            task.targetId &&
            task.targetWorkflowId
          ) {
            openWorkflowPackage(dispatch, task.targetWorkflowId, task.targetId);
          } else {
            dispatch(buildOpenIcePanelAction(tasksPanelTitle, TASKS_PANEL_WIDGET_ID, siteId) as never);
          }
        },
        error(e) {
          console.error(e);
          dispatch(buildOpenIcePanelAction(tasksPanelTitle, TASKS_PANEL_WIDGET_ID, siteId) as never);
        }
      });
      break;

    default:
      break;
  }
}
