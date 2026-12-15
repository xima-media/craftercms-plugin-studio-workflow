import { describe, expect, it } from 'vitest';

import { excludeAttachedPaths } from '../../../crafterwf-widget-bundle/utils/contentAttachFeeds';

const entries = [{ path: '/site/a.xml' }, { path: '/site/b.xml' }, { path: '/static-assets/c.png' }];

describe('excludeAttachedPaths', () => {
  it('drops entries whose path is already attached', () => {
    expect(excludeAttachedPaths(entries, ['/site/b.xml', '/site/unknown.xml'])).toEqual([
      { path: '/site/a.xml' },
      { path: '/static-assets/c.png' }
    ]);
  });

  it('returns the entries themselves when nothing is attached', () => {
    expect(excludeAttachedPaths(entries, [])).toBe(entries);
  });
});
