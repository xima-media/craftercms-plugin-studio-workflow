import { createIntl } from 'react-intl';
import { describe, expect, it } from 'vitest';

import type { AttachedSandboxItem } from '../../../crafterwf-widget-bundle/types/CardDetailsRecord';
import { getSandboxItemStateLabel } from '../../../crafterwf-widget-bundle/utils/sandboxItemStateLabel';

const { formatMessage } = createIntl({ locale: 'en' });

function item(stateMap: Record<string, boolean> | undefined, lockOwner?: { username?: string }): AttachedSandboxItem {
  return { stateMap, lockOwner } as unknown as AttachedSandboxItem;
}

describe('getSandboxItemStateLabel', () => {
  it('returns an empty string without a state map', () => {
    expect(getSandboxItemStateLabel(item(undefined), formatMessage)).toBe('');
    expect(getSandboxItemStateLabel(undefined, formatMessage)).toBe('');
  });

  describe('outside the workflow', () => {
    it('labels live content', () => {
      expect(getSandboxItemStateLabel(item({ live: true, staged: true }), formatMessage)).toBe('Live');
    });

    it('labels staged content', () => {
      expect(getSandboxItemStateLabel(item({ staged: true }), formatMessage)).toBe('Staged');
    });

    it('labels unpublished content', () => {
      expect(getSandboxItemStateLabel(item({}), formatMessage)).toBe('Unpublished');
    });
  });

  describe('in the workflow', () => {
    it.each([
      ['new', 'New'],
      ['modified', 'Modified'],
      ['deleted', 'Deleted'],
      ['systemProcessing', 'System Processing'],
      ['submitted', 'Submitted'],
      ['scheduled', 'Scheduled'],
      ['publishing', 'Publishing'],
      ['submittedToStaging', 'Submitted to staging'],
      ['submittedToLive', 'Submitted to live'],
      ['disabled', 'Disabled']
    ])('labels the state %s', (state, label) => {
      expect(getSandboxItemStateLabel(item({ [state]: true }), formatMessage)).toBe(label);
    });

    it('prefers the workflow state over the publishing state', () => {
      expect(getSandboxItemStateLabel(item({ modified: true, live: true }), formatMessage)).toBe('Modified');
    });

    it('picks the state Studio ranks first', () => {
      expect(getSandboxItemStateLabel(item({ modified: true, locked: true, deleted: true }), formatMessage)).toBe(
        'Deleted'
      );
    });

    it('names the lock owner', () => {
      expect(getSandboxItemStateLabel(item({ locked: true }, { username: 'admin' }), formatMessage)).toBe(
        'Locked by admin'
      );
    });

    it('labels a lock without a known owner', () => {
      expect(getSandboxItemStateLabel(item({ locked: true }, {}), formatMessage)).toBe('Locked');
      expect(getSandboxItemStateLabel(item({ locked: true }), formatMessage)).toBe('Locked');
    });
  });
});
