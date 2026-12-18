# Database Schema — `crafter-workflow`

All plugin data lives in a dedicated MariaDB schema alongside Studio's `crafter` schema. Studio schema is **never modified**.

Canonical entity names: [CANONICAL_MODEL.md](./CANONICAL_MODEL.md).

## Schema isolation

| Item | Value |
|------|--------|
| Schema name | `` `crafter-workflow` `` (hardcoded in `WorkflowDb`) |
| DB user | Same as Studio (`crafter` or equivalent) |
| Table references | Fully qualified: `` `crafter-workflow`.wf_workflow_package `` |
| Latest version | **21** (`SchemaMigrator.LATEST_SCHEMA_VERSION`) |

### Database privileges

The Studio JDBC user needs privileges on `` `crafter-workflow` ``. Studio's setup grants it access to its own schema only, so this is missing on every fresh installation. It is needed once per database, not per site. As an administrative MariaDB user, run the `GRANT` once for every account of the Studio user (usually `localhost` and `%`):

```sql
CREATE DATABASE IF NOT EXISTS `crafter-workflow`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
GRANT ALL PRIVILEGES ON `crafter-workflow`.* TO 'crafter'@'localhost';
GRANT ALL PRIVILEGES ON `crafter-workflow`.* TO 'crafter'@'%';
FLUSH PRIVILEGES;
```

If the Studio user is not named `crafter`, use the name from `studio.db.user`.

### Multi-tenancy

Every tenant-scoped table includes `site_id`. All queries **must** filter by `site_id` from the authenticated Studio request.

### Workflow definitions (not in this schema)

Workflow and step **definitions** are stored in the site repository as JSON under `/config/studio/workflow/definitions/`. The plugin reads and writes them via `WorkflowDefinitionService` and `contentService`. The tables `wf_workflow` and `wf_workflow_step` that held them in earlier versions were dropped in V019. Package rows reference definition IDs in `workflow_id` and `workflow_step_id`. See [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md).

## Entity-relationship diagram

```mermaid
erDiagram
    wf_schema_version {
        int version PK
        varchar description
        datetime applied_on
    }

    wf_workflow_package {
        char36 id PK
        char36 workflow_id "definition id"
        char36 workflow_step_id "definition step id"
        varchar site_id
        varchar title
        text description
        decimal position
        varchar cover_color
        datetime due_on
        bigint created_by
        varchar created_by_username
        datetime created_on
        bigint modified_by
        datetime modified_on
    }

    wf_workflow_package_content_ref {
        char36 id PK
        char36 workflow_package_id FK
        varchar site_id
        varchar content_path
        varchar display_name
        varchar content_type
        int sort_order
        bigint created_by
        datetime created_on
    }

    wf_comment {
        char36 id PK
        varchar site_id
        varchar target_type
        varchar target_id
        bigint author_id
        varchar author_username
        text body
        datetime created_on
        datetime resolved_on
        bigint resolved_by
        datetime archived_on
        bigint archived_by
        char36 workflow_id
        char36 workflow_step_id
    }

    wf_notification {
        char36 id PK
        varchar site_id
        bigint user_id
        varchar title
        text message
        varchar target_type
        varchar target_id
        boolean read_b
        boolean resolved_b
        boolean archived_b
        datetime created_on
        datetime modified_on
    }

    wf_user_notification_preference {
        varchar site_id PK
        bigint user_id PK
        varchar delivery_mode
        varchar summary_time
        boolean email_enabled
        datetime modified_on
    }

    wf_audit_log {
        char36 id PK
        varchar site_id
        bigint user_id
        varchar username
        varchar operation
        varchar target_type
        varchar target_id
        text note
        datetime created_on
    }

    wf_workflow_package ||--o{ wf_workflow_package_content_ref : content
    wf_workflow_package ||--o{ wf_comment : "logical target only"
    wf_notification }o--o| wf_workflow_package : "optional target"
```

> **Note:** `wf_comment` associates with packages through `target_type` + `target_id` only — **no foreign key**. Content-path comments (`target_type=content`) have no workflow relationship.

## Logical grouping

Collaboration tables are **peers** of the workflow core — not child tables of `wf_workflow_package`.

```mermaid
flowchart TB
    subgraph Core["Core workflow"]
        P[wf_workflow_package]
    end

    subgraph PackageContents["Package-owned"]
        CR[wf_workflow_package_content_ref]
        P --> CR
    end

    subgraph Collaboration["Collaboration — independent"]
        CM[wf_comment]
        N[wf_notification]
        NP[wf_user_notification_preference]
    end

    subgraph Compliance["Compliance"]
        AL[wf_audit_log]
    end

    subgraph Migrations["Migrations"]
        V[wf_schema_version]
    end

    P -.->|optional target| CM
    CM --> N
    P --> AL
```

## Table reference

### `wf_workflow_package`

A **WorkflowPackage** in one step at a time.

| Column | Notes |
|--------|-------|
| `workflow_step_id` | Current step (definition slug) |
| `position` | Gap-free multiples of 1000 per step; rewritten for the whole target step on every move |
| `due_on` | Optional due date (V010); index `idx_workflow_package_due (site_id, due_on)` |
| `created_by_username` | Creator name snapshot (V015); `NULL` for packages created before V015 |

### `wf_workflow_package_content_ref`

Crafter content paths linked to a package.

