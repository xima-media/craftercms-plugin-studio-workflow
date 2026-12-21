/**
 * Client calls and types for searching the plugin's audit log across the project or for one package, filtered, sorted and
 * paged on the server.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import type { Observable } from 'rxjs';
import { pluginApiGet } from './pluginApi';
import type { Person } from '../components/users/studioUserDisplay';

/**
 * Known kinds of object an audit entry refers to; the server may send others, which {@link AuditLogEntry} keeps as plain
 * strings.
 */
export type AuditTargetType = 'workflow' | 'package';

/**
 * Known operations an audit entry records for packages, the server may send others, which {@link AuditLogEntry} keeps as
 * plain strings.
 */
export type AuditOperation = 'package_created' | 'package_step_changed' | 'package_step_action' | 'package_modified';

export interface AuditLogEntry {
  id: string;
  siteId: string;
  userId?: number;
  /** The acting user, null when none is stored. */
  user: Person | null;
  // `string & {}` keeps unknown values from the server while editors still suggest the known ones.
  operation: AuditOperation | (string & {});
  targetType: AuditTargetType | (string & {});
  targetId: string;
  note?: string;
  createdOn: string;
}

export interface AuditLogSearchResult {
  entries: AuditLogEntry[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AuditLogSearchParams {
  /** Exact user name of the acting user. */
  username?: string;
  /** Exact operation as stored, the server rejects one it does not know. */
  operation?: string;
  /** Exact target type as stored, the server rejects one it does not know. */
  targetType?: string;
  /** Exact ID or path of the target. */
  targetId?: string;
  /** Text searched in note, user name, target ID and operation. */
  q?: string;
  /** Inclusive lower bound, `yyyy-MM-dd` or an ISO timestamp, without zone read as UTC. */
  from?: string;
  /** Inclusive upper bound in the format of {@link AuditLogSearchParams.from}. */
  to?: string;
  /** 1-based page, at least 1, the server defaults to 1. */
  page?: number;
  /** Entries per page, 1 to 200, the server defaults to 50. */
  pageSize?: number;
  /** Field to sort by, the server defaults to `createdOn`. */
  sortBy?: 'createdOn' | 'username' | 'operation' | 'note';
  /** Sort direction, the server defaults to `desc`. */
  sortOrder?: 'asc' | 'desc';
}

/**
 * Searches the audit log of the site, filtered, sorted and paged on the server, failing with a `PluginApiError` with
 * `INVALID_PARAMETER` for a value the server rejects or with `SCHEMA_NOT_READY`.
 *
 * @param siteId the active site.
 * @param params the filters and paging, see {@link AuditLogSearchParams}, empty texts are left out.
 * @returns one page of entries.
 */
export function searchAuditLog(siteId: string, params: AuditLogSearchParams = {}): Observable<AuditLogSearchResult> {
  const query = Object.fromEntries(
    Object.entries(params).map(([key, value]) => [key, value === '' ? undefined : value])
  );
  return pluginApiGet<AuditLogSearchResult>(siteId, 'audit/list', query);
}

/**
 * Lists the audit entries of one package.
 *
 * @param siteId the active site.
 * @param packageId the package whose entries are listed.
 * @param page the 1-based page.
 * @param pageSize the entries per page, 1 to 200.
 * @param sortBy the field to sort by.
 * @param sortOrder the sort direction.
 * @returns one page of entries, or a `PluginApiError` as {@link searchAuditLog} fails.
 */
export function listPackageAuditLog(
  siteId: string,
  packageId: string,
  page = 1,
  pageSize = 10,
  sortBy: AuditLogSearchParams['sortBy'] = 'createdOn',
  sortOrder: AuditLogSearchParams['sortOrder'] = 'desc'
): Observable<AuditLogSearchResult> {
  return searchAuditLog(siteId, {
    targetType: 'package',
    targetId: packageId,
    page,
    pageSize,
    sortBy,
    sortOrder
  });
}
