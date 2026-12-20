# Workflow definitions (site repository)

Workflow **definitions** (metadata and ordered steps) live in the site sandbox as version-controlled JSON. **Runtime state** (packages, positions, comments, audit) stays in the MariaDB schema `` `crafter-workflow` ``.

## Storage split

| Layer | Location | Contents |
|-------|----------|----------|
| **Definition** | `/config/studio/workflow/definitions/{workflowId}.workflow.json` | Workflow name, default flag, ordered steps (colors, publish actions, step rules) |
| **State** | `` `crafter-workflow` `` tables | `wf_workflow_package` and related rows; `workflow_id` / `workflow_step_id` reference definition IDs |

```mermaid
flowchart LR
    GIT[Site repo JSON] --> WDS[WorkflowDefinitionService]
    WDS --> BS[WorkflowBoardService]
    WDS --> ADM[WorkflowAdminService]
    DB[(crafter-workflow)] --> PD[WorkflowPackageDao]
    PD --> BS
    PD --> PS[WorkflowPackageService]
```

## File layout

| Path | Description |
|------|-------------|
| `/config/studio/workflow/definitions/` | Folder for all workflow definition files (created on first save if missing) |
| `{workflowId}.workflow.json` | One file per workflow; `workflowId` must match the `id` field inside the file |

The plugin ships no definition. **Project Tools → Crafter Workflow → New Workflow** writes one, starting with the steps Backlog, In Progress and Done from `WorkflowDefinitionService.defaultSteps()`. Every workflow created that way gets the same definition, only its name, `id`, `position` and `isDefault` differ (the first workflow of a site becomes the default).

## JSON schema

