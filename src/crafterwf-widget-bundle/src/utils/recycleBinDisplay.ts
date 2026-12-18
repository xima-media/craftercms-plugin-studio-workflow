/**
 * Formatting of recycle bin entries for display: dates, user and date pairs, sandbox state labels, item names and paths
 * that could not be binned.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { defineMessages, IntlShape, MessageDescriptor } from 'react-intl';

import type { RecycleBinBinError } from '../api/recycleBinApi';
import { formatPluginErrorCode } from '../api/pluginErrorMessages';
import { getStudioLocale } from '../i18n/studioLocale';

const messages = defineMessages({
  pathNotBinned: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.pathNotBinned',
    defaultMessage: '{path} was not moved to the recycle bin: {reason}'
  },
  stateNew: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateNew',
    defaultMessage: 'New'
  },
  stateModified: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateModified',
    defaultMessage: 'Modified'
  },
  stateDeleted: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateDeleted',
    defaultMessage: 'Deleted'
  },
  stateLocked: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateLocked',
    defaultMessage: 'Locked'
  },
  stateSystemProcessing: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSystemProcessing',
    defaultMessage: 'System processing'
  },
  stateSubmitted: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSubmitted',
    defaultMessage: 'Submitted'
  },
  stateScheduled: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateScheduled',
    defaultMessage: 'Scheduled'
  },
  statePublishing: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.statePublishing',
    defaultMessage: 'Publishing'
  },
  stateSubmittedToStaging: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSubmittedToStaging',
    defaultMessage: 'Submitted to staging'
  },
  stateSubmittedToLive: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSubmittedToLive',
    defaultMessage: 'Submitted to live'
  },
  stateDisabled: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateDisabled',
    defaultMessage: 'Disabled'
  },
  stateStaged: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateStaged',
    defaultMessage: 'Staged'
  },
  stateLive: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateLive',
    defaultMessage: 'Live'
  },
  stateUnpublished: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateUnpublished',
    defaultMessage: 'Unpublished'
  }
});

const SANDBOX_STATE_LABELS: Record<string, MessageDescriptor> = {
  new: messages.stateNew,
  modified: messages.stateModified,
  deleted: messages.stateDeleted,
  locked: messages.stateLocked,
  systemProcessing: messages.stateSystemProcessing,
  submitted: messages.stateSubmitted,
  scheduled: messages.stateScheduled,
  publishing: messages.statePublishing,
  submittedToStaging: messages.stateSubmittedToStaging,
  submittedToLive: messages.stateSubmittedToLive,
  disabled: messages.stateDisabled,
  staged: messages.stateStaged,
  live: messages.stateLive,
  unpublished: messages.stateUnpublished
};

/**
 * Formats a recycle bin timestamp as date and time in the user's Studio language.
 *
 * @param value ISO timestamp, may be empty
 * @return the formatted value, a dash for no value, or the input unchanged when it does not parse
 */
export function formatRecycleBinDate(value?: string | null): string {
  if (!value) {
    return '—';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleString(getStudioLocale());
}

export function formatRecycleBinUserDate(username?: string | null, date?: string | null): string {
  const who = username?.trim() || '—';
  const when = formatRecycleBinDate(date);
  return `${who} · ${when}`;
}

/**
 * Labels a Studio sandbox state in the user's Studio language.
 *
 * @param state the sandbox state key as Studio reports it, may be empty
 * @param formatMessage the caller's `formatMessage` from `useIntl()`
 * @return the translated label, a dash for no state, or the key unchanged when it is not a known state
 */
export function formatSandboxStateLabel(
  state: string | null | undefined,
  formatMessage: IntlShape['formatMessage']
): string {
  if (!state?.trim()) {
    return '—';
  }
  const label = SANDBOX_STATE_LABELS[state];
  return label ? formatMessage(label) : state;
}

export function displayRecycleBinName(item: { internalName?: string | null; originalPath: string }): string {
  return item.internalName?.trim() || item.originalPath.split('/').filter(Boolean).pop() || item.originalPath;
}

/**
 * Describes a path that `recycle-bin/bin` could not move, naming the path only when the code's message does not.
 *
 * @param failure the failed path with its error code and params
 * @param formatMessage the caller's `formatMessage` from `useIntl()`
 * @returns the message of the code, prefixed with the path when the failure has no `params.path`
 */
export function formatRecycleBinFailure(
  failure: RecycleBinBinError,
  formatMessage: IntlShape['formatMessage']
): string {
  const reason = formatPluginErrorCode(failure.code, failure.params, formatMessage);
  if (typeof failure.params.path === 'string') {
    return reason;
  }
  return formatMessage(messages.pathNotBinned, { path: failure.path, reason });
}
