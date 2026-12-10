import type { Dispatch } from 'redux';

import { createCrafterwfWidgetDescriptor } from './pluginWidgets';

export const CALENDAR_DIALOG_WIDGET_ID = 'org.rd.plugin.crafterwf.calendarDialog';

/** Resolve at runtime — avoids bundling studio-ui dialog actions into the plugin. */
function showWidgetDialogAction() {
  const craftercms = (window as any).craftercms;
  return craftercms.libs.ReduxToolkit.createAction('SHOW_WIDGET_DIALOG');
}

/**
 * Opens the site calendar in Studio's widget dialog.
 *
 * @param dispatch Studio's Redux dispatch
 * @param title dialog title, already in the user's language
 * @param siteId project the calendar shows, the active one when omitted
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function openCalendarDialog(dispatch: Dispatch, title: string, siteId?: string) {
  dispatch(
    showWidgetDialogAction()({
      title,
      fullHeight: false,
      maxWidth: 'lg',
      PaperProps: {
        sx: {
          m: { xs: 1.5, sm: 2.5 },
          maxHeight: 'calc(100vh - 32px)',
          borderRadius: 2
        }
      },
      widget: createCrafterwfWidgetDescriptor(CALENDAR_DIALOG_WIDGET_ID, siteId)
    }) as never
  );
}
