import { firstValueFrom, of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vite-plus/test';

const ajax = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), postJSON: vi.fn() }));
vi.mock('@craftercms/studio-ui/utils/ajax', () => ajax);

import { checkWorkflowBypass } from '../../src/api/bypassApi';
import { PLUGIN_SERVICE_BASE } from '../../src/api/pluginApi';

describe('checkWorkflowBypass', () => {
  it('sends the non-empty paths comma-separated with the action and returns the unwrapped result', async () => {
    const result = { action: 'publish', blocked: false, violations: [] };
    ajax.get.mockReturnValue(of({ response: { result } }));

    expect(await firstValueFrom(checkWorkflowBypass('site', ['/site/a.xml', '', '/site/b.xml'], 'publish'))).toEqual(
      result
    );
    expect(ajax.get).toHaveBeenCalledWith(
      `${PLUGIN_SERVICE_BASE}/workflow-bypass/check.json?siteId=site` +
        '&contentPaths=%2Fsite%2Fa.xml%2C%2Fsite%2Fb.xml&action=publish'
    );
  });

  it('fails with the error code when the schema is not ready', async () => {
    ajax.get.mockReturnValue(
      throwError(() => ({
        status: 503,
        response: { result: { error: { code: 'SCHEMA_NOT_READY', requestId: 'r1' } } }
      }))
    );

    await expect(firstValueFrom(checkWorkflowBypass('site', ['/site/a.xml'], 'reject'))).rejects.toEqual({
      status: 503,
      code: 'SCHEMA_NOT_READY',
      params: {},
      requestId: 'r1'
    });
  });
});
