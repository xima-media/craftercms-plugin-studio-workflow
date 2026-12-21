/**
 * Client calls and types for the plugin's recycle bin: listing binned content, moving content into it, restoring and
 * purging items, plus the browser event that tells open views to reload it.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { Observable } from 'rxjs';

import { pluginApiGet, pluginApiPost } from './pluginApi';
import type { Person } from '../components/users/studioUserDisplay';

export const RECYCLE_BIN_UPDATED_EVENT = 'crafterwf-recycle-bin-updated';

export type RecycleBinSortField =
  | 'binnedOn'
  | 'internalName'
  | 'originalPath'
  | 'originalModifiedOn'
  | 'originalCreatedOn'
  | 'originalLastModifier'
  | 'binnedByUsername';

export type RecycleBinSortOrder = 'asc' | 'desc';

export interface RecycleBinItem {
  id: string;
  siteId: string;
  binPath: string;
  internalName?: string | null;
  originalPath: string;
  originalLastModifier?: Person | null;
  originalModifiedOn?: string | null;
  originalCreatedOn?: string | null;
  originalCreatedBy?: Person | null;
  originalSandboxState?: string | null;
  state: 'binned' | 'restored' | 'purged';
  binnedOn?: string | null;
  binnedByUserId?: number;
  binnedBy?: Person | null;
  restoredOn?: string | null;
  restoredByUserId?: number | null;
  restoredBy?: Person | null;
  purgedOn?: string | null;
  purgedByUserId?: number | null;
  purgedBy?: Person | null;
}

export interface RecycleBinListResult {
  items: RecycleBinItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface RecycleBinListOptions {
  state?: RecycleBinItem['state'];
  page?: number;
  pageSize?: number;
  sortBy?: RecycleBinSortField;
  sortOrder?: RecycleBinSortOrder;
  /** Keyword filter across name, paths, users, state, and dates */
  q?: string;
}

/** A path `recycle-bin/bin` could not move, with the error code and params of its failure. */
export interface RecycleBinBinError {
  path: string;
  code: string;
  params: Record<string, unknown>;
}

export interface RecycleBinBinResult {
  items: RecycleBinItem[];
  /** Paths that failed while others were binned, empty when every path was binned. */
  errors: RecycleBinBinError[];
}

export interface RecycleBinRestoreCheck {
  collision: boolean;
  originalPath: string;
  /** The original path when it is taken, otherwise null. */
  existingPath: string | null;
}

/**
 * Tells whether the current user may use the recycle bin, answered as result rather than as error.
 *
 * @param siteId the active site
 * @returns `allowed`, or a `PluginApiError` with `SCHEMA_NOT_READY`
 */
export function canAccessRecycleBin(siteId: string): Observable<{ allowed: boolean }> {
  return pluginApiGet<{ allowed: boolean }>(siteId, 'recycle-bin/can-access');
}

/**
 * Lists one page of recycle bin entries, by default the binned ones, newest first and ten per page.
 *
 * @param siteId the active site
 * @param options state, paging, sorting and search term, a blank term is left out
 * @returns the page, or a `PluginApiError` with `RECYCLE_BIN_ACCESS_DENIED` or `INVALID_PARAMETER`
 */
export function listRecycleBinItems(
  siteId: string,
  options: RecycleBinListOptions = {}
): Observable<RecycleBinListResult> {
  const { state = 'binned', page = 1, pageSize = 10, sortBy = 'binnedOn', sortOrder = 'desc', q = '' } = options;
  return pluginApiGet<RecycleBinListResult>(siteId, 'recycle-bin/list', {
    state,
    page,
    pageSize,
    sortBy,
    sortOrder,
    q: q.trim() || undefined
  });
}

/**
 * Moves content into the recycle bin path by path, a failing path not stopping the others, and fails with
 * `RECYCLE_BIN_ACCESS_DENIED` or, when every path failed, with the failure of the first path.
 *
 * @param siteId the active site
 * @param paths the content paths, must not be empty
 * @returns the binned entries and the failed paths, or a `PluginApiError`
 */
export function binContentPaths(siteId: string, paths: string[]): Observable<RecycleBinBinResult> {
  return pluginApiPost<RecycleBinBinResult>(siteId, 'recycle-bin/bin', { paths });
}

/**
 * Checks whether restoring an entry would hit content that now exists at its original path, failing with
 * `RECYCLE_BIN_ITEM_NOT_FOUND` or `RECYCLE_BIN_ITEM_NOT_BINNED` for an entry that cannot be restored.
 *
 * @param siteId the active site
 * @param id the recycle bin entry
 * @returns the check, or a `PluginApiError`
 */
export function checkRecycleBinRestore(siteId: string, id: string): Observable<RecycleBinRestoreCheck> {
  return pluginApiGet<RecycleBinRestoreCheck>(siteId, 'recycle-bin/check-restore', { id });
}

/**
 * Moves a binned entry back to its original path, failing with `RESTORE_PATH_TAKEN`, `BINNED_CONTENT_MISSING`,
 * `RECYCLE_BIN_ITEM_NOT_FOUND` or `RECYCLE_BIN_ITEM_NOT_BINNED`.
 *
 * @param siteId the active site
 * @param id the recycle bin entry
 * @param confirmCollision true to restore even though content now exists at the original path
 * @returns the restored entry, or a `PluginApiError`
 */
export function restoreRecycleBinItem(
  siteId: string,
  id: string,
  confirmCollision = false
): Observable<{ item: RecycleBinItem }> {
  return pluginApiPost<{ item: RecycleBinItem }>(siteId, 'recycle-bin/restore', { id, confirmCollision });
}

/**
 * Deletes a binned entry's content for good, failing with `RECYCLE_BIN_CONTENT_DENIED`, `RECYCLE_BIN_ITEM_NOT_FOUND`
 * or `RECYCLE_BIN_ITEM_NOT_BINNED`.
 *
 * @param siteId the active site
 * @param id the recycle bin entry
 * @returns the purged entry, or a `PluginApiError`
 */
export function purgeRecycleBinItem(siteId: string, id: string): Observable<{ item: RecycleBinItem }> {
  return pluginApiPost<{ item: RecycleBinItem }>(siteId, 'recycle-bin/purge', { id });
}

/** Announces that the recycle bin changed, so open recycle bin views reload. */
export function notifyRecycleBinUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(RECYCLE_BIN_UPDATED_EVENT));
  }
}
