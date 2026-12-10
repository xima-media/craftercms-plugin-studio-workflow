import {
  buildCreateResultMessage,
  countSelectedOnPage,
  toLocalDateIso,
  toggleSelectedPath,
  toggleSelectedPaths
} from './packageBuilderSelection';
import { createIntl } from 'react-intl';

const { formatMessage } = createIntl({ locale: 'en' });

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

assert(toLocalDateIso(new Date(2026, 0, 5, 23, 30)) === '2026-01-05', 'local date keeps the viewer day');
assert(toLocalDateIso(new Date(2026, 11, 31, 0, 15)) === '2026-12-31', 'month and day are padded');

assert(toggleSelectedPath([], '/a.xml', true).join() === '/a.xml', 'select adds the path');
assert(toggleSelectedPath(['/a.xml'], '/a.xml', true).length === 1, 'selecting twice does not duplicate');
assert(toggleSelectedPath(['/a.xml', '/b.xml'], '/a.xml', false).join() === '/b.xml', 'deselect removes the path');

assert(
  toggleSelectedPaths(['/a.xml'], ['/a.xml', '/b.xml'], true).join() === '/a.xml,/b.xml',
  'selecting a page adds what is missing'
);
assert(
  toggleSelectedPaths(['/a.xml', '/c.xml'], ['/a.xml', '/b.xml'], false).join() === '/c.xml',
  'clearing a page keeps the selection of other pages'
);

assert(countSelectedOnPage(['/a.xml', '/c.xml'], ['/a.xml', '/b.xml']) === 1, 'count only looks at the page');

assert(buildCreateResultMessage(1, 0, formatMessage) === 'Package created.', 'one package, nothing skipped');
assert(buildCreateResultMessage(2, 0, formatMessage) === '2 packages created.', 'several packages name the count');
assert(
  buildCreateResultMessage(1, 1, formatMessage) === 'Package created. 1 item matched no workflow and stays selected.',
  'a single skipped path is named in singular'
);
assert(
  buildCreateResultMessage(2, 3, formatMessage) ===
    '2 packages created. 3 items matched no workflow and stay selected.',
  'several skipped paths are named in plural'
);

console.log('packageBuilderSelection tests passed');
