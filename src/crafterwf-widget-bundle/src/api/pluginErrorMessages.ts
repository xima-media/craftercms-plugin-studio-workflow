/**
 * Translated messages for the error codes of the plugin's REST endpoints, including the codes of a failed step action
 * and a blocked move. Users only ever see these texts, never what the server sends, so each code an endpoint can return
 * gets its message here.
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
  RECYCLE_BIN_ACCESS_DENIED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ACCESS_DENIED',
    defaultMessage: 'You have no access to the recycle bin.'
  },
  RECYCLE_BIN_CONTENT_DENIED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_CONTENT_DENIED',
    defaultMessage: 'You are not allowed to delete {path}.'
  },
  RECYCLE_BIN_ITEM_NOT_FOUND: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ITEM_NOT_FOUND',
    defaultMessage: 'The recycle bin entry no longer exists.'
  },
  CONTENT_NOT_FOUND: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.CONTENT_NOT_FOUND',
    defaultMessage: 'There is no content at {path}.'
  },
  RECYCLE_BIN_ITEM_NOT_BINNED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ITEM_NOT_BINNED',
    defaultMessage: 'The entry is no longer in the recycle bin.'
  },
  RECYCLE_BIN_ALREADY_BINNED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ALREADY_BINNED',
    defaultMessage: '{path} is already in the recycle bin.'
  },
  RESTORE_PATH_TAKEN: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.RESTORE_PATH_TAKEN',
    defaultMessage: 'Content now exists at {originalPath}. Confirm to restore anyway.'
  },
  BINNED_CONTENT_MISSING: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.BINNED_CONTENT_MISSING',
    defaultMessage: 'The content of this entry is no longer in the recycle bin.'
  },
  STEP_ACTION_STAGING_DISABLED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_STAGING_DISABLED',
    defaultMessage: 'The step action could not publish because staging is not enabled for this project.'
  },
  STEP_ACTION_NO_CONTENT: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_NO_CONTENT',
    defaultMessage: 'The step action could not publish because the package contains no publishable content.'
  },
  STEP_ACTION_PUBLISH_NOT_PERMITTED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_PUBLISH_NOT_PERMITTED',
    defaultMessage: 'The step action could not publish because you are not allowed to publish this content.'
  },
  STEP_ACTION_PUBLISH_FAILED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_PUBLISH_FAILED',
    defaultMessage: 'The step action could not publish the content of the package.'
  },
  STEP_ACTION_INVALID_SUCCESS_STEP: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_INVALID_SUCCESS_STEP',
    defaultMessage:
      'The step action ran, but the step the package should move on to afterwards no longer exists in the workflow.'
  },
  STEP_ACTION_REMOVE_FAILED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_REMOVE_FAILED',
    defaultMessage: 'The step action could not remove the package.'
  },
  STEP_ACTION_LOOP: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_LOOP',
    defaultMessage:
      'The step actions were stopped because the workflow keeps sending the package around between the same steps.'
  },
  STEP_ACTION_FAILED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_FAILED',
    defaultMessage: 'The step action failed.'
  },
  MOVE_TRANSITION_NOT_ALLOWED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.MOVE_TRANSITION_NOT_ALLOWED',
    defaultMessage: 'Packages cannot be moved directly to that step.'
  },
  MOVE_CONTENT_NOT_ALLOWED: {
    id: 'de.xima.craftercms.plugin.crafterwf.apiError.MOVE_CONTENT_NOT_ALLOWED',
    defaultMessage: 'The content {contentPath} is not allowed in that step.'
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
  RECYCLE_BIN_ACCESS_DENIED: messages.RECYCLE_BIN_ACCESS_DENIED,
  RECYCLE_BIN_CONTENT_DENIED: messages.RECYCLE_BIN_CONTENT_DENIED,
  RECYCLE_BIN_ITEM_NOT_FOUND: messages.RECYCLE_BIN_ITEM_NOT_FOUND,
  CONTENT_NOT_FOUND: messages.CONTENT_NOT_FOUND,
  RECYCLE_BIN_ITEM_NOT_BINNED: messages.RECYCLE_BIN_ITEM_NOT_BINNED,
  RECYCLE_BIN_ALREADY_BINNED: messages.RECYCLE_BIN_ALREADY_BINNED,
  RESTORE_PATH_TAKEN: messages.RESTORE_PATH_TAKEN,
  BINNED_CONTENT_MISSING: messages.BINNED_CONTENT_MISSING,
  STEP_ACTION_STAGING_DISABLED: messages.STEP_ACTION_STAGING_DISABLED,
  STEP_ACTION_NO_CONTENT: messages.STEP_ACTION_NO_CONTENT,
  STEP_ACTION_PUBLISH_NOT_PERMITTED: messages.STEP_ACTION_PUBLISH_NOT_PERMITTED,
  STEP_ACTION_PUBLISH_FAILED: messages.STEP_ACTION_PUBLISH_FAILED,
  STEP_ACTION_INVALID_SUCCESS_STEP: messages.STEP_ACTION_INVALID_SUCCESS_STEP,
  STEP_ACTION_REMOVE_FAILED: messages.STEP_ACTION_REMOVE_FAILED,
  STEP_ACTION_LOOP: messages.STEP_ACTION_LOOP,
  STEP_ACTION_FAILED: messages.STEP_ACTION_FAILED,
  MOVE_TRANSITION_NOT_ALLOWED: messages.MOVE_TRANSITION_NOT_ALLOWED,
  MOVE_CONTENT_NOT_ALLOWED: messages.MOVE_CONTENT_NOT_ALLOWED,
  NO_WORKFLOW: messages.NO_WORKFLOW,
  SCHEMA_NOT_READY: messages.SCHEMA_NOT_READY,
  SCHEMA_PRIVILEGES_MISSING: messages.SCHEMA_PRIVILEGES_MISSING,
  SCHEMA_MIGRATION_LOCKED: messages.SCHEMA_MIGRATION_LOCKED
};

/** Message for `NOT_RESPONSIBLE_FOR_STEP`, which the board also shows while dragging, before any request. */
export const NOT_RESPONSIBLE_FOR_STEP_MESSAGE: MessageDescriptor = messages.NOT_RESPONSIBLE_FOR_STEP;

