/**
 * Calls behind the "My unpublished content" dashlet, the listing and the package creation.
 *
 * Neither call names a workflow: the backend reads the `packageBuilder` block of every workflow itself and
 * decides from it what is listed and where a package is written.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { post } from '@craftercms/studio-ui/utils/ajax';
import { PLUGIN_SERVICE_BASE } from './workflowApi';
import { pluginGet } from './pluginHttp';

/** One row of the dashlet: an unpublished item the requesting user modified last. */
export interface UnpublishedWorkItem {
  path: string;
  label?: string;
  contentTypeId?: string;
  systemType?: string;
  mimeType?: string;
  /** Studio item state bitmask. */
  state?: number;
  previewUrl?: string;
  lastModifiedOn?: string;
}

export interface UnpublishedWorkPage {
  /** False when no workflow configures a package builder, which the dashlet names instead of showing nothing. */
  configured: boolean;
  entries: UnpublishedWorkItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface CreatedPackage {
  workflowId: string;
  workflowPackageId: string;
  workflowStepId: string;
  title: string;
  attachedCount: number;
}

export interface CreatePackagesResult {
  packages: CreatedPackage[];
  /** Paths that matched no workflow and were left out. */
  skippedPaths: string[];
}

/**
 * Loads one page of the caller's own unpublished content.
 *
 * @param siteId the Studio site id.
 * @param page one-based page number.
 * @param pageSize page size, capped at 200 by the backend.
 * @param itemTypes Studio system types to narrow the listing to, empty or omitted for the whole listing.
 */
export function fetchUnpublishedWork(siteId: string, page: number, pageSize: number, itemTypes: string[] = []) {
  const itemTypeParam = itemTypes.length ? `&itemType=${encodeURIComponent(itemTypes.join(','))}` : '';
  return pluginGet(
    `${PLUGIN_SERVICE_BASE}/package-builder/content.json?siteId=${encodeURIComponent(siteId)}` +
      `&page=${page}&pageSize=${pageSize}${itemTypeParam}`
  );
}

/**
 * Packages the selected paths, one package per workflow whose rules they match.
 *
 * @param siteId the Studio site id.
 * @param title the free part of the title, the configured prefix being prepended per workflow.
 * @param description carried over to every created package unchanged.
 * @param contentPaths the selected paths.
 * @param localDate the editor's local date as an ISO string, used for the date placeholder of the prefix.
 */
export function createPackagesFromSelection(
  siteId: string,
  title: string,
  description: string,
  contentPaths: string[],
  localDate: string
) {
  return post(`${PLUGIN_SERVICE_BASE}/package-builder/create.json?siteId=${encodeURIComponent(siteId)}`, {
    siteId,
    title,
    description,
    contentPaths,
    localDate
  });
}