Root object:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Stable workflow ID (slug); must match filename |
| `name` | string | yes | Display name |
| `position` | number | no | Sort order in admin list (default `0`) |
| `isDefault` | boolean | no | Default board when `workflowId` is omitted |
| `steps` | array | yes | Ordered workflow steps |
| `createListeners` | array | no | Content **create** event listeners (see below) |
| `editListeners` | array | no | Content **edit** event listeners (see below) |
| `flowLayout` | object | no | React Flow node positions keyed by step id (see [Workflow flow editor](#workflow-flow-editor)) |
| `flowViewport` | object | no | Saved canvas pan/zoom for the flow editor (`x`, `y`, `zoom`) |

Older definitions may still contain `description`, `allowUiBypass` or `bypassWarningMessage` on the root, or `isTerminal` or `roleRule` on a step. The plugin ignores these fields when reading and drops them the next time the workflow is saved. A step whose old `roleRule` named roles has no responsible roles until they are set again in the editor.

Each step object:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Stable step ID (slug), stored on packages as `workflow_step_id` |
| `name` | string | yes | Column title on the board |
| `position` | number | no | Sort order (admin saves `(index + 1) * 1000`) |
| `color` | string | no | Column color token (default `blue`) |
| `allowAddPackage` | boolean | no | Whether new packages can be created in this step (the checkbox in the workflow editor is currently hidden) |
| `actionType` | string | no | Automated action: `none`, `publish_staging`, `publish_live`, `remove_package`. Any other value reads as `none` |
| `actionSuccessStepId` | string | no | **Publish actions only**: step to move the package to after a successful publish action (ignored for `remove_package`) |
| `responsibleRoles` | string[] | no | Studio roles of the site responsible for this step, see [Responsible roles](#responsible-roles). Empty or omitted: the step has no responsibility of its own |
| `contentRule` | object | no | Content constraints (`mode`: `all` \| `any`, `pathPatterns`, `contentTypes`) |
| `transitionStepIds` | string[] | no | Step ids a package may be **manually dragged to** from this step on the board (see [Manual move transitions](#manual-move-transitions)) |

### Content event listeners

Workflow definitions may declare `createListeners` and `editListeners`. Each listener runs when Studio saves content that matches its contentTypeFilters. **Create listeners** run on `NEW`, `DUPLICATE`, and `COPY` lifecycle operations (duplicate/paste create new content items). When `editListeners` is empty, **create listeners also run on content edit/save** (Studio fires an UPDATE lifecycle event on every save).

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | no | Stable listener id (auto-generated on save if omitted) |
| `contentType` | string | no | Content type path (e.g. `/page/page_generic`); empty = any type |
| `pathRegex` | string | no | Java regex against the content path; empty = any path |
| `packageNamePrefix` | string | yes | Prefix for auto-created package titles |
| `stepId` | string | yes | Target workflow step id |

**Action (per matching listener):**

1. Find a package in this workflow that already contains the content path, or whose title matches `{packageNamePrefix}{name}`. `{name}` is derived from the content path: its last segment, or the folder name for an `index.xml` or `index.html` (`/site/website/about/index.xml` → `about`). The same name labels the attached item.
2. If none exists, create a package in `stepId` (bypasses `allowAddPackage`) and attach the content item.
3. If the package is not already in `stepId`, move it there (step publish actions run on move). The move ignores the [responsible roles](#responsible-roles) and [manual move transitions](#manual-move-transitions) of the package's current step and the content rule of `stepId`: edited content always returns to `stepId`, whoever edited it.

Listeners are configured in **Project Tools → Workflows → Edit workflow → Content event listeners** (Create / Edit tabs).

**Runtime wiring:** Studio runs each content type’s stock `controller.groovy`, which calls `CommonLifecycleApi.execute()`. The plugin's `authoring/default-site/scripts/libs/` holds a patched `CommonLifecycleApi.groovy` and `CrafterwfWorkflowLifecycleBridge.groovy`, which are copied by hand into Studio's **`default-site/scripts/libs/`** (the lifecycle Groovy classpath). The copied `CommonLifecycleApi.groovy` replaces Studio's own file and is lost on a Studio update. That hook delegates to the plugin’s `WorkflowContentEventService`. Only if `studio.scripting.sandbox.whitelist.enable` is `true`, append `authoring/default-site/groovy/crafterwf-lifecycle-whitelist.append` to Studio's `WEB-INF/classes/crafter/studio/groovy/whitelist`. **Restart authoring Tomcat** after copying so lifecycle classes reload.

**All save paths run the lifecycle**, including **Preview / Experience Builder** (drag and drop from the Add Content panel, in-context editing, and the form editor opened from preview) and the form editor opened from the Studio shell (dashboard, sidebar, search). Studio skips the lifecycle only for writes carrying `isPreview=true`, a legacy pipeline flag no Studio save sets.

**Content type resolution:** `WorkflowContentEventService` resolves the content type before matching listeners. If Studio passes `/page/unknown` or `/component/unknown` (path inference fallback), the service re-resolves from the item XML (`<content-type>` element) via `ContentTypeSupport`. Listener skips are logged at INFO with `configuredType=…` when types do not match.

**Non-item paths:** folder paths (without a `.xml` or `.html` suffix) are ignored — only enrollable content items trigger listeners.

**Logs:** lifecycle and listener processing log via SLF4J at INFO — look in **`logs/tomcat/catalina.out`** and **`studio.log`**. Examples: `Workflow lifecycle event:`, `Processing workflow content event:`, `Listener listener-1 matched on …`, `Listener listener-1 skipped for … (type=… configuredType=…)`. Every save, dashboard or preview, shows `Processing workflow content event`. The lifecycle bridge in `default-site` logs at DEBUG only.

Example listener block:

```json
"createListeners": [
  {
    "id": "pages-backlog",
    "contentType": "/page/page_generic",
    "pathRegex": "^/site/website/.*",
    "packageNamePrefix": "Page: ",
    "stepId": "backlog"
  }
],
"editListeners": []
```

Example (abbreviated):

```json
{
  "id": "editorial",
  "name": "Editorial Workflow",
  "isDefault": true,
  "steps": [
    {
      "id": "backlog",
      "name": "Backlog",
      "position": 1000,
      "actionType": "none",
      "responsibleRoles": [],
      "contentRule": { "mode": "all", "pathPatterns": [], "contentTypes": [] }
    }
  ]
}
```

### Responsible roles

`responsibleRoles` assigns Studio roles of the site to a step. A role in the list is responsible for the step: only users having one of these roles can move a package **out of** the step into another one, and even they only through the step's [manual move transitions](#manual-move-transitions) and subject to the target step's `contentRule`. Moving a package **into** a step does not depend on its responsible roles. Reordering within a step, the follow-up moves of a step action, the move back after a failed step action and the moves of a [content event listener](#content-event-listeners) are not checked either.

```json
{
  "id": "review",
  "name": "Review",
  "responsibleRoles": ["reviewer"],
  "transitionStepIds": ["publish", "in-progress"]
}
```

Here only reviewers move packages on from `review`, and only to `publish` or back to `in-progress`. An empty list means the step has no responsibility of its own: every member of the site can move packages on.

A user's roles in the site are the ones Studio resolves from their groups through the site's role mapping (`config/studio/role-mappings-config.xml`), a system admin has every role of the mapping. Names are compared case-insensitively, no other role is exempt, `admin` included. On save the list is trimmed and cleared of blanks and duplicates. The workflow editor offers the roles of the site's role mapping; a saved role the mapping no longer names stays visible there and can be removed.

The board marks the steps the signed-in user is responsible for and the filter **My responsibility** shows only their packages, see [FUNCTIONAL_SPEC.md](./FUNCTIONAL_SPEC.md).

## Step automated actions

Steps may set `actionType` and optional `actionSuccessStepId` (publish actions only). When a package is **moved into** that step, `WorkflowStepActionService` runs the configured action.

**Publish actions** delegate to Crafter Studio’s `workflowService` and run **as the user who moved the package**. They are not a custom publish path: permissions, validation, environment targets, and notifications behave **exactly as in stock Studio**. Content is never submitted to Studio's own workflow. See [FUNCTIONAL_SPEC.md § Publishing](./FUNCTIONAL_SPEC.md#publishing-and-crafter-studio-workflow).

| `actionType` | When it runs | On success |
|--------------|--------------|------------|
| `none` | — | Package stays in entered step |
| `publish_staging` / `publish_live` | After move into step | Optional move to `actionSuccessStepId` |
| `remove_package` | After move into step | Package deleted for good with its comments, notifications and content references — gone from board and database (no success step) |

On publish-action failure (no publishable content below `/site/`, staging disabled, publishing not permitted, publish error, invalid success step), the package goes back to the step it came from; a new package whose first action fails stays where it was created. The revert is not subject to responsible roles, transitions or content rule. The response of the move or creation reports the reason as a code in `stepActionError` (see [API_CONTRACT.md § workflow-package/move](./API_CONTRACT.md#workflow-packagemovejson)); the board shows the translated message for it and names the step the package is back in. Studio's own error message is never shown to the user, it goes only into the `package_step_action` audit entry; the server log names only the exception class.

**Chains:** when the success step has an action of its own, it runs right after the package arrives there, and so on until a step needs no follow-up move. Each follow-up move writes `package_step_changed` like a move by the user. If an action in the chain fails, the package goes back to the step from which it entered the failing step, not to the step the user moved it from. Success steps that lead back to each other would loop forever, so a chain stops when the package enters the same step for the third time within one move or creation (the user's own move or the creation counts): that step's action does not run, the package goes back to the step before it, and the user sees a step action failure (code `STEP_ACTION_LOOP`), recorded as `package_step_action` with the note `Stopped the step actions because the package entered step "{step}" more than 2 times. The package was moved back to the previous step.` Actions earlier in the loop have already run, a publish step in a loop publishes twice before the chain stops. The workflow editor does not prevent such loops.

**Remove action:** calls the same `WorkflowPackageService.removePackage` path as the card menu **Remove package** action (the menu is currently hidden on the board) and the `workflow-package/remove` endpoint. It deletes the package with its comments, the notifications pointing to it and its content references in one transaction; the site's content and the package's audit entries stay. It records `package_removed` with note `Removed package "{title}" automatically in step "{step}"`. There is no success step and no follow-up move. Before a drag onto such a step the board asks for confirmation and warns that the package will be deleted from the workflow for good; the workflow editor shows the same warning under the action. If the deletion fails, nothing is deleted, the package moves back to the previous step and the user sees a step action failure (code `STEP_ACTION_REMOVE_FAILED`). Remove steps do **not** count as publish steps for the [workflow bypass guard](./WORKFLOW_BYPASS_GUARD.md).

**Server logs (`[crafterwf]`):**

| Log | Meaning |
|-----|---------|
| `Invoking Studio workflowService.publish` | Publish step action started |
| `Removed a package automatically in step` | Remove step action succeeded |
| `Remove step action failed on step` | Remove step action failed (names the exception class); package reverts |
| `Step action … completed … Crafter Studio may queue publish notification emails` | Publish action succeeded |
| `Step action … failed` | Publish action failed (names the exception class); package may revert |

Configure actions in **Project Tools → Workflows → Edit workflow →** per-step **Publish action**, **Remove package**, or optional **Success step** (publish only).

## Workflow flow editor

![Workflow flow diagram editor](./images/workflow-flow-editor.png)

**Project Tools → Workflows → Edit workflow** includes a visual **flow diagram** (React Flow) for arranging steps and defining how packages may move between columns on the kanban board.

The kanban board authors use day-to-day is separate from this admin diagram — see [FUNCTIONAL_SPEC.md § C1](./FUNCTIONAL_SPEC.md#c1--workflow-board-presentation).

### Canvas controls

| Control | Purpose |
|---------|---------|
| **Drag steps** | Reposition nodes on the canvas; positions are saved in `flowLayout` when you click **Save workflow** |
| **Blue connection handles** | Draw **Move** arrows between steps; saved as `transitionStepIds` on the source step |
| **Zoom (+ / − / 100%)** | Adjust canvas zoom; pan by dragging the background |
| **Align row** | Snap all steps to a single horizontal row (useful after adding steps) |
| **Backward arrows** | Toggle (default **off**): when on, shows dashed amber **Move (back)** edges for transitions where the target step appears earlier in the workflow; display-only — does not change saved data |
| **+ Add step** | Append a new step; select a node to edit name, color and rules in the panel below |

Dashed edges labeled **Publish to Live** (or similar) represent **step publish actions** (`actionType`), not manual Move transitions. They are configured per step in the settings panel, not by connecting handles.

### Manual move transitions

Each step may list `transitionStepIds`: the step ids packages are allowed to reach when an author **drags a card** on the board from that column.

| `transitionStepIds` | Board behavior |
|---------------------|----------------|
| **Omitted or empty** | Legacy behavior: packages may be dragged to any step (subject to responsible roles and content rule) |
| **Non-empty array** | Only listed target steps accept drops from this source; other columns are disabled while dragging |

The server enforces the same rules in `WorkflowPackageService` when a move is submitted via REST, after checking the source step's [responsible roles](#responsible-roles). A move to a step outside the list is answered with `moveBlocked` and the code `MOVE_TRANSITION_NOT_ALLOWED`, one the target step's `contentRule` rejects with `MOVE_CONTENT_NOT_ALLOWED`; the package stays where it is. **Save workflow** after editing arrows so the board picks up changes.

Example step with explicit transitions:

```json
{
  "id": "in-progress",
  "name": "In Progress",
  "transitionStepIds": ["review", "publish"]
}
```

### Persisted layout and viewport

When you save a workflow from the editor, optional root-level fields store the diagram state:

```json
{
  "flowLayout": {
    "backlog": { "x": 0, "y": 120 },
    "in-progress": { "x": 280, "y": 120 },
    "review": { "x": 560, "y": 40 },
    "publish": { "x": 840, "y": 120 },
    "done": { "x": 1120, "y": 120 }
  },
  "flowViewport": {
    "x": 12,
    "y": 8,
    "zoom": 1
  }
}
```

| Field | Type | Description |
|-------|------|-------------|
| `flowLayout` | `{ [stepId]: { x, y } }` | Node positions in flow-editor coordinates |
| `flowViewport` | `{ x, y, zoom }` | Last canvas pan and zoom (zoom clamped 0.5–1.75 on load) |

On open, saved positions merge with defaults for any new steps that lack entries. Step **order on the board** still follows each step’s `position` field; `flowLayout` affects the admin diagram only.

## Workflow bypass guard

When a workflow has at least one publish step (`actionType` `publish_staging` or `publish_live`), submitting attached content through Studio is intercepted on every step, and Studio **publish** and **reject** are intercepted if the package is **not** on a publish step. The guard has no settings on the workflow. See [WORKFLOW_BYPASS_GUARD.md](./WORKFLOW_BYPASS_GUARD.md).

## Service behavior

- **`WorkflowDefinitionService`** — Lists, reads and deletes definitions via Studio's v2 `contentService` (`getChildItems`, `getContentAsResource`, `deleteContent`), writes them via `configurationService.writeConfiguration` and creates the definitions folder via `cstudioContentService.createFolder`.
- **`WorkflowAdminService`**: lists, creates, updates, and deletes definitions.
- **`WorkflowBoardService`** — Loads board columns from JSON; packages still come from `wf_workflow_package`.
- **Package rows** — `workflow_id` and `workflow_step_id` store definition slugs (e.g. `editorial`, `backlog`), not DB-generated UUIDs.

## Related documents

- [CANONICAL_MODEL.md](./CANONICAL_MODEL.md)
- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
- [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md)
- [API_CONTRACT.md](./API_CONTRACT.md)
- [GROOVY_SANDBOX.md](./GROOVY_SANDBOX.md) — Studio beans the plugin needs in `studio.scripting.allowedBeans`