/** Message for `MOVE_TRANSITION_NOT_ALLOWED`, which the board also shows while dragging, before any request. */
export const MOVE_TRANSITION_NOT_ALLOWED_MESSAGE: MessageDescriptor = messages.MOVE_TRANSITION_NOT_ALLOWED;

/** Message for `MOVE_CONTENT_NOT_ALLOWED`, which the board also shows while dragging, with `contentPath` as value. */
export const MOVE_CONTENT_NOT_ALLOWED_MESSAGE: MessageDescriptor = messages.MOVE_CONTENT_NOT_ALLOWED;

/**
 * Returns the translated message for a failed call to a plugin endpoint, for an unexpected or unknown code the general
 * message that names the request ID when the server logged one.
 *
 * @param error the failure as delivered by `pluginApi.ts`
 * @param formatMessage the caller's `formatMessage`, which decides the language
 * @returns the message for the code with its params filled in
 */
export function formatPluginApiError(error: PluginApiError, formatMessage: IntlShape['formatMessage']): string {
  if (!CODE_MESSAGES[error.code] && error.requestId) {
    return formatMessage(messages.unknown, { requestId: error.requestId });
  }
  return formatPluginErrorCode(error.code, error.params, formatMessage);
}

/**
 * Returns the translated message for an error code reported without a failed request, e.g. for one path of several
 * that `recycle-bin/bin` could not move or for a failed step action.
 *
 * @param code the error code
 * @param params the values the message needs
 * @param formatMessage the caller's `formatMessage`, which decides the language
 * @returns the message for the code with its params filled in, the unexpected-error message for an unknown code
 */
export function formatPluginErrorCode(
  code: string,
  params: Record<string, unknown>,
  formatMessage: IntlShape['formatMessage']
): string {
  const descriptor = CODE_MESSAGES[code];
  if (descriptor) {
    return formatMessage(descriptor, params as Record<string, string | number>);
  }
  return formatMessage(messages[INTERNAL_ERROR]);
}
