import { defineMessages, IntlShape, MessageDescriptor } from 'react-intl';

import type { AttachedSandboxItem } from '../types/CardDetailsRecord';
import { getItemStateId, isInWorkflow } from './sandboxItemStateUtils';

const messages = defineMessages({
  new: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.new',
    defaultMessage: 'New'
  },
  modified: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.modified',
    defaultMessage: 'Modified'
  },
  deleted: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.deleted',
    defaultMessage: 'Deleted'
  },
  locked: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.locked',
    defaultMessage: 'Locked'
  },
  systemProcessing: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.systemProcessing',
    defaultMessage: 'System Processing'
  },
  submitted: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.submitted',
    defaultMessage: 'Submitted'
  },
  scheduled: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.scheduled',
    defaultMessage: 'Scheduled'
  },
  publishing: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.publishing',
    defaultMessage: 'Publishing'
  },
  submittedToStaging: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.submittedToStaging',
    defaultMessage: 'Submitted to staging'
  },
  submittedToLive: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.submittedToLive',
    defaultMessage: 'Submitted to live'
  },
  disabled: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.disabled',
    defaultMessage: 'Disabled'
  },
  live: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.live',
    defaultMessage: 'Live'
  },
  staged: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.staged',
    defaultMessage: 'Staged'
  },
  unpublished: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.unpublished',
    defaultMessage: 'Unpublished'
  },
  notInWorkflow: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.notInWorkflow',
    defaultMessage: 'Not in workflow'
  },
  lockedBy: {
    id: 'org.rd.plugin.crafterwf.sandboxItemStateLabel.lockedBy',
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
 * @param item the sandbox item whose state is shown
 * @param formatMessage formats the label in the user's Studio language
 * @return the state label, an empty string when the item carries no state map
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function getSandboxItemStateLabel(item: AttachedSandboxItem, formatMessage: IntlShape['formatMessage']): string {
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
