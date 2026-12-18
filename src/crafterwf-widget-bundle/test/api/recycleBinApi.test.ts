import { firstValueFrom, of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';

const ajax = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), postJSON: vi.fn() }));
vi.mock('@craftercms/studio-ui/utils/ajax', () => ajax);

import { PLUGIN_SERVICE_BASE } from '../../src/api/pluginApi';
import {
  binContentPaths,
  canAccessRecycleBin,
  checkRecycleBinRestore,
  listRecycleBinItems,
  purgeRecycleBinItem,
  restoreRecycleBinItem
} from '../../src/api/recycleBinApi';

const envelope = (result: unknown) => of({ response: { result } });
const url = (path: string, query = '') => `${PLUGIN_SERVICE_BASE}/${path}.json?siteId=site${query}`;

describe('recycle bin calls', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('asks for access with GET', async () => {
    ajax.get.mockReturnValue(envelope({ allowed: true }));

    const result = await firstValueFrom(canAccessRecycleBin('site'));

    expect(result).toEqual({ allowed: true });
    expect(ajax.get).toHaveBeenCalledWith(url('recycle-bin/can-access'));
  });

  it('lists the binned entries with GET and the default paging, without a search term', async () => {
    ajax.get.mockReturnValue(envelope({ items: [], total: 0, page: 1, pageSize: 10, totalPages: 0 }));

    const result = await firstValueFrom(listRecycleBinItems('site'));

    expect(result.total).toBe(0);
    expect(ajax.get).toHaveBeenCalledWith(
      url('recycle-bin/list', '&state=binned&page=1&pageSize=10&sortBy=binnedOn&sortOrder=desc')
    );
  });

  it('lists with the given options and the trimmed search term', async () => {
    ajax.get.mockReturnValue(envelope({ items: [], total: 0, page: 2, pageSize: 25, totalPages: 0 }));

    await firstValueFrom(
      listRecycleBinItems('site', { page: 2, pageSize: 25, sortBy: 'internalName', sortOrder: 'asc', q: ' about ' })
    );

    expect(ajax.get).toHaveBeenCalledWith(
      url('recycle-bin/list', '&state=binned&page=2&pageSize=25&sortBy=internalName&sortOrder=asc&q=about')
    );
  });

  it('bins the paths with a JSON body and returns the failed paths with their code', async () => {
    const failure = { path: '/b', code: 'CONTENT_NOT_FOUND', params: { path: '/b' } };
    ajax.postJSON.mockReturnValue(envelope({ items: [{ id: 'r1' }], errors: [failure] }));

    const result = await firstValueFrom(binContentPaths('site', ['/a', '/b']));

    expect(result.errors).toEqual([failure]);
    expect(ajax.postJSON).toHaveBeenCalledWith(url('recycle-bin/bin'), { paths: ['/a', '/b'] });
  });

  it('checks a restore with GET', async () => {
    ajax.get.mockReturnValue(envelope({ collision: false, originalPath: '/a', existingPath: null }));

    await firstValueFrom(checkRecycleBinRestore('site', 'r1'));

    expect(ajax.get).toHaveBeenCalledWith(url('recycle-bin/check-restore', '&id=r1'));
  });

  it.each([
    [undefined, false],
    [true, true]
  ])('restores an entry with a JSON body, confirmCollision %s sent as %s', async (confirmCollision, sent) => {
    ajax.postJSON.mockReturnValue(envelope({ item: { id: 'r1', state: 'restored' } }));

    const result = await firstValueFrom(restoreRecycleBinItem('site', 'r1', confirmCollision));

    expect(result.item.state).toBe('restored');
    expect(ajax.postJSON).toHaveBeenCalledWith(url('recycle-bin/restore'), { id: 'r1', confirmCollision: sent });
  });

  it('purges an entry with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ item: { id: 'r1', state: 'purged' } }));

    await firstValueFrom(purgeRecycleBinItem('site', 'r1'));

    expect(ajax.postJSON).toHaveBeenCalledWith(url('recycle-bin/purge'), { id: 'r1' });
  });
});
