# Audit Log

Append-only audit trail for workflow coordination events. Stored in `crafter-workflow`.`wf_audit_log`.

## Purpose

Record **who** did **what**, to **which target**, **when**, with an optional human-readable **note**. The audit log supports compliance visibility and troubleshooting. It does **not** replace Crafter CMS content versioning or Studio's native workflow state history.

## Model: `wf_audit_log`

| Column | Type | Description |
|--------|------|-------------|
| `id` | CHAR(36) | Primary key |
| `site_id` | VARCHAR(255) | Crafter site |
| `user_id` | BIGINT | Studio user ID (nullable) |
| `username` | VARCHAR(255) | Studio username at action time |
| `operation` | VARCHAR(64) | Operation code (see below) |
| `target_type` | VARCHAR(64) | `package`, `workflow` or `content` |
| `target_id` | VARCHAR(1024) | Target entity ID |
| `note` | TEXT | Human-readable description |
| `created_on` | DATETIME | Action timestamp |

### Operations (current)

| Operation | Target type | When recorded |
|-----------|-------------|---------------|
| `package_created` | `package` | WorkflowPackage created |
| `package_step_changed` | `package` | Package moved to a **different** WorkflowStep (reorder within same step is not logged); written before the target step's action runs, also when it fails or removes the package |
| `package_modified` | `package` | Title, description, due date or attachment changes |
| `package_removed` | `package` | Package deleted, by hand or by a remove step; the note names the title and, for a remove step, the step |
| `package_step_action` | `package` | Automated step action ran (success or failure); a failure note says when the package was moved back, which gets no entry of its own; a successful remove step writes `package_removed` instead |
| `recycle_bin_item_binned` | `content` | Content moved to the recycle bin |
| `recycle_bin_item_restored` | `content` | Content restored from the recycle bin |
| `recycle_bin_item_purged` | `content` | Content deleted from the recycle bin for good |

### Target types

| Value | Meaning |
|-------|---------|
| `package` | `wf_workflow_package.id` |
| `workflow` | Reserved for future workflow-admin events |
| `content` | Content path, for recycle bin events |

## API

### `audit/list.json`

Paginated, filterable search for site administrators and Project Tools. GET.

| Param | Description |
|-------|-------------|
| `siteId` | Required |
| `username` | Exact username filter |
| `operation` | Exact operation filter, one of the [operations](#operations-current) above |
| `targetType` | Exact target type filter, one of the [target types](#target-types) above |
| `targetId` | Exact target ID |
| `q` | LIKE search on note, username, target_id, operation |
| `from`, `to` | Inclusive date range on `created_on`, formats see [API_CONTRACT.md](./API_CONTRACT.md#auditlistjson) |
| `page` | Page number, at least 1 (default 1) |
| `pageSize` | Page size, 1 to 200 (default 50) |
| `sortBy` | `createdOn` (default), `username` (by display name, see [API_CONTRACT.md](./API_CONTRACT.md#persons)), `operation`, `note` |
| `sortOrder` | `asc` \| `desc` (default `desc`) |

Values are compared exactly, e.g. `PACKAGE_CREATED` is no valid `operation`. An invalid value is answered with 400 `INVALID_PARAMETER` and its name in `params.name`.

**Response:**

```json
{
  "entries": [
    {
      "id": "uuid",
      "siteId": "workflow",
      "userId": 42,
      "user": { "username": "editor", "firstName": "Erika", "lastName": "Editor" },
      "operation": "package_step_changed",
      "targetType": "package",
      "targetId": "package-uuid",
      "note": "Moved package \"Q2 Launch\" from \"Writing\" to \"Legal Review\"",
      "createdOn": "2026-06-02T14:30:00"
    }
  ],
  "total": 120,
  "page": 1,
  "pageSize": 50,
  "totalPages": 3,
  "hasNextPage": true,
  "hasPreviousPage": false
}
```

`user` is the acting user as a [person](./API_CONTRACT.md#persons), with first and last name from Studio at the time of the request. The filter `username` takes the stored username, the sort value `username` sorts by [display name](./API_CONTRACT.md#persons) across all pages.

## UI

**Project Tools → Crafter Workflow → Audit Log** tab provides a filterable table with pagination.

Requires schema version **12** (install/upgrade on the General tab).

## Service layer

- **`AuditLogDao`** — insert, search
- **`AuditLogService`** — `record()`, `search()`
- Wired into **`WorkflowPackageService`**, **`WorkflowStepActionService`** and **`RecycleBinService`** (not REST callers directly)

## Not yet audited

Future candidates:

- WorkflowStep create/rename/delete/reorder (definition JSON changes)
- Workflow admin create/delete
- Comment create/resolve

## Related documents

- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
- [API_CONTRACT.md](./API_CONTRACT.md)
- [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md)