| Column | Notes |
|--------|-------|
| `content_type` | Resolved Crafter content type path (V012); used by step content rules |

### `wf_comment`

Generic **Comment** targets (`workflow_package`, `content`).

| Column | Notes |
|--------|-------|
| `target_type`, `target_id` | Polymorphic target |
| `workflow_step_id` | Step snapshot for package comments |
| `resolved_on`, `archived_on` | Resolution and archive |

> **Note:** `wf_workflow_package_comment` was migrated to `wf_comment` in V002 and dropped.

### `wf_notification` / `wf_user_notification_preference`

See [NOTIFICATIONS.md](./NOTIFICATIONS.md).

### `wf_audit_log`

See [AUDIT_LOG.md](./AUDIT_LOG.md).

### `wf_schema_version`

Plugin migration version tracking.

## Schema evolution

| Version | Migration | Description |
|---------|-----------|-------------|
| 1 | V001 | Core workflow, package, comment, notification tables; `wf_workflow_package_link` removed again in V018, `wf_workflow` and `wf_workflow_step` in V019 |
| 2 | V002 | Generic `wf_comment`; migrate from package-only comments |
| 3 | V003 | `archived_on`, `archived_by` on comments |
| 4 | V004 | Replace notification table with target-based model |
| 5 | V005 | `wf_task`, removed again in V017 |
| 6 | V006 | `wf_audit_log` |
| 7 | V007 | Legacy step publish-action flags on `wf_workflow_step`, removed again in V019 |
| 8 | V008 | `step_action_type`, `step_action_success_step_id` on `wf_workflow_step`, removed again in V019 |
| 9 | V009 | `allow_add_package` on `wf_workflow_step`, removed again in V019 |
| 10 | V010 | `due_on` on `wf_workflow_package` + due date index |
| 11 | V011 | `start_on` on `wf_task`, removed again in V017 |
| 12 | V012 | `content_type` on content refs; legacy step rule columns on `wf_workflow_step`, removed again in V019 |
| 13 | V013 | `wf_recycle_bin_item` — recycle bin |
| 14 | V014 | Original metadata and purge audit on `wf_recycle_bin_item` |
| 15 | V015 | `created_by_username` on `wf_workflow_package`; normalizes package positions per step |
| 16 | V016 | `idx_content_ref_site_path` on `wf_workflow_package_content_ref` — lookups of packages by content path |
| 17 | V017 | Drops `wf_task` and deletes the audit entries and notifications about tasks |
| 18 | V018 | Drops `wf_workflow_package_link` |
| 19 | V019 | Drops `wf_workflow` and `wf_workflow_step` |
| 20 | V020 | Deletes the audit entries and notifications about acknowledged workflow bypasses |
| 21 | V021 | Deletes archived packages with their content refs and the comments and notifications on them, then drops `status` and `closed_on` from `wf_workflow_package`; rebuilds the indexes `idx_workflow_package_workflow (workflow_id)` and `idx_workflow_package_due (site_id, due_on)` without `status` |

### `wf_recycle_bin_item`

See [RECYCLE_BIN.md](./RECYCLE_BIN.md).

| Column | Description |
|--------|-------------|
| `bin_path` | Sandbox path under `/recyclebin/{uuid}/…` |
| `original_path` | Path before binning |
| `state` | `binned`, `restored`, or `purged` |
| `binned_by_user_id` / `binned_by_username` | Who binned the item |

Migrations are applied in `SchemaMigrator.groovy` (embedded SQL, not separate `.sql` files).

```mermaid
flowchart TB
    subgraph install [admin/schema/install, POST]
        LOCK[GET_LOCK crafter_workflow_schema_migrate] --> MIG[SchemaMigrator.migrateIfNeeded]
        MIG --> V1[V001 … V021]
    end
    subgraph request [Any other plugin REST call]
        CHECK{Schema up to date?} -->|yes, remembered| RUN[Continue request]
        CHECK -->|no| NR[503 SCHEMA_NOT_READY]
    end
```

The schema is created and migrated **only** by `admin/schema/install.json` (HTTP POST), which **Project Tools → Crafter Workflow → General** calls for both the first installation and the update after a new plugin version. In development `update.sh` calls it after reloading the scripts when `CRAFTER_API_TOKEN` is set. A missing grant is answered with 409 `SCHEMA_PRIVILEGES_MISSING`, a migration lock still held after all attempts with 409 `SCHEMA_MIGRATION_LOCKED`.

Every other endpoint and the content lifecycle bridge only check the schema. As long as it is missing or outdated they answer 503 `SCHEMA_NOT_READY` (the bridge logs a warning and creates no package) and neither read nor change data. A positive check is remembered until Studio reloads the plugin's classes. `admin/schema/status.json` reports `installed`, `upToDate`, `version` and `latestVersion` without changing anything.

## Deferred tables (future)

- `wf_workflow_role`, `wf_site_role_template`: per-workflow capabilities beyond JSON step `responsibleRoles`
- `wf_workflow_hook` — Groovy hook registry

## Prior design draft names (do not use)

| Draft name | Canonical table |
|------------|-------------------|
| `wf_package` | `wf_workflow_package` |
| `wf_workflow_package_comment` | `wf_comment` |

## Related documents

- [CANONICAL_MODEL.md](./CANONICAL_MODEL.md)
- [AUDIT_LOG.md](./AUDIT_LOG.md)
- [NOTIFICATIONS.md](./NOTIFICATIONS.md)
