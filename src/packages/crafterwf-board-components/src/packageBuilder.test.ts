import {
  isPackageBuilderEmpty,
  mapDetailPackageBuilder,
  toPackageBuilderPayload,
  validatePackageBuilder
} from './packageBuilder';
import { createIntl } from 'react-intl';

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

const { formatMessage } = createIntl({ locale: 'en' });

const empty = mapDetailPackageBuilder(null, 'backlog');
assert(empty.stepId === 'backlog', 'unconfigured workflow preselects the first step');
assert(isPackageBuilderEmpty(empty), 'preselected step alone does not configure the feature');
assert(validatePackageBuilder(empty, formatMessage) === null, 'an untouched section saves without complaint');
assert(
  toPackageBuilderPayload(empty).titlePrefix === '' && toPackageBuilderPayload(empty).contentTypeFilters.length === 0,
  'an untouched section is sent as an empty configuration so it can be turned off'
);

const loaded = mapDetailPackageBuilder(
  {
    stepId: 'review',
    titlePrefix: 'Work:',
    contentTypeFilters: [{ contentType: '/page/entry', pathRegex: '' }],
    assetFilters: [{ category: 'image', pathRegex: '^/static-assets/.*' }]
  },
  'backlog'
);
assert(loaded.stepId === 'review', 'loaded configuration keeps its own step');
assert(!isPackageBuilderEmpty(loaded), 'loaded configuration counts as configured');
assert(loaded.contentTypeFilters[0].clientKey.length > 0, 'loaded contentTypeFilters get a client key');
assert(loaded.assetFilters[0].category === 'image', 'asset rules are read back');
assert(loaded.assetFilters[0].clientKey.length > 0, 'loaded asset rules get a client key');

const assetsOnly = mapDetailPackageBuilder(
  { stepId: 'review', titlePrefix: 'Files:', contentTypeFilters: [], assetFilters: [{ category: '', pathRegex: '' }] },
  'backlog'
);
assert(
  validatePackageBuilder(assetsOnly, formatMessage) === null,
  'a static asset rule alone is a valid configuration'
);
assert(!isPackageBuilderEmpty(assetsOnly), 'a static asset rule counts as configured');

const legacy = mapDetailPackageBuilder(
  { stepId: 'review', titlePrefix: 'Work:', contentTypeFilters: [{ contentType: '/page/entry', pathRegex: '' }] },
  'backlog'
);
assert(legacy.assetFilters.length === 0, 'a definition without an asset list reads as an empty one');

assert(
  validatePackageBuilder({ ...loaded, titlePrefix: '  ' }, formatMessage) !== null,
  'a started section without a prefix is rejected'
);
assert(
  validatePackageBuilder({ ...loaded, stepId: '' }, formatMessage) !== null,
  'a started section without a step is rejected'
);
assert(
  validatePackageBuilder({ ...loaded, contentTypeFilters: [], assetFilters: [] }, formatMessage) !== null,
  'a prefix without any rule is rejected'
);
assert(validatePackageBuilder(loaded, formatMessage) === null, 'a complete section passes');

const payload = toPackageBuilderPayload({
  stepId: 'review',
  titlePrefix: '  Work:  ',
  contentTypeFilters: [{ contentType: ' /page/entry ', pathRegex: ' ^/site/website/.* ', clientKey: 'k1' }],
  assetFilters: [{ category: ' image ', pathRegex: '  ', clientKey: 'k2' }]
});
assert(payload.titlePrefix === 'Work:', 'prefix is trimmed on save');
assert(payload.contentTypeFilters[0].contentType === '/page/entry', 'content type is trimmed on save');
assert(payload.contentTypeFilters[0].pathRegex === '^/site/website/.*', 'path regex is trimmed on save');
assert(!('clientKey' in payload.contentTypeFilters[0]), 'client keys stay in the editor');
assert(payload.assetFilters?.[0].category === 'image', 'asset category is trimmed on save');
assert(payload.assetFilters?.[0].pathRegex === '', 'a blank asset path regex is saved as empty');

console.log('packageBuilder tests passed');
