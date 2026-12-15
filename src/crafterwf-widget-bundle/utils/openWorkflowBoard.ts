/**
 * Opening the workflow board in Studio's widget dialog, optionally with the details of one package shown.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import type { Dispatch } from 'redux';
import { getCurrentIntl } from '@craftercms/studio-ui/utils/i18n';

import { commonMessages } from '../i18n/commonMessages';
import { createCrafterwfWidgetDescriptor } from './pluginWidgets';

export const WORKFLOW_BOARD_WIDGET_ID = 'de.xima.craftercms.plugin.crafterwf.board';

export interface OpenWorkflowBoardOptions {
  workflowId: string;
  openPackageId?: string;
}

/** Resolve at runtime — avoids bundling studio-ui dialog actions into the plugin. */
function showWidgetDialogAction() {
  const craftercms = (window as any).craftercms;
  return craftercms.libs.ReduxToolkit.createAction('SHOW_WIDGET_DIALOG');
}

export function openWorkflowBoard(
  dispatch: Dispatch,
  workflowTitle: string,
  options: OpenWorkflowBoardOptions,
  siteId?: string
) {
  dispatch(
    showWidgetDialogAction()({
      title: workflowTitle,
      extraProps: {
        workflowId: options.workflowId,
        ...(options.openPackageId ? { openPackageId: options.openPackageId } : {})
      },
      widget: createCrafterwfWidgetDescriptor(WORKFLOW_BOARD_WIDGET_ID, siteId)
    }) as never
  );
}

/**
 * Opens the workflow board in Studio's widget dialog with the given package's details shown.
 *
 * @param dispatch Studio's Redux dispatch
 * @param workflowId workflow whose board is opened
 * @param packageId package whose details open on the board
 * @param boardTitle dialog title, defaults to the translated word for workflow
 */
export function openWorkflowPackage(
  dispatch: Dispatch,
  workflowId: string,
  packageId: string,
  boardTitle = getCurrentIntl().formatMessage(commonMessages.workflow)
) {
  openWorkflowBoard(dispatch, boardTitle, { workflowId, openPackageId: packageId });
}
