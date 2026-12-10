/**
 * Automatic actions a workflow step can carry, with the options the workflow editor offers for them and the helpers that
 * classify and label a configured action.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { defineMessages, IntlShape, MessageDescriptor } from 'react-intl';

export type StepActionType =
  | 'none'
  | 'request_publish_staging'
  | 'request_publish_live'
  | 'publish_staging'
  | 'publish_live'
  | 'archive_package';

export const STEP_ACTION_NONE: StepActionType = 'none';

export const STEP_ACTION_ARCHIVE_PACKAGE: StepActionType = 'archive_package';

/** Sentinel for "no success step" in the workflow editor Select (MUI needs a non-empty value). */
export const SUCCESS_STEP_NONE = '__none__';

const messages = defineMessages({
  none: {
    id: 'org.rd.plugin.crafterwf.stepActions.none',
    defaultMessage: 'None'
  },
  requestPublishStaging: {
    id: 'org.rd.plugin.crafterwf.stepActions.requestPublishStaging',
    defaultMessage: 'Request publish to staging'
  },
  requestPublishLive: {
    id: 'org.rd.plugin.crafterwf.stepActions.requestPublishLive',
    defaultMessage: 'Request publish to live'
  },
  publishStaging: {
    id: 'org.rd.plugin.crafterwf.stepActions.publishStaging',
    defaultMessage: 'Publish to staging'
  },
  publishLive: {
    id: 'org.rd.plugin.crafterwf.stepActions.publishLive',
    defaultMessage: 'Publish to live'
  },
  archivePackage: {
    id: 'org.rd.plugin.crafterwf.stepActions.archivePackage',
    defaultMessage: 'Archive package'
  }
});

export type StepActionOption = { value: StepActionType; label: MessageDescriptor; requiresStaging?: boolean };

export const PUBLISH_ACTION_OPTIONS: StepActionOption[] = [
  { value: 'request_publish_staging', label: messages.requestPublishStaging, requiresStaging: true },
  { value: 'request_publish_live', label: messages.requestPublishLive },
  { value: 'publish_staging', label: messages.publishStaging, requiresStaging: true },
  { value: 'publish_live', label: messages.publishLive }
];

export const ARCHIVE_ACTION_OPTIONS: StepActionOption[] = [
  { value: 'archive_package', label: messages.archivePackage }
];

export const STEP_ACTION_OPTIONS: StepActionOption[] = [
  { value: 'none', label: messages.none },
  ...PUBLISH_ACTION_OPTIONS,
  ...ARCHIVE_ACTION_OPTIONS
];

const AUTOMATED_ACTION_VALUES = new Set<StepActionType>(
  [...PUBLISH_ACTION_OPTIONS, ...ARCHIVE_ACTION_OPTIONS].map((option) => option.value)
);

export function normalizeStepActionType(value: unknown): StepActionType {
  const type = typeof value === 'string' ? value.trim() : '';
  if (AUTOMATED_ACTION_VALUES.has(type as StepActionType)) {
    return type as StepActionType;
  }
  return 'none';
}

export function stepActionTypeFromLegacy(step: {
  actionRequestPublishStaging?: boolean;
  actionRequestPublishLive?: boolean;
  actionPublishStaging?: boolean;
  actionPublishLive?: boolean;
}): StepActionType {
  if (step.actionRequestPublishStaging) {
    return 'request_publish_staging';
  }
  if (step.actionRequestPublishLive) {
    return 'request_publish_live';
  }
  if (step.actionPublishStaging) {
    return 'publish_staging';
  }
  if (step.actionPublishLive) {
    return 'publish_live';
  }
  return 'none';
}

export function hasStepAction(actionType?: StepActionType | string | null): boolean {
  return normalizeStepActionType(actionType) !== 'none';
}

export function hasPublishStepAction(actionType?: StepActionType | string | null): boolean {
  const normalized = normalizeStepActionType(actionType);
  return normalized !== 'none' && normalized !== STEP_ACTION_ARCHIVE_PACKAGE;
}

export function isArchiveStepAction(actionType?: StepActionType | string | null): boolean {
  return normalizeStepActionType(actionType) === STEP_ACTION_ARCHIVE_PACKAGE;
}

/**
 * Returns the translated label of the automatic action configured on a step.
 *
 * @param actionType the step's action type, unknown values count as none
 * @param formatMessage the caller's `formatMessage`, which decides the language
 * @return the label, or `null` when the step has no action
 */
export function getStepActionLabel(
  actionType: StepActionType | string | null | undefined,
  formatMessage: IntlShape['formatMessage']
): string | null {
  const normalized = normalizeStepActionType(actionType);
  if (normalized === 'none') {
    return null;
  }
  const label = STEP_ACTION_OPTIONS.find((option) => option.value === normalized)?.label;
  return label ? formatMessage(label) : normalized;
}

/**
 * Returns the translated labels of the automatic actions configured on a step, one per step today.
 *
 * @param actionType the step's action type, unknown values count as none
 * @param formatMessage the caller's `formatMessage`, which decides the language
 * @return the labels, empty when the step has no action
 */
export function getStepActionDescriptions(
  actionType: StepActionType | string | null | undefined,
  formatMessage: IntlShape['formatMessage']
): string[] {
  const label = getStepActionLabel(actionType, formatMessage);
  return label ? [label] : [];
}
