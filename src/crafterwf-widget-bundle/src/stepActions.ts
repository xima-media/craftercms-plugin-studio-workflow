/**
 * Automatic actions a workflow step can carry, with the options the workflow editor offers for them and the helpers that
 * classify and label a configured action.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { defineMessages, IntlShape, MessageDescriptor } from 'react-intl';

export type StepActionType = 'none' | 'publish_staging' | 'publish_live' | 'remove_package';

export const STEP_ACTION_NONE: StepActionType = 'none';

export const STEP_ACTION_REMOVE_PACKAGE: StepActionType = 'remove_package';

/** Sentinel for "no success step" in the workflow editor Select (MUI needs a non-empty value). */
export const SUCCESS_STEP_NONE = '__none__';

const messages = defineMessages({
  none: {
    id: 'de.xima.craftercms.plugin.crafterwf.stepActions.none',
    defaultMessage: 'None'
  },
  publishStaging: {
    id: 'de.xima.craftercms.plugin.crafterwf.stepActions.publishStaging',
    defaultMessage: 'Publish to staging'
  },
  publishLive: {
    id: 'de.xima.craftercms.plugin.crafterwf.stepActions.publishLive',
    defaultMessage: 'Publish to live'
  },
  removePackage: {
    id: 'de.xima.craftercms.plugin.crafterwf.stepActions.removePackage',
    defaultMessage: 'Remove package'
  }
});

export type StepActionOption = { value: StepActionType; label: MessageDescriptor; requiresStaging?: boolean };

export const PUBLISH_ACTION_OPTIONS: StepActionOption[] = [
  { value: 'publish_staging', label: messages.publishStaging, requiresStaging: true },
  { value: 'publish_live', label: messages.publishLive }
];

export const REMOVE_ACTION_OPTIONS: StepActionOption[] = [{ value: 'remove_package', label: messages.removePackage }];

export const STEP_ACTION_OPTIONS: StepActionOption[] = [
  { value: 'none', label: messages.none },
  ...PUBLISH_ACTION_OPTIONS,
  ...REMOVE_ACTION_OPTIONS
];

const AUTOMATED_ACTION_VALUES = new Set<StepActionType>(
  [...PUBLISH_ACTION_OPTIONS, ...REMOVE_ACTION_OPTIONS].map((option) => option.value)
);

/**
 * Reduces a stored action value to a known action.
 *
 * @param value the raw `actionType` of a step
 * @return the action, `none` for blank and unknown values
 */
export function normalizeStepActionType(value: unknown): StepActionType {
  const type = typeof value === 'string' ? value.trim() : '';
  if (AUTOMATED_ACTION_VALUES.has(type as StepActionType)) {
    return type as StepActionType;
  }
  return 'none';
}

/**
 * Tells whether a step runs an automatic action on the packages that enter it.
 *
 * @param actionType the step's action type, unknown values count as none
 * @return true for every action except `none`.
 */
export function hasStepAction(actionType?: string | null): boolean {
  return normalizeStepActionType(actionType) !== 'none';
}

/**
 * Tells whether a step publishes the content of the packages that enter it.
 *
 * @param actionType the step's action type, unknown values count as none
 * @return true for `publish_staging` and `publish_live`
 */
export function hasPublishStepAction(actionType?: string | null): boolean {
  const normalized = normalizeStepActionType(actionType);
  return normalized !== 'none' && normalized !== STEP_ACTION_REMOVE_PACKAGE;
}

/**
 * Tells whether a step removes every package that enters it.
 *
 * @param actionType the step's action type, unknown values count as none
 * @return true for `remove_package`
 */
export function isRemoveStepAction(actionType?: string | null): boolean {
  return normalizeStepActionType(actionType) === STEP_ACTION_REMOVE_PACKAGE;
}

/**
 * Returns the translated label of the automatic action configured on a step.
 *
 * @param actionType the step's action type, unknown values count as none
 * @param formatMessage the caller's `formatMessage`, which decides the language
 * @return the label, or `null` when the step has no action
 */
export function getStepActionLabel(
  actionType: string | null | undefined,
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
  actionType: string | null | undefined,
  formatMessage: IntlShape['formatMessage']
): string[] {
  const label = getStepActionLabel(actionType, formatMessage);
  return label ? [label] : [];
}
