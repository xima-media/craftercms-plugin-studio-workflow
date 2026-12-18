# Crafter Workflow — Design Documentation

Design and implementation reference for the first-party **`crafter-workflow`** database and service layer inside the Studio plugin (`de.xima.craftercms.plugin.crafterwf`).

These documents describe **what** the system does and **how** it is structured. **All diagrams use [Mermaid](https://mermaid.js.org/).**

| UI | Screenshot |
|----|------------|
| Kanban board (authors) | [workflow-kanban-board.png](./images/workflow-kanban-board.png) |
| Flow editor (admins) | [workflow-flow-editor.png](./images/workflow-flow-editor.png) |
| Content comments (preview) | [content-comments-panel.png](./images/content-comments-panel.png) |
| Notifications (bell widget) | [notifications-panel.png](./images/notifications-panel.png) |
| Recycle bin (preview toolbar) | [recycle-bin-dialog.png](./images/recycle-bin-dialog.png) |

## Installation

Installation, database grant and the lifecycle files are described in the
[installation guide of the README](../README.md#installationsanleitung).

Optional widget configuration: pin a specific workflow by id. The legacy config key `boardId` is still accepted as an
alias for `workflowId`:

```xml
<widget id="de.xima.craftercms.plugin.crafterwf.openBoardButton">
    <plugin
        id="de.xima.craftercms.plugin.crafterwf"
        site="{site}"
        type="apps"
        name="crafterwf"
        file="index.js"
    />
    <configuration>
        <title>Editorial Workflow</title>
        <icon id="@mui/icons-material/AccountTreeOutlined"/>
        <workflowId>editorial</workflowId>
    </configuration>
</widget>
```

## Documents

| Document | Description |
|----------|-------------|
| [CANONICAL_MODEL.md](./CANONICAL_MODEL.md) | **Authoritative glossary** — core entities and deferred features |
| [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md) | Workflow/step definitions in site repo JSON vs runtime DB state |
| [RECYCLE_BIN.md](./RECYCLE_BIN.md) | Soft-delete recycle bin — `/recyclebin`, restore, permissions |
| [FUNCTIONAL_SPEC.md](./FUNCTIONAL_SPEC.md) | Behavior, Studio UI widgets, and CrafterCMS integration |
| [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) | MariaDB schema `crafter-workflow`, ER diagrams, migrations |
| [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md) | Stack, domain, services, widgets, migrations |
| [API_CONTRACT.md](./API_CONTRACT.md) | Plugin REST API — endpoints and payloads |
| [AUTHORIZATION.md](./AUTHORIZATION.md) | Studio site roles (no plugin permission tables in current phase) |
| [NOTIFICATIONS.md](./NOTIFICATIONS.md) | In-app + email notifications (Studio SMTP) |
| [COMMENTS.md](./COMMENTS.md) | Comment threads — polymorphic targets, independent of workflow |
| [AUDIT_LOG.md](./AUDIT_LOG.md) | Append-only audit trail |
| [EXTENSIONS.md](./EXTENSIONS.md) | Cross-cutting features index |
| [I18N.md](./I18N.md) | Frontend translations, catalogs and adding a language |
| [GROOVY_SANDBOX.md](./GROOVY_SANDBOX.md) | Studio Groovy sandbox rules and whitelist |
| [../README.md#build-ziele](../README.md#build-ziele) | Build, test and quality commands |

## Design principles

```mermaid
flowchart TB
    P1[Do not modify Crafter Studio schema]
    P2[Single schema, many sites via site_id]
    P3[Studio roles for access control]
    P4[Workflow defined by ordered WorkflowSteps]
    P5[Greenfield — canonical names only]
    P6[Comments independent — optional targets]
```

1. **Do not modify Crafter Studio schema** — all plugin data lives in schema `` `crafter-workflow` ``.
2. **Single schema, many sites** — row-level isolation via `site_id`.
3. **Studio roles for access control** — no plugin permission tables in the current phase.
4. **Workflow defined by steps** — **WorkflowSteps** are ordered columns on a **Workflow**.
5. **Greenfield rewrite** — canonical MariaDB-backed API only; legacy Trello/card/board REST shims have been removed.
6. **Loose coupling** — **Comments** are separate entities with optional `target_type` / `target_id` links; they are not owned by **WorkflowPackage**. See [CANONICAL_MODEL.md](./CANONICAL_MODEL.md#independent-collaboration-entities).

## Current domain model

Workflow **packages** own content refs only. Comments, notifications, and audit entries are **separate** collaboration entities that may optionally reference a package or content path.

```mermaid
flowchart TB
    W[Workflow] --> WS[WorkflowStep]
    WS --> WP[WorkflowPackage]
    WP --> CR[Content refs]

    CM[Comment]
    N[Notification]
    AL[AuditLogEntry]
    CONTENT[Content path]

    WP -.->|optional target| CM
    CONTENT -.->|optional target| CM
    CM --> N
    WP --> AL
```

| Entity | Meaning |
|--------|---------|
| **Workflow** | Named editorial process; definition in `/config/studio/workflow/definitions/*.workflow.json` |
| **WorkflowStep** | Ordered kanban column (in definition JSON); packages sit in one step at a time |
| **WorkflowPackage** | Unit of work in one step; owns content refs |
| **Comment** | Independent thread on `workflow_package` or `content` target — [COMMENTS.md](./COMMENTS.md) |
| **Notification** | In-app alert to a Studio user |
| **AuditLogEntry** | Append-only record of package actions |

**Deferred:** WorkflowRole (DB tables), WorkflowHook, email notification delivery. Step **responsibleRoles** / **contentRule** live in definition JSON, see [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md).

See [CANONICAL_MODEL.md](./CANONICAL_MODEL.md) and [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md).

## Implemented capabilities (summary)

| Area | Status |
|------|--------|
| Kanban board (workflows, steps, packages) | ✅ |
| Content attachments | ✅ |
| Generic comments (package + content), @mentions | ✅ |
| In-app notifications + bell widget | ✅ |
| Audit log + Project Tools tab | ✅ |
| Project Tools workflow admin | ✅ |
| Visual workflow flow editor (React Flow, transitions, layout) | ✅ |
| Step responsible roles and content rules (JSON) | ✅ |
| Step publish actions on package move | ✅ |
| Package due dates (API only, hidden on the board) | ✅ |
| Recycle bin (soft-delete, restore) | ✅ |
| Per-workflow RBAC tables, Groovy hooks | ❌ deferred |

## Schema version

Current migration target: **V021**. Check status via **Project Tools → Crafter Workflow → General**, or `admin/schema/status.json` (returns `{ installed, upToDate, version, latestVersion, schemaName }`). Install or update via the same tab; until the schema is up to date the plugin answers with `SCHEMA_NOT_READY`.
