# API Contract

Plugin REST scripts under:

```
/studio/api/2/plugin/script/plugins/de/xima/craftercms/plugin/crafterwf/
```

All endpoints use **canonical names** only. See [CANONICAL_MODEL.md](./CANONICAL_MODEL.md).

Convention: required `siteId` on every call, as query parameter also for POST. Without it Studio answers 400 with its own envelope before the script runs, an empty value gets 500, so neither call gets an error body of the plugin. Authorization: [AUTHORIZATION.md](./AUTHORIZATION.md).

**HTTP methods:** Endpoints read with **GET** and change state with **POST** and a JSON body. Studio picks the method from the script name, `{endpoint}.get.groovy` or `{endpoint}.post.groovy`, so a GET to an endpoint that changes state runs no script. A body that is no JSON object is answered with 400 `INVALID_PARAMETER` and `params.name = body`. A text field an endpoint reads directly from the body, IDs included, accepts only a JSON string. A number, object, list or boolean in it is answered with 400 `INVALID_PARAMETER` and the field in `params.name`. The workflow definition sent to `admin/workflow/save` is normalized instead, see [`admin/workflow/save.post.json`](#adminworkflowsavepostjson).

**Script layout:** Each endpoint is a Groovy file under `authoring/scripts/rest/plugins/de/xima/craftercms/plugin/crafterwf/` named `{endpoint}.get.groovy` or `{endpoint}.post.groovy`.

## Response and error contract

Every endpoint of the plugin follows this contract. Studio wraps every script result as `{"response": {...}, "result": ...}`. Only the HTTP status and `result` count: Studio's `response.code` reads `0` even for failures.

**Success:** HTTP 200, the payload under `result`, without any field that signals a failure. The only exception are `workflow-package/move` and `workflow-package/create`, which report a failed step action in `stepActionError` and a blocked move in `moveBlocked` with a code, see [`workflow-package/move.json`](#workflow-packagemovejson).

**Failure:** the HTTP status of the error and its body under `result.error`:

```json
{
  "error": {
    "status": 404,
    "code": "PACKAGE_NOT_FOUND",
    "params": { "workflowPackageId": "..." },
    "detail": "WorkflowPackage not found: ...",
    "requestId": "3f1c..."
  }
}
```

| Field | Meaning |
|-------|---------|
| `status` | Same as the HTTP status |
| `code` | Flat error code, stable once released; the UI maps it to a translated message |
| `params` | Values the message needs, `{}` when there are none |
| `detail` | English explanation for developers, never shown to users; `null` for 500 |
| `requestId` | ID of the log entry the server wrote for this failure |

| HTTP | When | Codes |
|------|------|-------|
| 400 | A parameter is missing or has an invalid value | `MISSING_PARAMETER`, `INVALID_PARAMETER` (`params.name`) |
| 403 | The caller lacks the permission | endpoint specific, e.g. `NOT_RESPONSIBLE_FOR_STEP` (`params.workflowStepId`) |
| 404 | The named resource does not exist | `PACKAGE_NOT_FOUND` (`params.workflowPackageId`), `ATTACHMENT_NOT_FOUND` (`params.attachmentId`), `COMMENT_NOT_FOUND` (`params.commentId`), `NOTIFICATION_NOT_FOUND` (`params.notificationId`), `WORKFLOW_NOT_FOUND` (`params.workflowId`), `STEP_NOT_FOUND` (`params.workflowStepId`), `RECYCLE_BIN_ITEM_NOT_FOUND` (`params.id`), `CONTENT_NOT_FOUND` (`params.path`), `NO_WORKFLOW` |
| 409 | The change fails on the current state | endpoint specific, see the endpoint |
| 500 | Anything unexpected; the cause is only in the log | `INTERNAL_ERROR` |
| 503 | The plugin cannot serve the request until an administrator intervenes | `SCHEMA_NOT_READY` |

**Schema guard:** every endpoint that reads or changes plugin data, except `admin/schema/status` and `admin/schema/install`, first makes sure the database schema is at the version the plugin expects. If it is missing or outdated, the endpoint answers 503 `SCHEMA_NOT_READY` without reading or changing any data, until an administrator installs or updates the schema in Project Tools → Crafter Workflow. A database that cannot be queried is no outdated schema and is answered with 500 `INTERNAL_ERROR`. Once the check has passed it is not repeated until Studio reloads the plugin's classes.

Each failure writes one log line `[crafterwf] <endpoint> failed: status=… code=… site=… requestId=…`, at 500 with the stack trace. It holds no user name, user ID or request values other than the site.

## Persons

Wherever a response names a user, it carries a person object instead of the bare username:

```json
{ "username": "jdoe", "firstName": "Jane", "lastName": "Doe" }
```

First and last name come from Studio at the time of the request, through `cstudioSecurityService.getUserProfile`, which needs no `read_users`, so every caller with access to the project gets them. A response never holds an email address. A username Studio no longer knows, for example of a deleted user, keeps `firstName` and `lastName` as `null` and the response still succeeds. A field whose user is not stored is `null`. Each distinct username is looked up once per list in a response. Filters take the username.

Sorting by a user column sorts by display name across all pages: first and last name, the username when Studio has none, compared ignoring case, the username deciding between equal names. Entries without a user come first ascending and last descending, entries of one user newest first. The `sortBy` values keep naming the column, e.g. `username`.

Workflow and step **definitions** are stored in the site repo as JSON ([WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md)). Admin and board APIs read/write definitions via `WorkflowDefinitionService`; `workflowId` and step `id` values are stable string slugs (for example `editorial`, `backlog`), not DB UUIDs.

## Workflow and WorkflowSteps

### `workflow/board.json`

GET.

Load full kanban view: one **Workflow**, ordered **WorkflowSteps**, and the **WorkflowPackages** per step, plus the caller's Studio roles in the site, which the board compares with each step's `responsibleRoles`.

| Param | Required | Description |
|-------|----------|-------------|
| `workflowId` | No | Workflow definition ID (slug); default workflow from JSON (`isDefault` or lowest `position`) |
| `boardId` | No | Legacy alias for `workflowId` |
| `since` | No | Optional ISO timestamp for conditional refresh |

**Response:**

```json
{
  "workflow": {
    "id": "uuid",
    "name": "News Editorial",
    "position": 0
  },
  "currentUser": {
    "username": "jane",
    "roles": ["author", "reviewer"]
  },
  "workflowSteps": [
    {
      "id": "in-progress",
      "name": "In Review",
      "position": 1.0,
      "color": "blue",
      "responsibleRoles": ["reviewer"],
      "workflowPackages": [
        {
          "id": "package-uuid",
          "title": "Q2 Launch",
          "description": "...",
          "position": 1.0,
          "coverColor": "blue",
          "createdBy": { "username": "author", "firstName": "Alex", "lastName": "Author" },
          "attachmentCount": 3,
          "commentCount": 2
        }
      ]
    }
  ]
}
```

`createdBy` is the creator of the package as a [person](#persons), `null` when none is stored. `currentUser.roles` holds the roles Studio resolves for the caller from their groups and the site's role mapping, every role of the mapping for a system admin. Each step also carries `actionType`, `allowAddPackage`, `contentRule` and `transitionStepIds` as described in [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md).

**Errors:** 404 `WORKFLOW_NOT_FOUND` for an unknown `workflowId`, 404 `NO_WORKFLOW` without `workflowId` when the site has no workflow definition.

## WorkflowPackages

### `workflow-package/create.json`

POST (`create.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `workflowStepId` | Target WorkflowStep, required |
| `title` | Package title, default `New Package` |
| `description` | Optional, default empty |
| `coverColor` | Optional, default `blue` |

**Requires:** site member

Creates the package at the end of the step and runs the step's `actionType` like a move onto the step. Returns the package DTO with the step action fields `removed`, `stepActionError` and `reverted` listed under [`workflow-package/move.json`](#workflow-packagemovejson). A new package whose own step action fails stays on that step (`reverted: false`).

**Errors:** 400 `MISSING_PARAMETER` without `workflowStepId`, 404 `STEP_NOT_FOUND` for a step no workflow of the site has, 409 `ADD_PACKAGE_NOT_ALLOWED` (`params.workflowStepId`) when the step does not allow adding packages.

### `workflow-package/move.json`

POST (`move.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `workflowPackageId` | Package, required |
| `workflowStepId` | Target WorkflowStep of the package's workflow, required |
| `index` | Target position (0-based), default 0, see below |

**Requires:** site member

The move renumbers the whole target step to gap-free multiples of 1000, so `index` always resolves to exactly one order. `index` is the position the package occupies afterwards, counted over the target step **without** the moved package: moving a package from the head of `[a, b, c, d]` with `index = 2` yields `[b, c, a, d]`. A value above the step length or below zero appends. Only the moved package gets a new modification stamp and an audit entry. The source step keeps gaps.

On success, returns the moved package DTO. When the target step defines an **`actionType`** (not `none`), `WorkflowStepActionService` runs **after** the move, followed by the actions of the success steps it leads to (see [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md#step-automated-actions)).

**Responsibility:** moving a package to another step requires one of the `responsibleRoles` of the step it is in, when that step has any. Without one the move is answered with 403 `NOT_RESPONSIBLE_FOR_STEP` before transitions and content rule are checked, the package stays where it is and no audit entry is written. Reordering within a step, the follow-up moves of a step action, the move back after a failed step action and the moves of a content event listener are not checked.

**Errors:** 400 `MISSING_PARAMETER` without `workflowPackageId` or `workflowStepId`, 400 `INVALID_PARAMETER` for an `index` that is no number, 403 `NOT_RESPONSIBLE_FOR_STEP` (`params.workflowStepId` of the current step), 404 `PACKAGE_NOT_FOUND`, 404 `STEP_NOT_FOUND` for a step the package's workflow does not have. A move blocked by transitions or content rule and a failed step action are no error, see the fields below.

**Optional response fields (step action / rules):**

| Field | When set | Meaning |
|-------|----------|---------|
| `removed` | The target step, or a success step the chain of step actions leads to, has `actionType = remove_package` | `true`: the package was deleted, the response holds only `id` and `removed` |
| `stepActionError` | A step action failed or the chain of step actions stopped | `{ "code": "...", "params": { ... } }`, code and params from the table below; the response holds no text about the failure |
| `reverted` | With `stepActionError` | `true` if the package was moved back to the step it came from, `false` if it stayed on the failing step (a new package whose first step action failed) |
| `workflowStepId` | Always, except after a removal | Resulting step id, after a move back the step the package is in now |
| `moveBlocked` | The source step's `transitionStepIds` or the target step's `contentRule` blocked the move | `{ "code": "...", "params": { ... } }`, the move did not occur and the package stays in its step |

A failed step action and a blocked move are no error in the sense of the contract: the response is HTTP 200 with the package, the code only tells the UI which message to show. The UI translates the code like an error code; after a move back it adds the name of the step the package is in now.

| Code | Field | When | `params` |
|------|-------|------|----------|
| `STEP_ACTION_STAGING_DISABLED` | `stepActionError` | The action publishes to staging, which the site has not enabled | `workflowStepId` |
| `STEP_ACTION_NO_CONTENT` | `stepActionError` | The package has no publishable content, i.e. none below `/site/` | `workflowStepId` |
| `STEP_ACTION_PUBLISH_NOT_PERMITTED` | `stepActionError` | Studio refused the publish for lack of permission (`ActionDeniedException`) | `workflowStepId` |
| `STEP_ACTION_PUBLISH_FAILED` | `stepActionError` | Studio failed to publish for another reason | `workflowStepId` |
| `STEP_ACTION_INVALID_SUCCESS_STEP` | `stepActionError` | The publish succeeded, but the configured success step does not exist | `workflowStepId`, `successStepId` |
| `STEP_ACTION_REMOVE_FAILED` | `stepActionError` | Removing the package on a `remove_package` step failed | `workflowStepId` |
| `STEP_ACTION_LOOP` | `stepActionError` | The chain of step actions entered the same step a third time and stopped there | `workflowStepId` |
| `STEP_ACTION_FAILED` | `stepActionError` | The action failed for a reason without a code of its own | `workflowStepId` |
| `MOVE_TRANSITION_NOT_ALLOWED` | `moveBlocked` | The target step is not among the `transitionStepIds` of the package's step | `workflowStepId` (target step) |
| `MOVE_CONTENT_NOT_ALLOWED` | `moveBlocked` | The target step's `contentRule` rejects a content item of the package | `workflowStepId` (target step), `contentPath` |

In `stepActionError`, `workflowStepId` is the step whose action failed; the top-level `workflowStepId` is the step the package is in now. The English failure reason, e.g. Studio's publish error, goes only into the `package_step_action` audit entry; the server log names only the class of Studio's exception.

**Logging:** a move to another step writes audit `package_step_changed` before the step action runs. The step action then writes `package_step_action`, except a successful remove action, which writes `package_removed`. In a chain of step actions each follow-up move to a success step writes `package_step_changed` as well, and a chain stopped at a step entered the third time writes a `package_step_action` failure entry for that step (see [WORKFLOW_DEFINITIONS.md § Step automated actions](./WORKFLOW_DEFINITIONS.md#step-automated-actions)). Moving a package back after a failed action writes no entry of its own. Server logs use `[crafterwf]` prefix when invoking Studio `workflowService` (OOTB `EmailMessageSender` errors without `[crafterwf]` are separate — see [NOTIFICATIONS.md](./NOTIFICATIONS.md#email-delivery)).

### `workflow-package/remove.json`

POST (`remove.post.groovy`) with the JSON body `{ "workflowPackageId": "..." }`.

**Requires:** site member

Deletes the package for good, together with its content references and the comments and notifications on the package. Comments on the attached content and the audit entries stay. Writes the audit entry `package_removed`. Afterwards `workflow-package/get` answers 404 `PACKAGE_NOT_FOUND`.

**Response:** `{ "removed": true, "workflowPackageId": "..." }`

**Errors:** 400 `MISSING_PARAMETER` without `workflowPackageId`, 404 `PACKAGE_NOT_FOUND`.

### `workflow-package/get.json`

GET.

| Param | Description |
|-------|-------------|
| `workflowPackageId` | Package, required |
| `server` | Optional base URL for the preview links in the response |

**Errors:** 400 `MISSING_PARAMETER` without `workflowPackageId`, 404 `PACKAGE_NOT_FOUND` for an unknown package.

**Response:**

```json
{
  "workflowPackage": {
    "id": "package-uuid",
    "workflowId": "...",
    "workflowStepId": "...",
    "title": "Q2 Launch",
    "description": "...",
    "coverColor": "blue"
  },
  "contentRefs": [],
  "comments": []
}
```

### `workflow-package/update-title.json`

POST (`update-title.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `workflowPackageId` | Package, required |
| `title` | New title, required, stored trimmed, at most 512 characters |

**Requires:** site member

An unchanged title changes nothing, any other writes the audit entry `package_modified`.

**Response:** the package with `id`, `workflowId`, `workflowStepId`, `title`, `description`, `coverColor` and `dueOn`.

**Errors:** 400 `MISSING_PARAMETER` without `workflowPackageId` or for a title that is empty or only blanks, 400 `INVALID_PARAMETER` (`params.name = title`) for a title longer than 512 characters, 404 `PACKAGE_NOT_FOUND`.

### `workflow-package/update-description.json`

POST (`update-description.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `workflowPackageId` | Package, required |
| `description` | New description, stored trimmed, at most 10,000 characters; the field is required, `""` or `null` clears the description |

**Requires:** site member

An unchanged description changes nothing, any other writes the audit entry `package_modified`.

**Response:** the package as for [`workflow-package/update-title.json`](#workflow-packageupdate-titlejson).

**Errors:** 400 `MISSING_PARAMETER` without `workflowPackageId` or without the field `description`, 400 `INVALID_PARAMETER` (`params.name = description`) for a description longer than 10,000 characters, 404 `PACKAGE_NOT_FOUND`.

### `workflow-package/update-due-on.json`

POST (`update-due-on.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `workflowPackageId` | Package, required |
| `dueOn` | New due date, `yyyy-MM-dd` or an ISO timestamp from minutes on, a value without zone read as UTC; the field is required, `null` or `""` clears the due date |

**Requires:** site member

Writes the audit entry `package_modified`.

**Response:** the package as for [`workflow-package/update-title.json`](#workflow-packageupdate-titlejson), `dueOn` as ISO timestamp in UTC with `Z` or `null`.

**Errors:** 400 `MISSING_PARAMETER` without `workflowPackageId` or without the field `dueOn`, 400 `INVALID_PARAMETER` (`params.name = dueOn`) for a value in none of the formats, 404 `PACKAGE_NOT_FOUND`.

## Attachments

### `workflow-package/details.json`

GET.

| Param | Description |
|-------|-------------|
| `workflowPackageId` | Package, required |
| `server` | Optional base URL of Studio for the preview links, without it `url` is the plain content path |

**Requires:** site member

**Response:** `{ "attachments": [{ "id": "...", "name": "...", "url": "..." }] }` in the package's order. `id` is the content reference used by [`workflow-package/remove-attachment.json`](#workflow-packageremove-attachmentjson).

**Errors:** 400 `MISSING_PARAMETER` without `workflowPackageId`, 404 `PACKAGE_NOT_FOUND`.

### `workflow-package/attach-content.json`

POST (`attach-content.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `workflowPackageId` | Package, required |
| `contentPath` | Crafter content path, required |
| `displayName` | Optional display name, derived from the path when blank |
| `server` | Optional base URL of Studio for the preview link in the response |

**Requires:** site member

Writes the audit entry `package_modified`. Content that is already attached to the package is not attached again: the existing attachment is returned unchanged and no audit entry is written.

**Response:** the attachment as listed by [`workflow-package/details.json`](#workflow-packagedetailsjson).

**Errors:** 400 `MISSING_PARAMETER` without `workflowPackageId` or `contentPath`, 404 `PACKAGE_NOT_FOUND`.

### `workflow-package/remove-attachment.json`

POST (`remove-attachment.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `workflowPackageId` | Package, required |
| `attachmentId` | Content reference of this package, required |

**Requires:** site member

Detaches the content from the package and writes the audit entry `package_modified` with its display name.

**Response:** `{ "removed": true, "attachmentId": "..." }`

**Errors:** 400 `MISSING_PARAMETER` without `workflowPackageId` or `attachmentId`, 404 `PACKAGE_NOT_FOUND`, 404 `ATTACHMENT_NOT_FOUND` (`params.attachmentId`) when the package has no such attachment, also when it belongs to another package. Then nothing is deleted and no audit entry is written.

## Comments

### `comment/list.json`

GET.

| Param | Description |
|-------|-------------|
| `targetType` | `workflow_package` \| `content`, required |
| `targetId` | Package UUID or content path, required |
| `includeResolved` | `true` \| `false` (default: true) |
| `includeArchived` | `true` \| `false` (default: false) |

**Requires:** site member

**Response:** `{ "comments": [...] }`, oldest first. Each comment holds `id`, `targetType`, `targetId`, `body`, `authorId`, `author` (a [person](#persons)), `workflowStepId`, `workflowStepName`, `createdOn`, `resolved`, `resolvedOn`, `archived` and `archivedOn`.

**Errors:** 400 `MISSING_PARAMETER` without `targetType` or `targetId`, 400 `INVALID_PARAMETER` (`params.name = targetType`) for any other target type, 404 `PACKAGE_NOT_FOUND` when the target is a package the site does not have.

### `comment/create.json`

POST (`create.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `targetType` | `workflow_package` \| `content`, required |
| `targetId` | Package UUID or content path, required |
| `body` | Comment text, required, stored trimmed |
| `mentionedUserIds` | Optional list of Studio user IDs to notify, each a positive whole number |

Sets `workflow_step_id` from the package’s current step when `targetType=workflow_package`. Besides the listed IDs, every `@username` in the text is notified; the author never is. **Requires:** site member

**Response:** the stored comment, fields as in [`comment/list.json`](#commentlistjson).

**Errors:** 400 `MISSING_PARAMETER` without `targetType` or `targetId` or for a text that is empty or only blanks, 400 `INVALID_PARAMETER` for an unknown `targetType` or a `mentionedUserIds` that is no list of positive whole numbers, 404 `PACKAGE_NOT_FOUND` when the target is a package the site does not have.

### `comment/resolve.json`

POST (`resolve.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `commentId` | Comment UUID, required |
| `resolved` | `true` to resolve, `false` to reopen, required as JSON boolean |

**Requires:** site member

**Response:** the changed comment.

**Errors:** 400 `MISSING_PARAMETER` without `commentId` or `resolved`, 400 `INVALID_PARAMETER` for a `resolved` that is no boolean, 404 `COMMENT_NOT_FOUND` (`params.commentId`) when the site has no such comment.

### `comment/archive.json`

POST (`archive.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `commentId` | Comment UUID, required |
| `archived` | `true` to archive, `false` to restore, required as JSON boolean |

Archived comments are hidden from default lists and board comment counts.

**Requires:** site member

**Response:** the changed comment.

**Errors:** 400 `MISSING_PARAMETER` without `commentId` or `archived`, 400 `INVALID_PARAMETER` for an `archived` that is no boolean, 404 `COMMENT_NOT_FOUND` (`params.commentId`) when the site has no such comment.

### `workflow-package/packages-by-content.json`

GET.

Lists the comments of a content item together with every package that holds it and the comments of those packages, for the preview toolbar and the comments panel.

| Param | Description |
|-------|-------------|
| `contentPath` | Content path, required |
| `includeResolved` | `true` \| `false` (default: true) |
| `includeArchived` | `true` \| `false` (default: false) |

**Requires:** site member

**Response:**

```json
{
  "contentPath": "/site/website/index.xml",
  "contentComments": [],
  "packages": [
    {
      "workflowPackageId": "package-uuid",
      "workflowId": "editorial",
      "title": "Q2 Launch",
      "coverColor": "blue",
      "workflowStepId": "review",
      "dueOn": null,
      "comments": []
    }
  ]
}
```

**Errors:** 400 `MISSING_PARAMETER` without `contentPath`.

## Notifications

See [NOTIFICATIONS.md](./NOTIFICATIONS.md).

### `notification/list.json`

GET. Reading the list changes nothing, unread notifications stay unread until [`notification/mark-read.json`](#notificationmark-readjson) marks them.

| Param | Description |
|-------|-------------|
| `unreadOnly` | `true` \| `false` (default: false) |
| `includeResolved` | `true` \| `false` (default: true) |
| `includeArchived` | `true` \| `false` (default: false) |

**Requires:** site member

**Response:** `{ "notifications": [...] }` of the current user, newest first. Each notification holds `id`, `siteId`, `userId`, `title`, `message`, `targetType`, `targetId`, `read`, `resolved`, `archived`, `createdOn` and `modifiedOn`, a package target also `targetTitle` and `targetWorkflowId`, a content target `targetTitle`.

### `notification/unread-count.json`

GET.

**Requires:** site member

**Response:** `{ "unreadCount": 3 }`, the current user's unread notifications that are not archived, for the toolbar badge.

### `notification/mark-read.json`

POST (`mark-read.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `notificationIds` | List of notification UUIDs of the current user, required, not empty, each a non-blank text; duplicates are marked once |

Marks all listed notifications as read or none: an ID that is no notification of the current user fails the call before anything changes. **Requires:** site member

**Response:** `{ "unreadCount": 0 }`, the remaining count as in [`notification/unread-count.json`](#notificationunread-countjson).

**Errors:** 400 `MISSING_PARAMETER` (`params.name = notificationIds`) without the list or for an empty one, 400 `INVALID_PARAMETER` when it is no list or an entry is blank or no text, 404 `NOTIFICATION_NOT_FOUND` (`params.notificationId`) for the first ID that is unknown or belongs to another user.

### `notification/resolve.json`

POST (`resolve.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `notificationId` | Notification UUID, required |
| `resolved` | `true` to resolve, `false` to reopen, required as JSON boolean |

**Requires:** site member

**Response:** the changed notification, fields as in [`notification/list.json`](#notificationlistjson).

**Errors:** 400 `MISSING_PARAMETER` without `notificationId` or `resolved`, 400 `INVALID_PARAMETER` for a `resolved` that is no boolean, 404 `NOTIFICATION_NOT_FOUND` (`params.notificationId`) when the current user has no such notification; another user's notification counts as unknown.

### `notification/archive.json`

POST (`archive.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `notificationId` | Notification UUID, required |
| `archived` | `true` to archive, `false` to restore, required as JSON boolean |

Archived notifications are hidden from default lists and the unread count.

**Requires:** site member

**Response:** the changed notification.

**Errors:** 400 `MISSING_PARAMETER` without `notificationId` or `archived`, 400 `INVALID_PARAMETER` for an `archived` that is no boolean, 404 `NOTIFICATION_NOT_FOUND` (`params.notificationId`) when the current user has no such notification; another user's notification counts as unknown.

### `notification/preferences/get.json`

GET.

**Requires:** site member

**Response:** `{ siteId, userId, deliveryMode, summaryTime, emailEnabled, modifiedOn }` of the current user for the site, defaults (`immediate`, emails enabled) when none are saved.

### `notification/preferences/save.json`

POST (`save.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `deliveryMode` | `immediate` \| `daily_summary`, optional (default: `immediate`) |
| `summaryTime` | Optional digest time, stored as text without check |
| `emailEnabled` | `true` \| `false`, required as JSON boolean |

**Requires:** site member

**Response:** the saved preferences, same shape as [`notification/preferences/get.json`](#notificationpreferencesgetjson).

**Errors:** 400 `MISSING_PARAMETER` without `emailEnabled`, 400 `INVALID_PARAMETER` for an `emailEnabled` that is no boolean or a `deliveryMode` other than `immediate` and `daily_summary`.

## Audit log

See [AUDIT_LOG.md](./AUDIT_LOG.md).

### `audit/list.json`

GET.

| Param | Description |
|-------|-------------|
| `username` | Filter by username |
| `operation` | Exact operation, one of the [operations](./AUDIT_LOG.md#operations-current), e.g. `package_created` |
| `targetType` | `package` \| `workflow` \| `content` |
| `targetId` | Exact target ID |
| `q` | Search note, username, target_id, operation |
| `from`, `to` | Inclusive date range; `yyyy-MM-dd` or an ISO timestamp from minutes on, values without a zone read as UTC; a date alone means midnight UTC, so `to=2026-12-20` excludes that day |
| `page` | 1-based page, at least 1 (default: 1) |
| `pageSize` | Entries per page, 1 to 200 (default: 50) |
| `sortBy` | `createdOn` (default), `username`, `operation`, `note`; `username` sorts by [display name](#persons) |
| `sortOrder` | `asc` \| `desc` (default: `desc`) |

Values are compared exactly, e.g. `PACKAGE_CREATED` is no valid `operation`.

**Response:** `{ entries, total, page, pageSize, totalPages, hasNextPage, hasPreviousPage }`, each entry with `id`, `siteId`, `userId`, `user` (a [person](#persons)), `operation`, `targetType`, `targetId`, `note` and `createdOn`.

**Errors:** 400 `INVALID_PARAMETER` (`params.name`) for a value outside the ones above or a `from` or `to` in another format, 503 `SCHEMA_NOT_READY`.

## Administration

### `admin/schema/status.json`

GET. Reports the state of the schema without changing it and works without schema.

**Response:** `{ installed, upToDate, version, latestVersion, schemaName }`

| Field | Description |
|-------|-------------|
| `installed` | `true` once the schema and its version table exist |
| `upToDate` | `true` when no migration is pending; only then do the other endpoints serve requests |
| `version` | Highest applied migration, `0` without schema |
| `latestVersion` | Migration the installed plugin expects |
| `schemaName` | `crafter-workflow` |

**Errors:** 500 `INTERNAL_ERROR` when the status cannot be read.

### `admin/schema/install.post.json`

POST (`install.post.groovy`) with an empty JSON body `{}`. The only call that creates or migrates the schema: it creates a missing schema, migrates an outdated one and leaves an up-to-date one unchanged.

**Response:** the schema status as `admin/schema/status.json` returns it.

**Errors:** 409 `SCHEMA_PRIVILEGES_MISSING` when Studio's database user lacks the privileges on the schema (see [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)), 409 `SCHEMA_MIGRATION_LOCKED` when another call keeps holding the migration lock.

### `admin/workflow/list.json`

GET.

**Response:** `{ workflows }`, each `{ id, name, position, isDefault, stepCount, packageCount }`, sorted by `position`.

**Errors:** 503 `SCHEMA_NOT_READY`.

### `admin/workflow/get.json`

GET.

| Param | Required | Description |
|-------|----------|-------------|
| `workflowId` | Yes | Workflow definition ID |

**Response:** `{ workflow, steps, createListeners, editListeners }`, each step with the fields listed under [`admin/workflow/save.post.json`](#adminworkflowsavepostjson).

**Errors:** 400 `MISSING_PARAMETER` without `workflowId`, 404 `WORKFLOW_NOT_FOUND`.

### `admin/workflow/create.json`

POST (`create.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `name` | Workflow name, optional; a missing or blank name becomes `Workflow` |
| `withDefaultSteps` | `true` to provision Backlog / In Progress / Done, optional JSON boolean (default: `true`) |

**Response:** the new workflow as `admin/workflow/get.json` returns it.

**Errors:** 400 `INVALID_PARAMETER` for a `withDefaultSteps` that is no boolean or a `name` that is no text, 503 `SCHEMA_NOT_READY`.

### `admin/workflow/save.post.json`

POST with the JSON body `{ workflowId, workflow, steps, createListeners, editListeners }`, `siteId` in the query. The listeners may also come inside `workflow`, the root fields win.

**`workflow` fields (root):** `id`, `name`, `position`, `isDefault`, `createListeners`, `editListeners`.

**Each `steps[]` entry:** `id`, `name`, `position`, `color`, `allowAddPackage`, **`actionType`** (`none` \| `publish_staging` \| `publish_live` \| `remove_package`), **`actionSuccessStepId`** (publish actions only), `transitionStepIds`, **`responsibleRoles`** (list of Studio role names, trimmed and deduplicated on save), `contentRule`. A sent `roleRule` is dropped.

See [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md) for field semantics.

**Normalization:** inside `workflow`, `steps` and the listeners, text values such as names, step ids, `actionSuccessStepId`, `transitionStepIds` and the listener fields are read as their text and trimmed, `color` is read as its text without trimming, so a number is stored as a string. Only `workflowId` is read as a request field and takes only a JSON string.

**Response:** the saved workflow as `admin/workflow/get.json` returns it.

**Errors:** 400 `MISSING_PARAMETER` without `workflowId`, 400 `INVALID_PARAMETER` with `params.name = steps` when `steps` is missing, empty or no list, a step has no name or its `responsibleRoles` is no list, 404 `WORKFLOW_NOT_FOUND`. A rejected save leaves the definition unchanged.

### `admin/site-roles/list.json`

GET.

**Response:** `{ "roles": ["admin", "author", "developer", "publisher", "reviewer"] }`, every role the site's role mapping assigns to a group, each once and sorted. The workflow editor offers them as responsible roles of a step.

**Errors:** none of its own, a missing `siteId` is answered by Studio as described above.

### `admin/publishing/targets.json`

GET.

**Response:** `{ stagingEnabled, targets, live, staging }`, the environment names for the site (used by the workflow editor). `targets` lists `live` first and `staging` when there is one.

**Errors:** 503 `SCHEMA_NOT_READY`.

### `admin/workflow/delete.json`

POST (`delete.post.groovy`) with the JSON body `{ "workflowId": "..." }`.

Deletes a workflow definition that holds no packages. **Response:** `{ "deleted": true, "workflowId": "..." }`

**Errors:** 400 `MISSING_PARAMETER` without `workflowId`, 404 `WORKFLOW_NOT_FOUND`, 409 `WORKFLOW_HAS_PACKAGES` with the number of packages in `params.packageCount`.

### `workflow-bypass/check.json`

GET.

| Param | Required | Description |
|-------|----------|-------------|
| `contentPaths` | Yes | Content store paths, repeated or comma-separated |
| `action` | No | `publish` (default) \| `request_publish` \| `reject`, case insensitive |

Returns `{ action, blocked, violations[] }`. `blocked` is true as soon as content is in a package of a workflow with a publish step: for `request_publish` on every step, for `publish` and `reject` off a publish step. Each violation carries `contentPath`, `packageId`, `packageTitle`, `workflowName` and `currentStepName`, at most one per package.

**Errors:** 400 `MISSING_PARAMETER` with `params.name = contentPaths` when no path is given, 400 `INVALID_PARAMETER` with `params.name = action` for an unknown action, 503 `SCHEMA_NOT_READY`.

## Service layer (internal)

```mermaid
flowchart TB
    REST[REST scripts] --> CTX[WorkflowContext]
    CTX --> SB[StudioBeans]
    SB --> SPRING[Studio Spring beans]
    CTX --> BS[WorkflowBoardService]
    CTX --> PS[WorkflowPackageService]
    CTX --> CS[CommentService]
    CTX --> NS[NotificationService]
    CTX --> ALS[AuditLogService]
    CTX --> ADM[WorkflowAdminService]
    CTX --> CES[WorkflowContentEventService]
    CTX --> WBS[WorkflowBypassService]
    CTX --> SUS[StudioUserSupport]
    BS --> DAO[DAO layer]
    PS --> DAO
    CS --> DAO
    NS --> DAO
    ALS --> DAO
    ADM --> DAO
    DAO --> DB[(crafter-workflow)]
```

See [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md) for the full implementation stack.

## Recycle bin

See [RECYCLE_BIN.md](./RECYCLE_BIN.md). Every endpoint except `can-access` requires recycle bin access: on `/recyclebin`, any permission named `write` or ending in `_write` or `_delete`, from Studio's site and global permission mappings, without an admin exception in the plugin. A user without it is answered with 403 `RECYCLE_BIN_ACCESS_DENIED`. Delete on a path below means any permission named `delete` or ending in `_write` or `_delete`. A recycle bin entry is called item below, its fields are `id`, `siteId`, `binPath`, `internalName`, `originalPath`, `originalLastModifier`, `originalModifiedOn`, `originalCreatedOn`, `originalCreatedBy`, `originalSandboxState`, `state` (`binned` \| `restored` \| `purged`), `binnedOn`, `binnedByUserId`, `binnedBy`, `restoredOn`, `restoredByUserId`, `restoredBy`, `purgedOn`, `purgedByUserId` and `purgedBy`. `originalLastModifier`, `originalCreatedBy`, `binnedBy`, `restoredBy` and `purgedBy` are [persons](#persons).

### `recycle-bin/can-access.json`

GET.

**Requires:** site member

**Response:** `{ "allowed": true }`, whether the current user may use the recycle bin. Answered as result rather than 403, because the UI decides with it whether to offer the recycle bin.

### `recycle-bin/list.json`

GET.

| Param | Description |
|-------|-------------|
| `state` | `binned` \| `restored` \| `purged` (default: `binned`) |
| `page` | 1-based page, at least 1 (default: 1) |
| `pageSize` | Items per page, 1 to 100 (default: 10) |
| `sortBy` | `binnedOn` (default), `internalName`, `originalPath`, `originalModifiedOn`, `originalCreatedOn`, `originalLastModifier`, `binnedByUsername`; the last two sort by [display name](#persons) |
| `sortOrder` | `asc` \| `desc` (default: `desc`) |
| `q` | Optional keyword; matches name, paths, users, sandbox state, and date strings |

Values are compared exactly, e.g. `BINNED` is no valid `state`.

**Response:** `{ items, total, page, pageSize, totalPages }`

**Errors:** 400 `INVALID_PARAMETER` (`params.name`) for a value outside the ones above, 403 `RECYCLE_BIN_ACCESS_DENIED`.

### `recycle-bin/check-restore.json`

GET.

| Param | Description |
|-------|-------------|
| `id` | Item id, required |

**Response:** `{ collision, originalPath, existingPath }`; `collision` is true when content now exists at `originalPath`, `existingPath` is then that path, otherwise `null`.

**Errors:** 400 `MISSING_PARAMETER` without `id`, 403 `RECYCLE_BIN_ACCESS_DENIED`, 404 `RECYCLE_BIN_ITEM_NOT_FOUND` (`params.id`), 409 `RECYCLE_BIN_ITEM_NOT_BINNED` (`params.id`, `params.state`) for an item already restored or purged.

### `recycle-bin/bin.json`

POST (`bin.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `paths` | List of sandbox paths, required, not empty, each a non-blank text; a missing leading slash is added, duplicates are binned once |

Moves each path on its own, a failing path does not stop the others. **Requires:** recycle bin access and Delete on each path

**Response:** `{ items, errors }`, the binned items and one entry `{ path, code, params }` per path that failed while others were binned, with the codes listed below or `INTERNAL_ERROR`. `errors` is empty when every path was binned.

**Errors:** 400 `MISSING_PARAMETER` (`params.name = paths`) without the list or for an empty one, 400 `INVALID_PARAMETER` when it is no list or an entry is blank or no text, 403 `RECYCLE_BIN_ACCESS_DENIED`. When every path fails, the endpoint answers with the failure of the first path: 403 `RECYCLE_BIN_CONTENT_DENIED` (`params.path`) without Delete on it, 404 `CONTENT_NOT_FOUND` (`params.path`) when no content exists there, 409 `RECYCLE_BIN_ALREADY_BINNED` (`params.path`) for a path inside `/recyclebin` or one that is already binned, 500 `INTERNAL_ERROR` when Studio fails to move it.

### `recycle-bin/restore.json`

POST (`restore.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `id` | Item id, required |
| `confirmCollision` | `true` to restore although content now exists at the original path, optional JSON boolean (default: `false`) |

**Response:** `{ item }` with `state: 'restored'`.

**Errors:** 400 `MISSING_PARAMETER` without `id`, 400 `INVALID_PARAMETER` for a `confirmCollision` that is no boolean, 403 `RECYCLE_BIN_ACCESS_DENIED`, 404 `RECYCLE_BIN_ITEM_NOT_FOUND` (`params.id`), 409 `RECYCLE_BIN_ITEM_NOT_BINNED` (`params.id`, `params.state`), 409 `RESTORE_PATH_TAKEN` (`params.originalPath`) when content exists at the original path and `confirmCollision` is not true, 409 `BINNED_CONTENT_MISSING` (`params.id`) when the binned content no longer exists.

### `recycle-bin/purge.json`

POST (`purge.post.groovy`) with a JSON body:

| Field | Description |
|-------|-------------|
| `id` | Item id, required |

Permanently deletes sandbox content at `binPath` and records `purgedOn` / `purgedBy*`. **Requires:** recycle bin access and Delete on `binPath`

**Response:** `{ item }` with `state: 'purged'`.

**Errors:** 400 `MISSING_PARAMETER` without `id`, 403 `RECYCLE_BIN_ACCESS_DENIED`, 403 `RECYCLE_BIN_CONTENT_DENIED` (`params.path` = `binPath`), 404 `RECYCLE_BIN_ITEM_NOT_FOUND` (`params.id`), 409 `RECYCLE_BIN_ITEM_NOT_BINNED` (`params.id`, `params.state`).

## Deferred endpoints

These may be added later:

- `admin/roles/*` — per-workflow WorkflowRole

## Superseded by this spec

| Old (removed) | New |
|----------------------|-----|
| `board/lists.json` | `workflow/board.json` |
| `card/*` | `workflow-package/*` |
| Trello webhooks / hook console | Removed |
