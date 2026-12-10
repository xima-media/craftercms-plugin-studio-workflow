/**
 * Opens the history and dependency dialogs of Studio for an attached item and resolves the internal name of an item.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import type { Dispatch } from 'redux';
import { defineMessages, IntlShape } from 'react-intl';

import { batchActions } from '@craftercms/studio-ui/state/actions/misc';
import { fetchItemVersions } from '@craftercms/studio-ui/state/actions/versions';
import { showDependenciesDialog, showHistoryDialog } from '@craftercms/studio-ui/state/actions/dialogs';
import { getRootPath } from '@craftercms/studio-ui/utils/path';

import type { AttachedSandboxItem } from '../types/CardDetailsRecord';

const messages = defineMessages({
  untitled: {
    id: 'org.rd.plugin.crafterwf.studioItemActions.untitled',
    defaultMessage: 'Untitled'
  }
});

export function openStudioItemHistory(dispatch: Dispatch, item: AttachedSandboxItem): void {
  if (!item?.path) {
    return;
  }
  dispatch(
    batchActions([
      fetchItemVersions({ item, rootPath: getRootPath(item.path) }),
      showHistoryDialog({})
    ])
  );
}

export function openStudioItemDependencies(dispatch: Dispatch, item: AttachedSandboxItem): void {
  if (!item?.path) {
    return;
  }
  dispatch(showDependenciesDialog({ item, rootPath: getRootPath(item.path) }));
}

/**
 * Resolves the name an item is listed under: its internal name, else its label, else the last path segment.
 *
 * @param item the sandbox item
 * @param formatMessage formats the fallback used when the item has neither name nor path
 * @return a non-empty name
 */
export function resolveSandboxItemInternalName(
  item: AttachedSandboxItem,
  formatMessage: IntlShape['formatMessage']
): string {
  const detailed = item as AttachedSandboxItem & { internalName?: string };
  const internalName = detailed.internalName?.trim();
  if (internalName) {
    return internalName;
  }
  const label = item.label?.trim();
  if (label) {
    return label;
  }
  if (item.path) {
    const segments = item.path.split('/').filter(Boolean);
    return segments[segments.length - 1] || item.path;
  }
  return formatMessage(messages.untitled);
}
