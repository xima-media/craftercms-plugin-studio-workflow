/**
 * Builds the widget descriptors and plugin file bindings Studio needs to render a widget of this plugin outside the
 * descriptor, such as in a dialog or an ICE panel, and resolves the active site for them.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { createFileBuilder } from '@craftercms/studio-ui/services/plugin';
import type { PluginFileBuilder } from '@craftercms/studio-ui/models/PluginFileBuilder';

export const CRAFTERWF_PLUGIN_ID = 'de.xima.craftercms.plugin.crafterwf';
export const CRAFTERWF_APP_NAME = 'crafterwf';
export const CRAFTERWF_APP_FILE = 'index.js';

export function resolveActiveSiteId(explicit?: string): string {
  if (explicit?.trim()) {
    return explicit.trim();
  }
  if (typeof window === 'undefined') {
    return '';
  }
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('site') || params.get('crafterSite');
  if (fromQuery) {
    return fromQuery;
  }
  const hashMatch = window.location.hash.match(/[?&]site=([^&]+)/);
  if (hashMatch?.[1]) {
    return decodeURIComponent(hashMatch[1]);
  }
  return readActiveSiteFromStudioStore();
}

export function createCrafterwfPluginBinding(siteId: string): PluginFileBuilder | undefined {
  if (!siteId) {
    return undefined;
  }
  return createFileBuilder(siteId, 'apps', CRAFTERWF_APP_NAME, CRAFTERWF_APP_FILE, CRAFTERWF_PLUGIN_ID);
}

export function createCrafterwfWidgetDescriptor(widgetId: string, siteId?: string) {
  const craftercms = (window as { craftercms?: { utils?: { state?: { createWidgetDescriptor?: Function } } } })
    .craftercms;
  const createWidgetDescriptor = craftercms?.utils?.state?.createWidgetDescriptor;
  if (!createWidgetDescriptor) {
    return { id: widgetId };
  }
  const resolvedSiteId = resolveActiveSiteId(siteId);
  const plugin = resolvedSiteId ? createCrafterwfPluginBinding(resolvedSiteId) : undefined;
  return createWidgetDescriptor(plugin ? { id: widgetId, plugin } : { id: widgetId });
}

/** Studio keeps the active site on `sites.active`; `craftercms.store` does not exist, only `getStore()`. */
function readActiveSiteFromStudioStore(): string {
  const craftercms = (
    window as { craftercms?: { getStore?: () => { getState?: () => { sites?: { active?: string } } } } }
  ).craftercms;
  const state = craftercms?.getStore?.()?.getState?.();
  return state?.sites?.active?.trim() ?? '';
}
