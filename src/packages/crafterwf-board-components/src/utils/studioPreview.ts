/**
 * Access to the preview state of Studio without importing studio-ui modules that break the plugin build: the previewed
 * path and the action that opens an ICE panel from a toolbar button.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { useSelector } from 'react-redux';

import { createCrafterwfWidgetDescriptor } from './pluginWidgets';
import { getStudioStore } from './studioReduxStore';

type StudioActionCreator = (payload?: unknown) => unknown;

type StudioPreviewApi = {
  craftercms?: {
    libs?: { ReduxToolkit?: { createAction?: (type: string) => StudioActionCreator } };
    utils?: { state?: { createToolsPanelPage?: Function } };
  };
};

/** Shape of a page on `preview.icePanelStack`, built by Studio's `createToolsPanelPage`. */
type IcePanelPage = { configuration?: { widgets?: Array<{ id?: string }> } };

/** Avoid bundling studio-ui useSelection (uses import.meta.env, breaks plugin load). */
export function usePreviewContentPath(): string | undefined {
  return useSelector((state: { preview?: { guest?: { path?: string } } }) => state.preview?.guest?.path);
}

function readIcePanelStack(): IcePanelPage[] {
  const state = getStudioStore()?.getState?.() as { preview?: { icePanelStack?: IcePanelPage[] } } | undefined;
  return state?.preview?.icePanelStack ?? [];
}

function isPanelOnTop(stack: IcePanelPage[], panelWidgetId: string): boolean {
  return stack[stack.length - 1]?.configuration?.widgets?.[0]?.id === panelWidgetId;
}

export function buildOpenIcePanelAction(title: string, panelWidgetId: string, siteId?: string) {
  const craftercms = (window as StudioPreviewApi).craftercms;
  if (!craftercms?.libs?.ReduxToolkit?.createAction || !craftercms?.utils?.state?.createToolsPanelPage) {
    throw new Error('CrafterCMS Studio API not available. Ensure the plugin is loaded within Studio.');
  }

  const { createAction } = craftercms.libs.ReduxToolkit;
  const { createToolsPanelPage } = craftercms.utils.state;
  const batchActions = createAction('BATCH_ACTIONS');
  const setPreviewEditMode = createAction('EDIT_MODE_CHANGED');
  const pushIcePanelPage = createAction('PUSH_ICE_PANEL_PAGE');
  const popIcePanelPage = createAction('POP_ICE_PANEL_PAGE');

  const stack = readIcePanelStack();

  // Re-clicking the button of the panel already on top would rebuild it and drop its internal state.
  if (isPanelOnTop(stack, panelWidgetId)) {
    return setPreviewEditMode({ editMode: true });
  }

  // A toolbar button is first level navigation, not a drilldown: clear the stack, then push once,
  // so that going back always lands on the default ICE panel.
  return batchActions([
    setPreviewEditMode({ editMode: true }),
    ...stack.map(() => popIcePanelPage()),
    pushIcePanelPage(
      createToolsPanelPage(title, [createCrafterwfWidgetDescriptor(panelWidgetId, siteId)], 'icePanel')
    )
  ]);
}
