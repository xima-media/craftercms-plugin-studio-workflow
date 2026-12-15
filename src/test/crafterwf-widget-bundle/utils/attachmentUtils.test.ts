import { createIntl } from 'react-intl';
import { describe, expect, it } from 'vitest';

import {
  extractContentPathFromAttachmentUrl,
  filterValidSandboxPaths,
  isSandboxContentPath,
  isStaticAssetPath,
  isValidContentPath,
  resolveAttachmentDisplayName,
  resolveAttachmentLabel,
  resolveAttachmentUrl,
  resolveSandboxItemPath
} from '../../../crafterwf-widget-bundle/utils/attachmentUtils';

const { formatMessage } = createIntl({ locale: 'en' });

describe('resolveAttachmentLabel', () => {
  it('prefers the label', () => {
    expect(resolveAttachmentLabel({ label: ' Home ', internalName: 'Internal', path: '/site/a.xml' })).toBe('Home');
  });

  it.each([
    [{ internalName: 'Internal' }, 'Internal'],
    [{ name: 'Name' }, 'Name'],
    [{ 'internal-name': 'Dashed' }, 'Dashed']
  ])('falls back through the name fields: %j', (item, expected) => {
    expect(resolveAttachmentLabel(item)).toBe(expected);
  });

  it('skips blank and literal undefined or null names', () => {
    expect(
      resolveAttachmentLabel({ label: '  ', internalName: 'undefined', name: 'null', path: '/site/a/b.xml' })
    ).toBe('b.xml');
  });

  it.each([
    [{ path: '/site/website/about/index.xml' }, 'index.xml'],
    [{ uri: '/static-assets/logo.png' }, 'logo.png'],
    [{ url: '/site/components/teaser.xml' }, 'teaser.xml']
  ])('uses the last segment of path, uri or url: %j', (item, expected) => {
    expect(resolveAttachmentLabel(item)).toBe(expected);
  });

  it('keeps a path without segments as is', () => {
    expect(resolveAttachmentLabel({ path: '/' })).toBe('/');
  });

  it('treats a string as a path', () => {
    expect(resolveAttachmentLabel('/site/website/index.xml')).toBe('index.xml');
  });
});

describe('isStaticAssetPath', () => {
  it('accepts a static asset path', () => {
    expect(isStaticAssetPath('/static-assets/images/logo.png')).toBe(true);
  });

  it.each([['/site/website/index.xml'], ['static-assets/logo.png'], [''], [null], [undefined]])(
    'rejects %j',
    (path) => {
      expect(isStaticAssetPath(path)).toBe(false);
    }
  );
});

describe('isValidContentPath', () => {
  it('accepts a content path', () => {
    expect(isValidContentPath('/site/website/index.xml')).toBe(true);
  });

  it.each([['null'], ['undefined'], [' null '], [''], ['   '], [null], [undefined]])('rejects %j', (path) => {
    expect(isValidContentPath(path)).toBe(false);
  });
});

describe('isSandboxContentPath', () => {
  it('accepts a site sandbox path', () => {
    expect(isSandboxContentPath('/site/website/articles/foo/index.xml')).toBe(true);
  });

  it('accepts a static asset path', () => {
    expect(isSandboxContentPath('/static-assets/images/logo.png')).toBe(true);
  });

  it('rejects a numeric id', () => {
    expect(isSandboxContentPath('123')).toBe(false);
  });

  it('rejects a URL', () => {
    expect(isSandboxContentPath('https://example.com/page')).toBe(false);
  });
});

describe('filterValidSandboxPaths', () => {
  it('drops invalid paths and duplicates', () => {
    expect(filterValidSandboxPaths(['/site/a.xml', null, '', '/site/a.xml'])).toEqual(['/site/a.xml']);
  });

  it('trims before comparing', () => {
    expect(filterValidSandboxPaths([' /site/a.xml', '/site/a.xml ', undefined, 'null'])).toEqual(['/site/a.xml']);
  });
});

