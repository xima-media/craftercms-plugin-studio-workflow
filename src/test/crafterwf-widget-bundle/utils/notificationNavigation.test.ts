import { createIntl } from 'react-intl';
import { describe, expect, it } from 'vitest';

import {
  canOpenNotificationTarget,
  NOTIFICATION_TARGET,
  notificationTargetLinkLabel,
  notificationTargetTypeLabel
} from '../../../crafterwf-widget-bundle/utils/notificationNavigation';

const { formatMessage } = createIntl({ locale: 'en' });

describe('notificationTargetTypeLabel', () => {
  it('names a content target', () => {
    expect(notificationTargetTypeLabel(NOTIFICATION_TARGET.CONTENT, formatMessage)).toBe('Content');
  });

  it('names a package target', () => {
    expect(notificationTargetTypeLabel(NOTIFICATION_TARGET.WORKFLOW_PACKAGE, formatMessage)).toBe('Workflow Package');
  });

  it('returns an unknown type as is', () => {
    expect(notificationTargetTypeLabel('workflow', formatMessage)).toBe('workflow');
  });

  it('returns null without a type', () => {
    expect(notificationTargetTypeLabel(undefined, formatMessage)).toBeNull();
    expect(notificationTargetTypeLabel('', formatMessage)).toBeNull();
  });
});

describe('notificationTargetLinkLabel', () => {
  it('prefers the target title', () => {
    expect(notificationTargetLinkLabel({ targetTitle: 'Home', targetId: '/site/a.xml' }, formatMessage)).toBe('Home');
  });

  it('falls back to the target id', () => {
    expect(notificationTargetLinkLabel({ targetId: '/site/a.xml' }, formatMessage)).toBe('/site/a.xml');
  });

  it('falls back to a generic text', () => {
    expect(notificationTargetLinkLabel({}, formatMessage)).toBe('Open');
  });
});

describe('canOpenNotificationTarget', () => {
  it('needs both target type and id', () => {
    expect(canOpenNotificationTarget({ targetType: 'content', targetId: '/site/a.xml' })).toBe(true);
    expect(canOpenNotificationTarget({ targetType: 'content' })).toBe(false);
    expect(canOpenNotificationTarget({ targetId: '/site/a.xml' })).toBe(false);
  });
});
