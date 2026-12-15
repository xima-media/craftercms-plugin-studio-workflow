import { createIntl } from 'react-intl';
import { describe, expect, it } from 'vitest';

import {
  getStepActionDescriptions,
  getStepActionLabel,
  hasPublishStepAction,
  hasStepAction,
  isArchiveStepAction,
  normalizeStepActionType,
  STEP_ACTION_ARCHIVE_PACKAGE,
  STEP_ACTION_NONE
} from '../../crafterwf-widget-bundle/stepActions';

const { formatMessage } = createIntl({ locale: 'en' });

describe('normalizeStepActionType', () => {
  it.each(['publish_staging', 'publish_live', 'archive_package'])('keeps the automated action %s', (type) => {
    expect(normalizeStepActionType(type)).toBe(type);
  });

  it('keeps the archive action type', () => {
    expect(normalizeStepActionType('archive_package')).toBe(STEP_ACTION_ARCHIVE_PACKAGE);
  });

  it('trims the value', () => {
    expect(normalizeStepActionType(' publish_live ')).toBe('publish_live');
  });

  it.each([['invalid'], ['none'], [''], [null], [undefined], [42]])('maps %j to none', (value) => {
    expect(normalizeStepActionType(value)).toBe(STEP_ACTION_NONE);
  });
});

describe('hasStepAction', () => {
  it.each(['publish_staging', 'publish_live', 'archive_package'])('is true for %s', (type) => {
    expect(hasStepAction(type)).toBe(true);
  });

  it.each([['none'], ['invalid'], [null], [undefined]])('is false for %j', (type) => {
    expect(hasStepAction(type)).toBe(false);
  });
});

describe('hasPublishStepAction', () => {
  it.each(['publish_staging', 'publish_live'])('is true for %s', (type) => {
    expect(hasPublishStepAction(type)).toBe(true);
  });

  it.each([['archive_package'], ['none'], [null], [undefined]])('is false for %j', (type) => {
    expect(hasPublishStepAction(type)).toBe(false);
  });
});

describe('isArchiveStepAction', () => {
  it('is true for the archive action', () => {
    expect(isArchiveStepAction('archive_package')).toBe(true);
  });

  it.each([['publish_staging'], ['publish_live'], ['none'], [null], [undefined]])('is false for %j', (type) => {
    expect(isArchiveStepAction(type)).toBe(false);
  });
});

describe('getStepActionLabel', () => {
  it.each([
    ['publish_staging', 'Publish to staging'],
    ['publish_live', 'Publish to live'],
    ['archive_package', 'Archive package']
  ])('labels %s', (type, label) => {
    expect(getStepActionLabel(type, formatMessage)).toBe(label);
  });

  it.each([['none'], ['invalid'], [null], [undefined]])('returns null for %j', (type) => {
    expect(getStepActionLabel(type, formatMessage)).toBeNull();
  });
});

describe('getStepActionDescriptions', () => {
  it('returns the single label of the step action', () => {
    expect(getStepActionDescriptions('publish_live', formatMessage)).toEqual(['Publish to live']);
  });

  it('returns no label without a step action', () => {
    expect(getStepActionDescriptions('none', formatMessage)).toEqual([]);
    expect(getStepActionDescriptions(null, formatMessage)).toEqual([]);
  });
});
