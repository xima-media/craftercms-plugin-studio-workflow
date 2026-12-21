# Functional Specification

Description of the Crafter Workflow plugin as implemented. Canonical names: [CANONICAL_MODEL.md](./CANONICAL_MODEL.md).

## Purpose

Provide a **visual workflow board inside CrafterCMS Studio** so editorial teams can:

- Define workflow steps by creating and arranging **WorkflowSteps** (kanban columns)
- Track work as **WorkflowPackages** moving between steps
- Link CrafterCMS content (pages, components, assets) to packages
- Discuss work via **comments** on packages and content paths
- Receive **in-app notifications** for mentions
- Review an **audit log** of package actions
- Open linked content via deep links back into Studio preview/edit
- Administer workflows via **Project Tools**

The plugin is **Studio-only**. It does not render boards on the delivery site or define Crafter content types.

## Actors

| Actor | Role |
|-------|------|
| **Content author** | Uses board, moves packages, links content, comments |
| **Workflow admin** | Manages workflows and steps in Project Tools |
| **Site administrator** | Installs plugin, runs schema migration, grants DB privileges |
| **CrafterCMS Studio** | Hosts UI, content APIs, workflow dialogs, plugin REST scripts |

## Domain model

Workflow packages **do not own** comments. They are independent entities linked optionally via `target_type` / `target_id`. See [CANONICAL_MODEL.md](./CANONICAL_MODEL.md#independent-collaboration-entities).

```mermaid
classDiagram
    class Workflow {
        +id, name
        +steps in JSON
    }
    class WorkflowStep {
        +id, name, position
        +responsibleRoles, contentRule, actionType
    }
    class WorkflowPackage {
        +id, title, description
        +position, due_on
    }
    class WorkflowPackageContentRef {
        +contentPath, displayName
    }
    class Comment {
        +target_type, target_id
        +author, body
        +step snapshot, resolved, archived
    }
    class Notification {
        +user_id, title, message
        +target_type, target_id
    }
    class AuditLogEntry {
        +username, operation
        +target_type, target_id, note
    }
    Workflow "1" --> "*" WorkflowStep
    WorkflowStep "1" --> "*" WorkflowPackage
    WorkflowPackage "1" --> "*" WorkflowPackageContentRef
    Comment ..> WorkflowPackage : optional target
    Comment ..> ContentPath : optional target
    Comment --> Notification
    WorkflowPackage --> AuditLogEntry
    note for Comment "Independent table wf_comment"
```

Crafter workflow state (`availableActionsMap`) is read by the bypass guard from Studio's dialog payload and is **not** mirrored in the plugin database.

## Core capabilities

### C1 — Workflow board presentation

![Editorial Workflow kanban board](./images/workflow-kanban-board.png)

- Tools panel button opens kanban dialog
- Multiple workflows per site via widget `workflowId` or default workflow
- Drag-and-drop **WorkflowPackages** between **WorkflowSteps**
- Package card with the creator's avatar, the creator's name as its tooltip
- Package details dialog, see below
- Filter bar with two combinable toggles, **My packages** (creator is the signed-in user) and **My responsibility** (one of the step's responsible roles is a Studio role of the signed-in user in the site, a step without responsible roles never matches), plus the board reload button

The two toggles are combined additively: a package stays visible as soon as one active toggle matches it. Steps without a match stay visible, only their cards are filtered, and steps the user is responsible for are marked at their header. The toggle state is kept per project and workflow in `localStorage`.

**Package details.** A click on a package opens a wide dialog in Studio's dialog frame. Its header shows the step the package lies in as a chip in the step's color and closes the dialog with its close button, as do Escape and a click on the backdrop. On laptop width and above the body has two columns and only the main column scrolls:

- **Main column** (two thirds): title, description, related content grouped by content type, documents and assets, then the tabs **Comments (n)** and **History**. A comment started and left for the history tab is still there on return. The history loads when its tab is chosen.
- **Side column** (one third): a **Details** card with the creator's avatar and name, **Unknown** when no creator is stored.

On narrow screens the side column moves below the main column. Title and description are edited in place: tinted grey on hover, a click or Enter turns them into an input with save and cancel buttons, Escape cancels without closing the dialog. Enter saves the title, an empty title keeps the previous one. An empty description is saved and removes it. Closing the dialog while title or description is open with a changed value asks first whether to discard the change.

Every user the plugin shows, creators, comment authors and the users in history, audit log and recycle bin, appears with avatar and first and last name from Studio, the username alone when Studio has no name for the user.

Comments shown in package detail are loaded via `CommentService` by target — not stored on the package row. The same comment rows are available from standalone widgets without opening the board.

### C2 — WorkflowPackage lifecycle

| Action | Behavior |
|--------|----------|
| Create | Title + description in a chosen WorkflowStep; appended behind the last package of that step; audit `package_created`. On the board only in steps with `allowAddPackage`, whose checkbox is currently hidden in the workflow editor |
| Move | Drag or API; renumbers the target step to gap-free multiples of 1000; audit `package_step_changed` when step changes |
| Remove | Deletes the package for good with its content refs and the comments and notifications on it; comments on the content and audit entries stay; audit `package_removed`. Through a step with the action **Remove package** (the board asks for confirmation before the move) or [`workflow-package/remove.json`](./API_CONTRACT.md#workflow-packageremovejson); the menu item **Remove package** of the package action menu asks for confirmation, but the menu is currently hidden on the board |
| Due date | Optional; stored as a UTC instant and delivered as ISO 8601 with `Z`; entered and shown in the browser's local time, but currently hidden on the board and set only through the API; `workflow-package/update-due-on` accepts `yyyy-MM-dd` or an ISO timestamp from minutes on, reading values without a zone as UTC; audit `package_modified` |
| View details | Title, description, content refs, comments, history and creator, see [C1](#c1--workflow-board-presentation) |

### C3 — Content attachments

The package action menu is currently hidden on the board (`SHOW_PACKAGE_ACTIONS` in `PackageDetailsDialog.tsx`), so content is attached only through [`workflow-package/attach-content.json`](./API_CONTRACT.md#workflow-packageattach-contentjson). When shown, the menu offers:

1. **New page** — new-content dialog; on save, attach to package
2. **New component** — same, rooted at `/site/components`
3. **Existing content** — Site Search select mode

**Remove attachment** — detach content ref, available in the package details.

### C4 — Comments

| Action | Behavior |
|--------|----------|
| Add comment | On `workflow_package` or `content` target; step snapshot for packages |
| @mention | Autocomplete; notifies mentioned users |
| List / resolve / archive | Standard CRUD; archived hidden from default counts |

### C5 — Content preview

Deep link opens Studio preview by content type.

## Publishing and Crafter Studio workflow

The plugin is an **editorial coordination superset** around Crafter’s built-in publish and workflow features — not a parallel publishing system.

### Automatic step publish actions

When a package **enters a step** with a configured `actionType` (see [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md)), `WorkflowStepActionService` calls Studio’s `workflowService.publish` **as the user who moved the package**. That uses the same publishing pipeline as if the user had triggered the action manually in Studio, including environment targets (staging/live) and dependency handling. A failure reaches the user only as a `stepActionError` code, which the board translates; Studio's reason goes only into the `package_step_action` audit entry. On failure the package can revert to the previous step; success may advance to `actionSuccessStepId`, whose own action then runs in turn. A chain that enters the same step for the third time within one move or creation stops before that step's action and reverts like a failure (see [WORKFLOW_DEFINITIONS.md § Step automated actions](./WORKFLOW_DEFINITIONS.md#step-automated-actions)).

| `actionType` | Studio API |
|--------------|------------|
| `publish_staging` | `workflowService.publish` → staging target |
| `publish_live` | `workflowService.publish` → live target |

### Delivery while content is in a package

Attaching sandbox content to a workflow package does **not** change Crafter’s publish model. **In-flight sandbox edits are not on delivery** until a successful Studio publish (manual or step action). Delivery continues to serve the **last published** version — the same rule as stock Studio without this plugin.

What the plugin adds: visibility (board, audit, comments), step rules, optional automation of Studio publish actions on step entry, and a **bypass guard** in the Studio UI that blocks publish, submit and reject outside the workflow (see [WORKFLOW_BYPASS_GUARD.md](./WORKFLOW_BYPASS_GUARD.md)). What it does **not** add today: mandatory enrollment, content locks, or **server-side** publish blocking (see [Out of scope](#out-of-scope)).

### C6 — Notifications (in-app)

![Notifications panel](./images/notifications-panel.png)

| Trigger | Recipient |
|---------|-----------|
| Comment `@mention` | Mentioned users |

Bell widget with unread count; panel with navigation to package or content preview.

**Email:** immediate delivery via Studio SMTP — see [NOTIFICATIONS.md](./NOTIFICATIONS.md). Daily digest deferred.

### C7 — Audit log

- Records package create/step-change
- Project Tools → **Audit Log** tab with filters and pagination
- See [AUDIT_LOG.md](./AUDIT_LOG.md)

### C8 — Project Tools administration

| Tab | Purpose |
|-----|---------|
| **General** | Schema status and install |
| **Workflows** | Create, edit, delete workflows; visual flow editor (React Flow) for step layout, manual **Move** transitions, publish actions, responsible roles and content rules, and content event listeners |
| **Audit Log** | Search audit history |

### C9 — Content comments panel

![Content comments on preview content](./images/content-comments-panel.png)

Separate Tools panel widget for commenting on the currently selected content item in Studio.

### C10 — Recycle bin

![Recycle bin dialog](./images/recycle-bin-dialog.png)

Preview toolbar **Recycle bin** menu (visible only with recycle bin access, see [RECYCLE_BIN.md](./RECYCLE_BIN.md#authorization)):

- Put current preview page in recycle bin (confirm)
- Select items via search / recent activity (confirm)
- Open recycle bin dialog — filter, sort, paginate; preview, restore (with collision confirm), or permanently delete

See [RECYCLE_BIN.md](./RECYCLE_BIN.md).

## Studio widgets

The bundle registers every widget below. The plugin descriptor wires only those marked as wired; the others can be added to the site's `config/studio/ui.xml` by hand.

| Widget ID | Purpose | Wired |
|-----------|---------|-------|
| `openBoardButton` | Open kanban dialog (Tools panel; see [Tools panel workflow label](#tools-panel-workflow-label)) | ✅ |
| `board` | Kanban board component | ✅ |
| `workflowBypassGuard` | Hidden host of the workflow bypass guard, renders no UI of its own; see [WORKFLOW_BYPASS_GUARD.md](./WORKFLOW_BYPASS_GUARD.md) | ✅ |
| `activeWorkflowsToolbarButton` | Packages of the page open in preview | ❌ |
| `notificationsToolbarButton` / `notificationsPanel` | Notification bell and inbox | ❌ |
| `contentCommentsToolbarButton` / `contentCommentsPanel` | Content-scoped comments | ❌ |
| `recycleBinToolbarButton` / `recycleBinDialog` | Recycle bin, see [RECYCLE_BIN.md](./RECYCLE_BIN.md) | ❌ |
| `projectToolsConfiguration` | Project Tools admin (General, Workflows, Audit Log) | ✅ |

## User workflows

### Tools panel workflow label

The **Workflow** entry in the Studio **Tools** panel (left sidebar) opens the kanban board. Its label depends on how many workflows are configured for the site:

| Workflows on site | Tools panel label | Interaction |
|-------------------|-------------------|-------------|
| **One** | That workflow’s **name** (e.g. *Editorial Workflow*) | Click opens the board for that workflow directly. |
| **More than one** | **Workflow** | Click expands an accordion listing each workflow by name; choose one to open its board. |
| **None** | **Workflow** | Click opens the board shell (configure workflows in Project Tools → Crafter Workflow). |

This is separate from Crafter’s built-in **asset workflow** (publish states on content items). Preview toolbar widgets use distinct labels: **Page packages**, **Content comments**, **Notifications**.

### Open and use a workflow board

1. Author clicks Tools panel workflow button (or a workflow name in the accordion)
2. Board loads via `workflow/board.json`
3. Author drags packages, adds packages, opens details, comments

### Move package between WorkflowSteps

1. Drag-and-drop or API move
2. **Responsibility**: if the source step has `responsibleRoles`, only users with one of these roles in the site may move the package to another step. The UI disables the other columns while dragging and names the reason, the server answers 403 `NOT_RESPONSIBLE_FOR_STEP`. Reordering within a step is not checked.
3. **Manual transitions**: if the source step defines `transitionStepIds`, only those target steps accept the drop (UI disables other columns while dragging; server blocks invalid targets with `MOVE_TRANSITION_NOT_ALLOWED`)
4. **Content rule** of the target step validated (`contentRule` from definition JSON); blocked moves return `MOVE_CONTENT_NOT_ALLOWED`, which the UI shows as a translated message
5. On step change: optional **publish action** runs; audit entry and DB update. A failed action returns a code the UI shows as a translated message, naming the step the package went back to

## Configuration

- MariaDB schema: `` `crafter-workflow` ``
- Per-widget `ui.xml`: `title`, `icon.id`, `workflowId`
- Schema installation and migration only via Project Tools (`admin/schema/install`); until the schema is up to date every other endpoint refuses service with `SCHEMA_NOT_READY`

## CrafterCMS integration

| Integration | Usage |
|-------------|-------|
| `@craftercms/studio-ui` | Widgets, dialogs, content APIs |
| Studio site roles | Site membership (admin for workflow config), responsibility for steps through `responsibleRoles` |
| `availableActionsMap` | Bypass guard: tells publishing from submitting |
| `userService` | ID, username and site roles of the signed-in user, without `read_users`. Resolving `@username` mentions to user IDs needs `read_users` and works for admins only |
| `cstudioSecurityService.getUserProfile` | First and last name of the users the plugin's responses name, without `read_users` |
| `configurationService` | The site's role mapping, which offers the roles for `responsibleRoles` |
| Plugin REST scripts | All workflow operations |
| MariaDB | Schema `` `crafter-workflow` `` |

## Out of scope

- Modifying Crafter Studio schema or `permissions.xml`
- Mandatory content lifecycle workflow (100% page enrollment, content locks, publication gates)
- Content-item status machine (Draft / In Review / Approved on every page)
- Four-Eyes Principle enforcement
- Daily email digest (designed, not shipped)
- Groovy hooks invocation, per-workflow WorkflowRole DB tables

## Related documents

- [API_CONTRACT.md](./API_CONTRACT.md)
- [AUTHORIZATION.md](./AUTHORIZATION.md)
- [AUDIT_LOG.md](./AUDIT_LOG.md)
- [NOTIFICATIONS.md](./NOTIFICATIONS.md)
- [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md)
