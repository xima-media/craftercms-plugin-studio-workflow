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
    id: 'org.rd.plugin.crafterwf.apiError.MISSING_PARAMETER',
    defaultMessage: 'The request is missing the value {name}.'
  },
  INVALID_PARAMETER: {
    id: 'org.rd.plugin.crafterwf.apiError.INVALID_PARAMETER',
    defaultMessage: 'The value {name} has an invalid format.'
  },
  PACKAGE_NOT_FOUND: {
    id: 'org.rd.plugin.crafterwf.apiError.PACKAGE_NOT_FOUND',
    defaultMessage: 'The package no longer exists.'
  },
  INTERNAL_ERROR: {
    id: 'org.rd.plugin.crafterwf.apiError.INTERNAL_ERROR',
    defaultMessage: 'The request failed unexpectedly.'
  },
  unknown: {
    id: 'org.rd.plugin.crafterwf.apiError.unknown',
    defaultMessage: 'The request failed. Reference: {requestId}'
  }
});

const CODE_MESSAGES: Record<string, MessageDescriptor> = {
  MISSING_PARAMETER: messages.MISSING_PARAMETER,
  INVALID_PARAMETER: messages.INVALID_PARAMETER,
  PACKAGE_NOT_FOUND: messages.PACKAGE_NOT_FOUND
};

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