describe('resolveSandboxItemPath', () => {
  it('resolves from path', () => {
    expect(resolveSandboxItemPath({ path: '/site/website/index.xml' })).toBe('/site/website/index.xml');
  });

  it('falls back to uri and localId', () => {
    expect(resolveSandboxItemPath({ path: '123', uri: '/site/a.xml' })).toBe('/site/a.xml');
    expect(resolveSandboxItemPath({ localId: ' /static-assets/b.png ' })).toBe('/static-assets/b.png');
  });

  it('ignores a numeric id', () => {
    expect(resolveSandboxItemPath({ id: 123 })).toBeNull();
  });

  it('ignores a bare URL', () => {
    expect(resolveSandboxItemPath({ url: 'https://example.com' })).toBeNull();
  });

  it('returns null without an item', () => {
    expect(resolveSandboxItemPath(null)).toBeNull();
    expect(resolveSandboxItemPath(undefined)).toBeNull();
  });
});

describe('extractContentPathFromAttachmentUrl', () => {
  it('returns null for an empty URL', () => {
    expect(extractContentPathFromAttachmentUrl('')).toBeNull();
  });

  it('returns a static asset path as is', () => {
    expect(extractContentPathFromAttachmentUrl('/static-assets/a%20b.png')).toBe('/static-assets/a%20b.png');
  });

  it('reads the contentId parameter up to the next parameter', () => {
    expect(extractContentPathFromAttachmentUrl('/studio/preview?site=x&contentId=/site/a.xml&mode=edit')).toBe(
      '/site/a.xml'
    );
  });

  it('decodes an encoded contentId value', () => {
    expect(extractContentPathFromAttachmentUrl('/studio/preview?contentId=%2Fsite%2Fa.xml')).toBe('/site/a.xml');
  });

  it('reads a fully encoded query', () => {
    expect(
      extractContentPathFromAttachmentUrl('/studio/preview#?site%3Dx%26contentId%3D%2Fsite%2Fa.xml%26mode%3Dedit')
    ).toBe('/site/a.xml');
  });

  it('reads an encoded marker when the URL cannot be decoded', () => {
    expect(extractContentPathFromAttachmentUrl('/x?bad=%E0%A4%A&contentId%3D%2Fsite%2Fa.xml%26y')).toBe('/site/a.xml');
  });

  it('returns null without a contentId', () => {
    expect(extractContentPathFromAttachmentUrl('https://example.com/page')).toBeNull();
  });

  it('returns null for an empty or undefined contentId', () => {
    expect(extractContentPathFromAttachmentUrl('/studio/preview?contentId=&mode=edit')).toBeNull();
    expect(extractContentPathFromAttachmentUrl('/studio/preview?contentId=undefined')).toBeNull();
  });
});

describe('resolveAttachmentUrl', () => {
  it('returns the extracted content path', () => {
    expect(resolveAttachmentUrl({ url: '/studio/preview?contentId=/site/a.xml' })).toBe('/site/a.xml');
  });

  it('returns a static asset path', () => {
    expect(resolveAttachmentUrl({ url: '/static-assets/logo.png' })).toBe('/static-assets/logo.png');
  });

  it('returns the URL itself when no path can be extracted', () => {
    expect(resolveAttachmentUrl({ url: 'https://example.com/page' })).toBe('https://example.com/page');
  });

  it('returns # without a URL', () => {
    expect(resolveAttachmentUrl({})).toBe('#');
  });
});

describe('resolveAttachmentDisplayName', () => {
  it('prefers the trimmed name', () => {
    expect(resolveAttachmentDisplayName({ name: ' Report ', url: '/static-assets/a.pdf' }, formatMessage)).toBe(
      'Report'
    );
  });

  it('uses the last segment of the extracted path when the name is missing or a literal null', () => {
    expect(resolveAttachmentDisplayName({ name: 'null', url: '/static-assets/docs/a.pdf' }, formatMessage)).toBe(
      'a.pdf'
    );
    expect(resolveAttachmentDisplayName({ url: '/studio/preview?contentId=/site/b.xml' }, formatMessage)).toBe('b.xml');
  });

  it('uses the URL when no path can be extracted', () => {
    expect(resolveAttachmentDisplayName({ url: 'https://example.com/page' }, formatMessage)).toBe(
      'https://example.com/page'
    );
  });

  it('uses the translated generic name without name and URL', () => {
    expect(resolveAttachmentDisplayName({}, formatMessage)).toBe('Attachment');
  });
});
