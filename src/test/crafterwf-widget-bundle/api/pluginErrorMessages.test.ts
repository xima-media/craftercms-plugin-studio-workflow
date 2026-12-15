import { createIntl } from 'react-intl';
import { describe, expect, it } from 'vitest';

import de from '../../../crafterwf-widget-bundle/i18n/translations/de.json';
import { formatPluginApiError } from '../../../crafterwf-widget-bundle/api/pluginErrorMessages';

const { formatMessage } = createIntl({ locale: 'en' });

describe('formatPluginApiError', () => {
  it('shows the message of a known code with its params filled in', () => {
    const error = { status: 400, code: 'MISSING_PARAMETER', params: { name: 'workflowPackageId' }, requestId: 'r1' };

    expect(formatPluginApiError(error, formatMessage)).toBe('The request is missing the value workflowPackageId.');
  });

  it('shows the German message when the interface is German', () => {
    const german = createIntl({ locale: 'de', messages: de });
    const error = { status: 404, code: 'PACKAGE_NOT_FOUND', params: { workflowPackageId: 'p1' }, requestId: 'r1' };

    expect(formatPluginApiError(error, german.formatMessage)).toBe('Das Paket existiert nicht mehr.');
  });

  it.each([['SOMETHING_NEW'], ['INTERNAL_ERROR']])('shows the general message with the request ID for %s', (code) => {
    const error = { status: 409, code, params: {}, requestId: 'req-42' };

    expect(formatPluginApiError(error, formatMessage)).toBe('The request failed. Reference: req-42');
  });

  it('shows the unexpected-error message when there is no request ID', () => {
    const error = { status: 500, code: 'INTERNAL_ERROR', params: {}, requestId: null };

    expect(formatPluginApiError(error, formatMessage)).toBe('The request failed unexpectedly.');
  });
});
