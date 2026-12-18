/**
 * Translated messages for the error codes of the plugin's REST endpoints. Users only ever see these texts, never what
 * the server sends, so each code an endpoint can return gets its message here when that endpoint follows the contract.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { defineMessages, IntlShape, MessageDescriptor } from 'react-intl';

import { INTERNAL_ERROR, PluginApiError } from './pluginApi';

const messages = defineMessages({
  MISSING_PARAMETER: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.MISSING_PARAMETER',
    defaultMessage: 'The request is missing the value {name}.'
  },
  INVALID_PARAMETER: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.INVALID_PARAMETER',
    defaultMessage: 'The value {name} has an invalid format.'
  },
  PACKAGE_NOT_FOUND: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.PACKAGE_NOT_FOUND',
    defaultMessage: 'The package no longer exists.'
  },
  ATTACHMENT_NOT_FOUND: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.ATTACHMENT_NOT_FOUND',
    defaultMessage: 'The attachment no longer exists in this package.'
  },
  COMMENT_NOT_FOUND: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.COMMENT_NOT_FOUND',
    defaultMessage: 'The comment no longer exists.'
  },
  NOTIFICATION_NOT_FOUND: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.NOTIFICATION_NOT_FOUND',
    defaultMessage: 'The notification no longer exists.'
  },
  WORKFLOW_NOT_FOUND: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.WORKFLOW_NOT_FOUND',
    defaultMessage: 'The workflow no longer exists.'
  },
  WORKFLOW_HAS_PACKAGES: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.WORKFLOW_HAS_PACKAGES',
    defaultMessage:
      'The workflow still holds {packageCount, plural, one {# package} other {# packages}}. Remove or move them first.'
  },
  STEP_NOT_FOUND: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.STEP_NOT_FOUND',
    defaultMessage: 'The workflow step no longer exists. Reload the board.'
  },
  ADD_PACKAGE_NOT_ALLOWED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.ADD_PACKAGE_NOT_ALLOWED',
    defaultMessage: 'Packages cannot be added in this step.'
  },
  NOT_RESPONSIBLE_FOR_STEP: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.NOT_RESPONSIBLE_FOR_STEP',
    defaultMessage: 'You are not responsible for this step and cannot move packages out of it.'
  },
  NO_WORKFLOW: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.NO_WORKFLOW',
    defaultMessage: 'No workflow has been set up for this project yet. Create one in Project Tools → Crafter Workflow.'
  },
  SCHEMA_NOT_READY: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.SCHEMA_NOT_READY',
    defaultMessage:
      'The workflow database is not installed or not up to date. ' +
      'An administrator has to install or update it in Project Tools → Crafter Workflow.'
  },
  SCHEMA_PRIVILEGES_MISSING: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.SCHEMA_PRIVILEGES_MISSING',
    defaultMessage:
      "Studio's database user has no privileges on the workflow database. A system administrator has to set them up."
  },
  SCHEMA_MIGRATION_LOCKED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.SCHEMA_MIGRATION_LOCKED',
    defaultMessage: 'The workflow database is already being updated. Try again in a moment.'
  },
  INTERNAL_ERROR: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.INTERNAL_ERROR',
    defaultMessage: 'The request failed unexpectedly.'
  },
  unknown: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.unknown',
    defaultMessage: 'The request failed. Reference: {requestId}'
  }
});

const CODE_MESSAGES: Record<string, MessageDescriptor> = {
  MISSING_PARAMETER: messages.MISSING_PARAMETER,
  INVALID_PARAMETER: messages.INVALID_PARAMETER,
  PACKAGE_NOT_FOUND: messages.PACKAGE_NOT_FOUND,
  ATTACHMENT_NOT_FOUND: messages.ATTACHMENT_NOT_FOUND,
  COMMENT_NOT_FOUND: messages.COMMENT_NOT_FOUND,
  NOTIFICATION_NOT_FOUND: messages.NOTIFICATION_NOT_FOUND,
  WORKFLOW_NOT_FOUND: messages.WORKFLOW_NOT_FOUND,
  WORKFLOW_HAS_PACKAGES: messages.WORKFLOW_HAS_PACKAGES,
  STEP_NOT_FOUND: messages.STEP_NOT_FOUND,
  ADD_PACKAGE_NOT_ALLOWED: messages.ADD_PACKAGE_NOT_ALLOWED,
  NOT_RESPONSIBLE_FOR_STEP: messages.NOT_RESPONSIBLE_FOR_STEP,
  NO_WORKFLOW: messages.NO_WORKFLOW,
  SCHEMA_NOT_READY: messages.SCHEMA_NOT_READY,
  SCHEMA_PRIVILEGES_MISSING: messages.SCHEMA_PRIVILEGES_MISSING,
  SCHEMA_MIGRATION_LOCKED: messages.SCHEMA_MIGRATION_LOCKED
};

/** Message for `NOT_RESPONSIBLE_FOR_STEP`, which the board also shows while dragging, before any request. */
export const NOT_RESPONSIBLE_FOR_STEP_MESSAGE: MessageDescriptor = messages.NOT_RESPONSIBLE_FOR_STEP;

/**
 * Returns the translated message for a failed call to a plugin endpoint, for an unexpected or unknown code the general
 * message that names the request ID when the server logged one.
 *
 * @param error the failure as delivered by `pluginApi.ts`
 * @param formatMessage the caller's `formatMessage`, which decides the language
 * @returns the message for the code with its params filled in
 */
export function formatPluginApiError(error: PluginApiError, formatMessage: IntlShape['formatMessage']): string {
  const descriptor = CODE_MESSAGES[error.code];
  if (descriptor) {
    return formatMessage(descriptor, error.params as Record<string, string | number>);
  }
  if (error.requestId) {
    return formatMessage(messages.unknown, { requestId: error.requestId });
  }
  return formatMessage(messages[INTERNAL_ERROR]);
}
