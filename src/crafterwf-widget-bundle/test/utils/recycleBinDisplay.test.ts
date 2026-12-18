import { createIntl } from 'react-intl';
import { describe, expect, it } from 'vite-plus/test';

import de from '../../src/i18n/translations/de.json';
import { formatRecycleBinFailure } from '../../src/utils/recycleBinDisplay';

const { formatMessage } = createIntl({ locale: 'de', messages: de });

describe('formatRecycleBinFailure', () => {
  it('shows only the message of the code when it names the path', () => {
    const failure = { path: '/a', code: 'CONTENT_NOT_FOUND', params: { path: '/a' } };

    expect(formatRecycleBinFailure(failure, formatMessage)).toBe('Unter /a gibt es keinen Inhalt.');
  });

  it('names the path before the message of a code without path', () => {
    const failure = { path: '/a', code: 'INTERNAL_ERROR', params: {} };

    expect(formatRecycleBinFailure(failure, formatMessage)).toBe(
      '/a wurde nicht in den Papierkorb verschoben: Bei der Anfrage ist ein unerwarteter Fehler aufgetreten.'
    );
  });
});
