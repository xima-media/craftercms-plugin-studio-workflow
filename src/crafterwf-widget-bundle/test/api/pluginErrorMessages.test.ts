import { createIntl } from 'react-intl';
import { describe, expect, it } from 'vite-plus/test';

import de from '../../src/i18n/translations/de.json';
import { formatPluginApiError, formatPluginErrorCode } from '../../src/api/pluginErrorMessages';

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
    ['ATTACHMENT_NOT_FOUND', { attachmentId: 'a1' }, 'Der Anhang existiert in diesem Paket nicht mehr.'],
    ['COMMENT_NOT_FOUND', { commentId: 'c1' }, 'Der Kommentar existiert nicht mehr.'],
    ['NOTIFICATION_NOT_FOUND', { notificationId: 'n1' }, 'Die Benachrichtigung existiert nicht mehr.'],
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
    ],
    [
      'SCHEMA_NOT_READY',
      {},
      'Die Workflow-Datenbank ist nicht installiert oder nicht aktuell. ' +
        'Ein Administrator muss sie unter Projektwerkzeuge → Crafter Workflow installieren oder aktualisieren.'
    ],
    [
      'SCHEMA_PRIVILEGES_MISSING',
      {},
      'Der Datenbankbenutzer von Studio hat keine Rechte auf die Workflow-Datenbank. ' +
        'Ein Systemadministrator muss sie einrichten.'
    ],
    [
      'SCHEMA_MIGRATION_LOCKED',
      {},
      'Die Workflow-Datenbank wird bereits aktualisiert. Versuchen Sie es später erneut.'
    ],
    ['RECYCLE_BIN_ACCESS_DENIED', {}, 'Sie haben keinen Zugriff auf den Papierkorb.'],
    ['RECYCLE_BIN_CONTENT_DENIED', { path: '/a' }, 'Sie dürfen /a nicht löschen.'],
    ['RECYCLE_BIN_ITEM_NOT_FOUND', { id: 'r1' }, 'Der Eintrag im Papierkorb existiert nicht mehr.'],
    ['CONTENT_NOT_FOUND', { path: '/a' }, 'Unter /a gibt es keinen Inhalt.'],
    ['RECYCLE_BIN_ITEM_NOT_BINNED', { id: 'r1', state: 'purged' }, 'Der Eintrag liegt nicht mehr im Papierkorb.'],
    ['RECYCLE_BIN_ALREADY_BINNED', { path: '/a' }, '/a liegt bereits im Papierkorb.'],
    [
      'RESTORE_PATH_TAKEN',
      { originalPath: '/a' },
      'Unter /a liegt inzwischen anderer Inhalt. Bestätigen Sie, um trotzdem wiederherzustellen.'
    ],
    ['BINNED_CONTENT_MISSING', { id: 'r1' }, 'Der Inhalt dieses Eintrags liegt nicht mehr im Papierkorb.'],
    [
      'STEP_ACTION_STAGING_DISABLED',
      { workflowStepId: 's1' },
      'Die Schritt-Aktion konnte nicht veröffentlichen, weil Staging für dieses Projekt nicht aktiviert ist.'
    ],
    [
      'STEP_ACTION_NO_CONTENT',
      { workflowStepId: 's1' },
      'Die Schritt-Aktion konnte nicht veröffentlichen, weil das Paket keine veröffentlichbaren Inhalte enthält.'
    ],
    [
      'STEP_ACTION_PUBLISH_NOT_PERMITTED',
      { workflowStepId: 's1' },
      'Die Schritt-Aktion konnte nicht veröffentlichen, weil Sie diese Inhalte nicht veröffentlichen dürfen.'
    ],
    [
      'STEP_ACTION_PUBLISH_FAILED',
      { workflowStepId: 's1' },
      'Die Schritt-Aktion konnte die Inhalte des Pakets nicht veröffentlichen.'
    ],
    [
      'STEP_ACTION_INVALID_SUCCESS_STEP',
      { workflowStepId: 's1', successStepId: 's2' },
      'Die Schritt-Aktion wurde ausgeführt, aber der Schritt, in den das Paket danach wechseln soll, ' +
        'existiert im Workflow nicht mehr.'
    ],
    ['STEP_ACTION_REMOVE_FAILED', { workflowStepId: 's1' }, 'Die Schritt-Aktion konnte das Paket nicht entfernen.'],
    [
      'STEP_ACTION_LOOP',
      { workflowStepId: 's1' },
      'Die Schritt-Aktionen wurden angehalten, weil der Workflow das Paket immer wieder zwischen denselben Schritten ' +
        'weiterschickt.'
    ],
    ['STEP_ACTION_FAILED', { workflowStepId: 's1' }, 'Die Schritt-Aktion ist fehlgeschlagen.'],
    [
      'MOVE_TRANSITION_NOT_ALLOWED',
      { workflowStepId: 's1' },
      'Pakete können nicht direkt in diesen Schritt verschoben werden.'
    ],
    [
      'MOVE_CONTENT_NOT_ALLOWED',
      { workflowStepId: 's1', contentPath: '/site/a.xml' },
      'Der Inhalt /site/a.xml ist in diesem Schritt nicht zulässig.'
    ]
  ])('shows the German message for %s', (code, params, expected) => {
    const german = createIntl({ locale: 'de', messages: de });
    const error = { status: 404, code, params, requestId: 'r1' };

    expect(formatPluginApiError(error, german.formatMessage)).toBe(expected);
  });

  it('shows the English message for SCHEMA_NOT_READY', () => {
    const error = { status: 503, code: 'SCHEMA_NOT_READY', params: {}, requestId: 'r1' };

    expect(formatPluginApiError(error, formatMessage)).toBe(
      'The workflow database is not installed or not up to date. ' +
        'An administrator has to install or update it in Project Tools → Crafter Workflow.'
    );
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

describe('formatPluginErrorCode', () => {
  it('shows the message of a known code with its params filled in', () => {
    expect(formatPluginErrorCode('CONTENT_NOT_FOUND', { path: '/a' }, formatMessage)).toBe(
      'There is no content at /a.'
    );
  });

  it.each([
    [
      'STEP_ACTION_STAGING_DISABLED',
      {},
      'The step action could not publish because staging is not enabled for this project.'
    ],
    [
      'STEP_ACTION_NO_CONTENT',
      {},
      'The step action could not publish because the package contains no publishable content.'
    ],
    [
      'STEP_ACTION_PUBLISH_NOT_PERMITTED',
      {},
      'The step action could not publish because you are not allowed to publish this content.'
    ],
    ['STEP_ACTION_PUBLISH_FAILED', {}, 'The step action could not publish the content of the package.'],
    [
      'STEP_ACTION_INVALID_SUCCESS_STEP',
      { successStepId: 's2' },
      'The step action ran, but the step the package should move on to afterwards no longer exists in the workflow.'
    ],
    ['STEP_ACTION_REMOVE_FAILED', {}, 'The step action could not remove the package.'],
    [
      'STEP_ACTION_LOOP',
      {},
      'The step actions were stopped because the workflow keeps sending the package around between the same steps.'
    ],
    ['STEP_ACTION_FAILED', {}, 'The step action failed.'],
    ['MOVE_TRANSITION_NOT_ALLOWED', {}, 'Packages cannot be moved directly to that step.'],
    ['MOVE_CONTENT_NOT_ALLOWED', { contentPath: '/site/a.xml' }, 'The content /site/a.xml is not allowed in that step.']
  ])('shows the English message for the step action or move code %s', (code, params, expected) => {
    expect(formatPluginErrorCode(code, { workflowStepId: 's1', ...params }, formatMessage)).toBe(expected);
  });

  it.each([['INTERNAL_ERROR'], ['SOMETHING_NEW']])('shows the unexpected-error message for %s', (code) => {
    expect(formatPluginErrorCode(code, {}, formatMessage)).toBe('The request failed unexpectedly.');
  });
});
