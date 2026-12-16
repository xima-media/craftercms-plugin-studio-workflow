import type { Dispatch } from 'redux';

import { createCrafterwfWidgetDescriptor } from './pluginWidgets';

export const RECYCLE_BIN_DIALOG_WIDGET_ID = 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog';

/**
 * Creates Studio's `SHOW_WIDGET_DIALOG` action creator through the Redux Toolkit global Studio exposes.
 *
 * @returns the action creator, `undefined` when Studio's Redux Toolkit is not reachable.
 */
function showWidgetDialogAction() {
  const craftercms = (window as { craftercms?: { libs?: { ReduxToolkit?: { createAction?: Function } } } }).craftercms;
  return craftercms?.libs?.ReduxToolkit?.createAction?.('SHOW_WIDGET_DIALOG');
}

/**
 * Opens the recycle bin as a Studio widget dialog, does nothing when Studio's Redux Toolkit is not reachable.
 *
 * @param dispatch the Studio Redux dispatch
 * @param title the dialog title, already translated
 * @param siteId the project to bind the widget to, resolved from the URL or the Studio store when omitted
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function openRecycleBinDialog(dispatch: Dispatch, title: string, siteId?: string) {
  const showWidgetDialog = showWidgetDialogAction();
  if (!showWidgetDialog) {
    return;
  }
  dispatch(
    showWidgetDialog({
      title,
      fullHeight: false,
      maxWidth: false,
      PaperProps: {
        sx: {
          width: '70vw',
          maxWidth: '70vw',
          height: '70vh',
          maxHeight: '70vh',
          m: 2,
          borderRadius: 2,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }
      },
      widget: createCrafterwfWidgetDescriptor(RECYCLE_BIN_DIALOG_WIDGET_ID, siteId)
    }) as never
  );
}
