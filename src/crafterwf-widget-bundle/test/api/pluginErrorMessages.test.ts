import { createIntl } from 'react-intl';
import { describe, expect, it } from 'vite-plus/test';

import de from '../../src/i18n/translations/de.json';
import { formatPluginApiError } from '../../src/api/pluginErrorMessages';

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

  it.each([
    ['WORKFLOW_NOT_FOUND', { workflowId: 'w1' }, 'Der Workflow existiert nicht mehr.'],
    [
      'WORKFLOW_HAS_PACKAGES',
      { packageCount: 2 },
      'Der Workflow enthält noch 2 Pakete. Entfernen oder verschieben Sie die Pakete zuerst.'
    ],
    ['STEP_NOT_FOUND', { workflowStepId: 's1' }, 'Der Workflow-Schritt existiert nicht mehr. Laden Sie das Board neu.'],
    ['ADD_PACKAGE_NOT_ALLOWED', { workflowStepId: 's1' }, 'In diesem Schritt können keine Pakete angelegt werden.'],
    [
      'NOT_RESPONSIBLE_FOR_STEP',
      { workflowStepId: 's1' },
      'Sie sind für den Schritt nicht zuständig und können Pakete daraus nicht weiterbewegen.'
    ],
    [
      'NO_WORKFLOW',
      {},
      'Für dieses Projekt ist noch kein Workflow eingerichtet. ' +
        'Sie können einen Workflow unter Projektwerkzeuge → Crafter Workflow erstellen.'
    ]
  ])('shows the German message for %s', (code, params, expected) => {
    const german = createIntl({ locale: 'de', messages: de });
    const error = { status: 404, code, params, requestId: 'r1' };

    expect(formatPluginApiError(error, german.formatMessage)).toBe(expected);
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
