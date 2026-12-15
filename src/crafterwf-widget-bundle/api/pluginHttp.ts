/**
 * Calls for the plugin's REST endpoints that do not follow the endpoint contract yet. They return Studio's raw response
 * envelope and send every call as GET, because those endpoints are still `*.get.groovy` scripts. Endpoints that follow
 * the contract are called through `pluginApi.ts`.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { get } from '@craftercms/studio-ui/utils/ajax';

/**
 * Reads an endpoint that does not follow the endpoint contract yet.
 *
 * @param url the full URL with `siteId` and every parameter in the query
 * @returns Studio's response envelope
 * @deprecated use `pluginApiGet` from `pluginApi.ts`, which every endpoint gets once it follows the contract
 */
export function pluginGet(url: string) {
  return get(url);
}

/**
 * Changes something through an endpoint that does not follow the endpoint contract yet, sent as GET because that
 * endpoint is a `*.get.groovy` script.
 *
 * @param url the full URL with `siteId` and every parameter in the query
 * @returns Studio's response envelope
 * @deprecated use `pluginApiPost` from `pluginApi.ts`, which every endpoint gets once it follows the contract
 */
export function pluginPost(url: string) {
  return get(url);
}
