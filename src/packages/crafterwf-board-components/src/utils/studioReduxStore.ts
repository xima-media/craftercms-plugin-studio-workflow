/**
 * Reads the Redux store of the Studio shell from the global `craftercms` object, so code outside a React provider can
 * reach it, and the active site from that store.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { resolveActiveSiteId } from './pluginWidgets';

export type StudioStore = {
  getState(): Record<string, unknown>;
  dispatch(action: unknown): unknown;
  subscribe(listener: () => void): () => void;
};

function readCraftercms(): { getStore?: () => StudioStore } | undefined {
  return (window as unknown as { craftercms?: { getStore?: () => StudioStore } }).craftercms;
}

/** Studio shell Redux store (works outside React Provider context). */
export function getStudioStore(): StudioStore | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const craftercms = readCraftercms();
  if (typeof craftercms?.getStore === 'function') {
    return craftercms.getStore() ?? null;
  }
  return null;
}

export function getActiveSiteFromStore(explicit?: string): string {
  const fromExplicit = resolveActiveSiteId(explicit);
  if (fromExplicit) {
    return fromExplicit;
  }
  const state = getStudioStore()?.getState?.() as { sites?: { active?: string } } | undefined;
  return state?.sites?.active?.trim() ?? '';
}
