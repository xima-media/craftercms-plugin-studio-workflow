import { createIntl } from 'react-intl';
import { of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getWorkflowPackage: vi.fn(),
  openWorkflowPackage: vi.fn(),
  showStudioErrorSnack: vi.fn()
}));
vi.mock('../../../crafterwf-widget-bundle/api/workflowApi', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getWorkflowPackage: mocks.getWorkflowPackage
}));
vi.mock('../../../crafterwf-widget-bundle/utils/openWorkflowBoard', () => ({
  openWorkflowPackage: mocks.openWorkflowPackage
}));
vi.mock('../../../crafterwf-widget-bundle/utils/showStudioErrorSnack', () => ({
  showStudioErrorSnack: mocks.showStudioErrorSnack
}));

import {
  canOpenNotificationTarget,
  NOTIFICATION_TARGET,
  notificationTargetLinkLabel,
  notificationTargetTypeLabel,
  openNotificationTarget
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

describe('openNotificationTarget', () => {
  const dispatch = vi.fn();
  const previewPath = vi.fn();
  const packageNotification = { targetType: NOTIFICATION_TARGET.WORKFLOW_PACKAGE, targetId: 'p1' };

  beforeEach(() => vi.resetAllMocks());

  it('opens a package on the board of the workflow it belongs to', () => {
    mocks.getWorkflowPackage.mockReturnValue(of({ workflowPackage: { id: 'p1', workflowId: 'editorial' } }));

    openNotificationTarget(dispatch, 'site', packageNotification, formatMessage, previewPath);

    expect(mocks.getWorkflowPackage).toHaveBeenCalledWith('site', 'p1');
    expect(mocks.openWorkflowPackage).toHaveBeenCalledWith(dispatch, 'editorial', 'p1');
  });

  it('shows the translated message when the package no longer exists', () => {
    mocks.getWorkflowPackage.mockReturnValue(
      throwError(() => ({
        status: 404,
        code: 'PACKAGE_NOT_FOUND',
        params: { workflowPackageId: 'p1' },
        requestId: 'r1'
      }))
    );

    openNotificationTarget(dispatch, 'site', packageNotification, formatMessage, previewPath);

    expect(mocks.showStudioErrorSnack).toHaveBeenCalledWith('The package no longer exists.');
    expect(mocks.openWorkflowPackage).not.toHaveBeenCalled();
  });
});
