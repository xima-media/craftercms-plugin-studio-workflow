# Recycle Bin

Soft-delete for sandbox content: items are **moved** under `/recyclebin/{uuid}/…` in the site repository and tracked in MariaDB. Users with **recycle bin access** (see [Authorization](#authorization)) can use the toolbar and REST API.

## Repository layout

| Path | Purpose |
|------|---------|
| `/recyclebin/` | Root folder (created on first bin operation) |
| `/recyclebin/{uuid}/…` | One bin operation per UUID; original path suffix is preserved |

Example: moving `/site/website/about/index.xml` creates:

```
/recyclebin/a1b2c3d4-…/site/website/about/index.xml
```

Any sandbox item may be binned: pages, components, templates, scripts, static assets, folders, etc.

## Database: `wf_recycle_bin_item` (schema **V013** + **V014**)

| Column | Type | Description |
|--------|------|-------------|
| `id` | CHAR(36) | Primary key; matches the UUID folder name |
| `site_id` | VARCHAR(255) | Crafter site |
| `bin_path` | VARCHAR(1024) | Full sandbox path after move |
| `internal_name` | VARCHAR(512) | Display name at bin time |
| `original_path` | VARCHAR(1024) | Path before binning |
| `original_last_modifier` | VARCHAR(255) | Last editor username snapshot |
| `original_modified_on` | DATETIME | Last modified timestamp snapshot |
| `original_created_on` | DATETIME | Created timestamp snapshot |
| `original_created_by` | VARCHAR(255) | Creator username snapshot (**V014**) |
| `original_sandbox_state` | VARCHAR(64) | Sandbox state at bin time, e.g. `live`, `new` (**V014**) |
| `state` | VARCHAR(32) | `binned` \| `restored` \| `purged` |
| `binned_on` | DATETIME | When item was binned |
| `binned_by_user_id` | BIGINT | Studio user id |
| `binned_by_username` | VARCHAR(255) | Username snapshot |
| `restored_on` | DATETIME | When restored (nullable) |
| `restored_by_user_id` | BIGINT | Restoring user id (nullable) |
| `restored_by_username` | VARCHAR(255) | Restoring username (nullable) |
| `purged_on` | DATETIME | When permanently deleted (**V014**) |
| `purged_by_user_id` | BIGINT | Purging user id (**V014**) |
| `purged_by_username` | VARCHAR(255) | Purging username (**V014**) |

## Authorization

Uses **Crafter Studio content permissions** (no plugin permission tables), as Studio resolves them for a path from the site's and the global permission mappings (regex rules like `.*` apply). The plugin has no admin exception.

- **Recycle bin access:** on `/recyclebin`, any permission named `write` or ending in `_write` or `_delete` (e.g. `content_write`, `content_delete`).
- **Delete on a path:** any permission named `delete` or ending in `_write` or `_delete` (e.g. `content_delete`, `content_write`).

| Action | Required permission |
|--------|---------------------|
| See toolbar / call recycle-bin API | Recycle bin access |
| Bin an item | Recycle bin access **and** Delete on the **source** path |
| Restore | Recycle bin access |
| Permanently delete (purge) | Recycle bin access **and** Delete on the **binned** path |

Configure in site **Permission Mappings** a rule with the regex `/recyclebin(/.*)?` that gives editorial roles `content_write` (or `content_write` and `content_delete`). Studio matches the regex against the whole path: it covers `/recyclebin` itself for access and the binned paths `/recyclebin/{uuid}/…` for purging, which takes Delete on the binned path. A plain `write` grants access but not Delete. Users without access do not see the toolbar button.

## Studio UI

![Recycle bin dialog — sortable table with preview, restore, and permanent delete](./images/recycle-bin-dialog.png)

Preview toolbar widget **`de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton`** (Recycle bin icon) with menu:

| Menu item | Behavior |
|-----------|----------|
| **Put current page in recycle bin** | Bins the content path open in preview; confirmation dialog |
| **Select items to put in recycle bin** | Multi-select dialog (search + recent activity); confirmation before binning |
| **Open recycle bin** | Modal dialog with sortable, paginated table of binned items |

Recycle bin dialog columns and actions:

| Column / control | Description |
|------------------|-------------|
| **Name** | Internal name + original path |
| **Created** | Avatar and name of `original_created_by` + `original_created_on` |
| **Last modified** | Avatar and name of `original_last_modifier` + `original_modified_on` |
| **Binned** | Avatar and name of `binned_by_username` + `binned_on` |
| **Last state** | Sandbox state chip at bin time (`original_sandbox_state`) |
| **Filter** | Keyword search across name, paths, users, sandbox state, and date strings |
| **Sort / order** | Sort by name, created, last modified, or binned; asc/desc |
| **Pagination** | 5 / 10 / 25 / 50 rows per page |
| **Preview** | Opens binned content in Studio preview |
| **Restore** | Move back to `original_path` |
| **Delete permanently** | Removes sandbox content under `bin_path`; row `state=purged` |

Restore checks for **path collisions**. If `original_path` already exists, the user must confirm overwrite in a dialog before restore proceeds.

Permanent delete requires confirmation. Older binned rows (before V014) may show empty created-by or sandbox state.

## REST API

Base: `/studio/api/2/plugin/script/plugins/de/xima/craftercms/plugin/crafterwf/recycle-bin/`

Parameters, bodies and error codes per endpoint are in [API_CONTRACT.md](./API_CONTRACT.md#recycle-bin).

| Endpoint | Method | Description |
|----------|--------|-------------|
| `can-access.json?siteId=` | GET | `{ allowed }`, for hiding the toolbar |
| `list.json?siteId=&state=binned&page=1&pageSize=10&sortBy=binnedOn&sortOrder=desc&q=` | GET | Paginated list: `{ items, total, page, pageSize, totalPages }`; `pageSize` at most 100, `q` filters name, paths, users, state, dates |
| `check-restore.json?siteId=&id=` | GET | `{ collision, originalPath, existingPath }` |
| `bin.json?siteId=` | POST `{ paths: [...] }` | Move one or more paths to the recycle bin: `{ items, errors }`, each error `{ path, code, params }` |
| `restore.json?siteId=` | POST `{ id, confirmCollision }` | Restore item to `original_path` |
| `purge.json?siteId=` | POST `{ id }` | Permanently delete binned sandbox content; row `state=purged` |

**`sortBy` values:** `binnedOn`, `internalName`, `originalPath`, `originalModifiedOn`, `originalCreatedOn`, `originalLastModifier`, `binnedByUsername`

The users of an item come as [persons](./API_CONTRACT.md#persons) under `originalCreatedBy`, `originalLastModifier`, `binnedBy`, `restoredBy` and `purgedBy`. Sorting by `originalLastModifier` and `binnedByUsername` follows the [display name](./API_CONTRACT.md#persons) across all pages, the keyword filter `q` matches the stored usernames.

All endpoints except `can-access` require recycle bin access and answer 403 `RECYCLE_BIN_ACCESS_DENIED` without it. When some paths of a `bin` call fail, the others are still binned and the failed ones are listed with their error code; when all fail, the call fails with the error of the first path.

## Side effects

When content is binned:

- Sandbox item is moved via Studio **`cstudioContentService.moveContent`** (real repository move, not a DB-only flag)
- Only `/recyclebin` and `/recyclebin/{uuid}` folders are pre-created — the mirrored path is created by `moveContent` so page folders are not duplicated
- Active **workflow package** content refs for that path are removed
- Audit entry `recycle_bin_item_binned` is recorded
- Studio sidebar refreshes via `MOVE_CONTENT_EVENT` after a successful bin/restore

When restored:

- Item is moved back to `original_path`
- Row `state` becomes `restored`
- Audit entry `recycle_bin_item_restored`
- Studio sidebar refreshes via `MOVE_CONTENT_EVENT`

When purged:

- Sandbox content under `bin_path` is deleted via Studio `contentService.deleteContent`
- Row `state` becomes `purged` with `purged_on` / `purged_by_*`
- Audit entry `recycle_bin_item_purged`
- Studio sidebar refreshes via `DELETE_CONTENT_EVENT`

## Test plan

### API

| # | Test | Expected |
|---|------|----------|
| T1 | `can-access` as user **without** recycle bin access | `{ allowed: false }` |
| T2 | `can-access` as user **with** recycle bin access | `{ allowed: true }` |
| T3 | `list` on empty site | `{ items: [] }` |
| T4 | `bin` test page path | `{ items: [{ id, binPath, originalPath, state: 'binned' }] }`; sandbox file under `/recyclebin/{uuid}/…` |
| T5 | `bin` same path again (already binned) | 409 `RECYCLE_BIN_ALREADY_BINNED` |
| T6 | `bin` without source permission | 403 `RECYCLE_BIN_CONTENT_DENIED` |
| T7 | `list` after bin | Item appears with metadata |
| T8 | `check-restore` when original missing | `{ collision: false }` |
| T9 | `restore` to empty original path | Item at original path; row `state=restored` |
| T10 | `check-restore` when original exists | `{ collision: true }` |
| T11 | `restore` without `confirmCollision` when collision | 409 `RESTORE_PATH_TAKEN` |
| T12 | `restore` with `confirmCollision: true` | Overwrites/moves; success |
| T13 | Package had content ref → after bin, ref removed | `workflow-package/get` or board |
| T14 | `list` with `page`, `pageSize`, `sortBy`, `sortOrder` | Correct slice and ordering |
| T15 | `purge` binned item | Sandbox file gone; row `state=purged` |
| T16 | `list` after purge | Item no longer in `state=binned` list |

### UI (manual)

| # | Scenario |
|---|----------|
| U1 | User without permission: no recycle bin toolbar button |
| U2 | Put current page → confirm → page gone from tree; appears in bin dialog |
| U3 | Select multiple items → bin → all moved |
| U4 | Open recycle bin → restore → content back in site tree |
| U5 | Restore collision → dialog → cancel vs confirm |
| U6 | Sort columns and change page size → table updates |
| U7 | Preview button → binned content opens in preview |
| U8 | Delete permanently → confirm → item removed from bin and sidebar |

### Schema

| # | Test |
|---|------|
| S1 | Fresh install / migrate → V013 + V014, `wf_recycle_bin_item` exists |
| S2 | Project Tools → General shows schema version 14 |

## Related documents

- [API_CONTRACT.md](./API_CONTRACT.md)
- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
- [AUTHORIZATION.md](./AUTHORIZATION.md)
- [EXTENSIONS.md](./EXTENSIONS.md)
