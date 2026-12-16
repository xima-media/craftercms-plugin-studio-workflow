import { defineMessages, IntlShape, MessageDescriptor } from 'react-intl';

import type { AttachedSandboxItem } from '../types/CardDetailsRecord';
import { getItemStateId, isInWorkflow } from './sandboxItemStateUtils';

const messages = defineMessages({
  new: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.new',
    defaultMessage: 'New'
  },
  modified: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.modified',
    defaultMessage: 'Modified'
  },
  deleted: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.deleted',
    defaultMessage: 'Deleted'
  },
  locked: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.locked',
    defaultMessage: 'Locked'
  },
  systemProcessing: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.systemProcessing',
    defaultMessage: 'System Processing'
  },
  submitted: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.submitted',
    defaultMessage: 'Submitted'
  },
  scheduled: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.scheduled',
    defaultMessage: 'Scheduled'
  },
  publishing: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.publishing',
    defaultMessage: 'Publishing'
  },
  submittedToStaging: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.submittedToStaging',
    defaultMessage: 'Submitted to staging'
  },
  submittedToLive: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.submittedToLive',
    defaultMessage: 'Submitted to live'
  },
  disabled: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.disabled',
    defaultMessage: 'Disabled'
  },
  live: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.live',
    defaultMessage: 'Live'
  },
  staged: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.staged',
    defaultMessage: 'Staged'
  },
  unpublished: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.unpublished',
    defaultMessage: 'Unpublished'
  },
  notInWorkflow: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.notInWorkflow',
    defaultMessage: 'Not in workflow'
  },
  lockedBy: {
    id: 'de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.lockedBy',
    defaultMessage: 'Locked by {username}'
  }
});

const WORKFLOW_STATE_LABELS: Record<string, MessageDescriptor> = {
  new: messages.new,
  modified: messages.modified,
  deleted: messages.deleted,
  locked: messages.locked,
  systemProcessing: messages.systemProcessing,
  submitted: messages.submitted,
  scheduled: messages.scheduled,
  publishing: messages.publishing,
  submittedToStaging: messages.submittedToStaging,
  submittedToLive: messages.submittedToLive,
  disabled: messages.disabled
};

/**
 * Plain-text workflow or publishing state for attachment rows, matching the Studio item navigator.
 *
 * @param item the sandbox item whose state is shown, `undefined` yields an empty string
 * @param formatMessage formats the label in the user's Studio language
 * @return the state label, an empty string when the item carries no state map
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function getSandboxItemStateLabel(
  item: AttachedSandboxItem | undefined,
  formatMessage: IntlShape['formatMessage']
): string {
  if (!item?.stateMap) {
    return '';
  }
  if (!isInWorkflow(item.stateMap)) {
    if (item.stateMap.live) {
      return formatMessage(messages.live);
    }
    if (item.stateMap.staged) {
      return formatMessage(messages.staged);
    }
    return formatMessage(messages.unpublished);
  }
  const stateId = getItemStateId(item.stateMap);
  if (!stateId) {
    return formatMessage(messages.notInWorkflow);
  }
  if (stateId === 'locked' && item.lockOwner?.username) {
    return formatMessage(messages.lockedBy, { username: item.lockOwner.username });
  }
  return formatMessage(WORKFLOW_STATE_LABELS[stateId] ?? messages.notInWorkflow);
}
