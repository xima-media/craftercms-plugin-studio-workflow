import { firstValueFrom, of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';

const ajax = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), postJSON: vi.fn() }));
vi.mock('@craftercms/studio-ui/utils/ajax', () => ajax);

import { listPackageAuditLog, searchAuditLog } from '../../src/api/auditApi';
import { PLUGIN_SERVICE_BASE } from '../../src/api/pluginApi';

const page = {
  entries: [],
  total: 0,
  page: 1,
  pageSize: 25,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false
};

describe('audit log calls', () => {
  beforeEach(() => {
    ajax.get.mockReset();
    ajax.get.mockReturnValue(of({ response: { result: page } }));
  });

  it('searches with GET, leaves out empty filters and returns the unwrapped result', async () => {
    const result = await firstValueFrom(
      searchAuditLog('site', { username: '', operation: 'package_created', q: 'title', page: 2, pageSize: 25 })
    );

    expect(result).toEqual(page);
    expect(ajax.get).toHaveBeenCalledWith(
      `${PLUGIN_SERVICE_BASE}/audit/list.json?siteId=site&operation=package_created&q=title&page=2&pageSize=25`
    );
  });

  it('lists the entries of a package by target type and ID', async () => {
    await firstValueFrom(listPackageAuditLog('site', 'p1', 3, 10, 'username', 'asc'));

    expect(ajax.get).toHaveBeenCalledWith(
      `${PLUGIN_SERVICE_BASE}/audit/list.json?siteId=site` +
        '&targetType=package&targetId=p1&page=3&pageSize=10&sortBy=username&sortOrder=asc'
    );
  });
});
