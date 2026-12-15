import { firstValueFrom, of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const ajax = vi.hoisted(() => ({ get: vi.fn(), postJSON: vi.fn() }));
vi.mock('@craftercms/studio-ui/utils/ajax', () => ajax);

import {
  isPluginApiError,
  PLUGIN_SERVICE_BASE,
  pluginApiGet,
  pluginApiPost,
  PluginApiError
} from '../../../crafterwf-widget-bundle/api/pluginApi';

const envelope = (result: unknown) => ({ response: { response: { code: 0, message: 'OK' }, result } });

async function failure(request: Promise<unknown>): Promise<PluginApiError> {
  try {
    await request;
  } catch (error) {
    return error as PluginApiError;
  }
  throw new Error('request did not fail');
}

describe('pluginApiGet', () => {
  beforeEach(() => vi.resetAllMocks());

  it('requests the endpoint with its query and returns the result', async () => {
    ajax.get.mockReturnValue(of(envelope({ id: 'p1' })));

    const result = await firstValueFrom(
      pluginApiGet('site', 'workflow-package/get', { workflowPackageId: 'a b', server: undefined })
    );

    expect(result).toEqual({ id: 'p1' });
    expect(ajax.get).toHaveBeenCalledWith(
      `${PLUGIN_SERVICE_BASE}/workflow-package/get.json?siteId=site&workflowPackageId=a+b`
    );
  });

  it('turns the error body of the plugin into a PluginApiError', async () => {
    ajax.get.mockReturnValue(
      throwError(() => ({
        status: 404,
        response: {
          response: { code: 0, message: 'OK' },
          result: {
            error: {
              status: 404,
              code: 'PACKAGE_NOT_FOUND',
              params: { workflowPackageId: 'p1' },
              detail: 'WorkflowPackage not found: p1',
              requestId: 'req-1'
            }
          }
        }
      }))
    );

    expect(await failure(firstValueFrom(pluginApiGet('site', 'workflow-package/get')))).toEqual({
      status: 404,
      code: 'PACKAGE_NOT_FOUND',
      params: { workflowPackageId: 'p1' },
      requestId: 'req-1'
    });
  });

  it.each([
    ['Studio’s own 500', { status: 500, response: { response: { code: 1000, message: 'Internal system failure' } } }],
    ['a network failure', { status: 0, response: null }],
    ['an unknown error', new Error('boom')]
  ])('turns %s into INTERNAL_ERROR', async (_label, error) => {
    ajax.get.mockReturnValue(throwError(() => error));

    const result = await failure(firstValueFrom(pluginApiGet('site', 'workflow-package/get')));

    expect(result.code).toBe('INTERNAL_ERROR');
    expect(result.params).toEqual({});
    expect(result.requestId).toBeNull();
  });
});

describe('pluginApiPost', () => {
  beforeEach(() => vi.resetAllMocks());

  it('posts the body as JSON with siteId in the query and returns the result', async () => {
    ajax.postJSON.mockReturnValue(of(envelope({ removed: true })));

    const result = await firstValueFrom(pluginApiPost('site', 'workflow-package/remove', { workflowPackageId: 'p1' }));

    expect(result).toEqual({ removed: true });
    expect(ajax.postJSON).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/workflow-package/remove.json?siteId=site`, {
      workflowPackageId: 'p1'
    });
  });

  it('turns a failure into a PluginApiError', async () => {
    ajax.postJSON.mockReturnValue(
      throwError(() => ({
        status: 400,
        response: { result: { error: { code: 'MISSING_PARAMETER', params: { name: 'workflowPackageId' } } } }
      }))
    );

    const result = await failure(firstValueFrom(pluginApiPost('site', 'workflow-package/remove', {})));

    expect(result).toEqual({
      status: 400,
      code: 'MISSING_PARAMETER',
      params: { name: 'workflowPackageId' },
      requestId: null
    });
  });
});

describe('isPluginApiError', () => {
  it('is true for the failure of a plugin endpoint', () => {
    expect(isPluginApiError({ status: 409, code: 'ADD_PACKAGE_NOT_ALLOWED', params: {} })).toBe(true);
  });

  it.each([[new Error('client')], [{ code: 'X' }], [{ status: 500 }], [null], [undefined], ['text']])(
    'is false for %j',
    (error) => {
      expect(isPluginApiError(error)).toBe(false);
    }
  );
});
