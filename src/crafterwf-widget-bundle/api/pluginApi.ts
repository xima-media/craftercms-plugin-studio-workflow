/**
 * Client for the plugin's REST endpoints that follow the endpoint contract: it hands out `result` on success and turns
 * every failure into a {@link PluginApiError}, so callers never read Studio's response envelope themselves. Endpoints
 * that do not follow the contract yet are still called through `pluginHttp.ts`. The file also holds the base URL of
 * the plugin's scripts, which every API module builds its URLs from.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { get, postJSON } from '@craftercms/studio-ui/utils/ajax';

/** Base URL of the plugin's REST scripts, shared by every API module. */
export const PLUGIN_SERVICE_BASE = '/studio/api/2/plugin/script/plugins/de/xima/craftercms/plugin/crafterwf';

/** Code the client uses when a failure carries no error body of the plugin, e.g. Studio's own 500. */
export const INTERNAL_ERROR = 'INTERNAL_ERROR';

/** A failed call to a plugin endpoint, as described by the endpoint contract. */
export interface PluginApiError {
  /** HTTP status of the response, 0 when no response arrived. */
  status: number;
  /** Flat error code, e.g. `PACKAGE_NOT_FOUND`, {@link INTERNAL_ERROR} when the response had no error body. */
  code: string;
  /** Values the translated message needs, empty when there are none. */
  params: Record<string, unknown>;
  /** ID under which the server logged the failure, null when the response had no error body. */
  requestId: string | null;
}

type QueryValue = string | number | boolean | null | undefined;

/**
 * Tells whether a caught error is the failure of a plugin endpoint, as opposed to an error thrown on the client.
 *
 * @param error whatever a subscription or promise rejected with
 * @returns true for a {@link PluginApiError}
 */
export function isPluginApiError(error: unknown): error is PluginApiError {
  const candidate = error as Partial<PluginApiError> | null;
  return typeof candidate?.code === 'string' && typeof candidate?.status === 'number';
}

/**
 * Reads a plugin endpoint with GET.
 *
 * @param siteId the project the call runs in, sent as query parameter
 * @param path the script path below the plugin without `.json`, e.g. `workflow-package/get`
 * @param query further query parameters, `null` and `undefined` values are left out
 * @returns the endpoint's `result`, or an error that is always a {@link PluginApiError}
 */
export function pluginApiGet<T>(siteId: string, path: string, query: Record<string, QueryValue> = {}): Observable<T> {
  return get(buildUrl(siteId, path, query)).pipe(
    map((response) => response.response?.result as T),
    catchError((error) => throwError(() => toPluginApiError(error)))
  );
}

/**
 * Calls a plugin endpoint that changes something, with POST and a JSON body.
 *
 * @param siteId the project the call runs in, sent as query parameter and not added to the body
 * @param path the script path below the plugin without `.json`
 * @param body the request body, sent as JSON
 * @returns the endpoint's `result`, or an error that is always a {@link PluginApiError}
 */
export function pluginApiPost<T>(siteId: string, path: string, body: Record<string, unknown>): Observable<T> {
  return postJSON(buildUrl(siteId, path, {}), body).pipe(
    map((response) => response.response?.result as T),
    catchError((error) => throwError(() => toPluginApiError(error)))
  );
}

/**
 * Builds the URL of a plugin endpoint, always with `siteId`, because Studio rejects a plugin call without it.
 *
 * @param siteId the project the call runs in
 * @param path the script path below the plugin without `.json`
 * @param query further query parameters, `null` and `undefined` values are left out
 * @returns the URL below {@link PLUGIN_SERVICE_BASE}
 */
function buildUrl(siteId: string, path: string, query: Record<string, QueryValue>): string {
  const search = new URLSearchParams({ siteId });
  Object.entries(query).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      search.append(key, String(value));
    }
  });
  return `${PLUGIN_SERVICE_BASE}/${path}.json?${search.toString()}`;
}

/**
 * Turns whatever a failed request delivered into a {@link PluginApiError}.
 *
 * @param error the error of the request, usually an `AjaxError` whose `response` is the parsed body
 * @returns the error body of the plugin, or {@link INTERNAL_ERROR} when there is none
 */
function toPluginApiError(error: unknown): PluginApiError {
  const ajaxError = error as { status?: number; response?: { result?: { error?: Partial<PluginApiError> } } };
  const status = typeof ajaxError?.status === 'number' ? ajaxError.status : 0;
  const body = ajaxError?.response?.result?.error;
  // Studio's envelope reports code 0 even for failures, so only the plugin's own error body counts.
  if (!body || typeof body.code !== 'string') {
    return { status, code: INTERNAL_ERROR, params: {}, requestId: null };
  }
  return {
    status,
    code: body.code,
    params: body.params && typeof body.params === 'object' ? body.params : {},
    requestId: typeof body.requestId === 'string' ? body.requestId : null
  };
}
