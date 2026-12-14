# Workflow bypass guard (FB-014)

UI enforcement when authors use **stock Crafter Studio** to publish, submit (request publish), or reject content that is in an active workflow package. Publishing and approval run through the board, so submitting to Studio's own workflow is always intercepted, and publishing or rejecting is intercepted unless the package is on a publish step.

Does **not** block Studio APIs server-side — behavior is controlled in the Preview UI.

## When the guard applies

All must be true:

1. Content path is attached to an **active** workflow package.
2. The workflow definition has at least one **publish step**: a step with `actionType` `publish_staging` or `publish_live`. Archive steps do not count.
3. The user opens one of these Studio actions (not a step action triggered by moving the package):
   - **Submit** (request publish): intercepted on **every** step, including publish steps.
   - **Publish** or **Reject**: intercepted only when the package’s **current step is not** a publish step.

The guard classifies Studio’s publish dialog as a submission when Studio opens it as a request, or when the user lacks the publish permission on at least one of its items (`availableActionsMap.publish`). Studio then submits instead of publishing. The **Request approval** checkbox in the dialog is not detected.

**Correct path:** move the package into the publish step, which publishes through the step action (`package_step_action` audit). A package that stays on a publish step without a success step may be published again from Studio.

## User experience

1. Studio opens the publish, submit or reject dialog.
2. The guard closes it and shows a dialog titled **Publishing not possible**, **Submitting not possible** or **Rejecting not possible**, listing package, workflow, current step and content path. There is no continue option.
3. User closes the dialog; the Studio action is cancelled.
4. For publish or reject, move the package to a publish step, then publish/reject from Studio or via the step action. A submission is never possible: publishing runs through the board.

The guard cannot be switched off or bypassed per workflow, and the dialog text is fixed by the plugin.

## API

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `workflow-bypass/check.json` | GET | `contentPaths` (comma-separated), `action` (`publish` \| `request_publish` \| `reject`); returns `{ action, blocked, violations[] }` |

## UI mounting

The headless Studio hook mounts **once** when the plugin bundle loads (`mountWorkflowStudioHooks()` in `index.tsx`):

| Component | Role |
|-----------|------|
| `WorkflowBypassGuard` | Watches Studio Redux publish/reject dialogs via `store.subscribe()` |

It runs inside a hidden `CrafterCMSNextBridge` container (no extra toolbar UI). The legacy widget id `org.rd.plugin.crafterwf.workflowBypassGuard` (`WorkflowBypassGuardHost`) remains registered for site `ui.xml` compatibility but renders nothing — hooks are global, not per-toolbar.

Intercept flow: close Studio dialog immediately → check API → blocking dialog if there is a violation, otherwise reopen the Studio dialog unchanged.

**Path handling:** the guard sends raw sandbox paths (`/site/...`) to `workflow-bypass/check.json`. The server expands path variants in `WorkflowPackageAttachmentDao.findPackagesByContentPath` — the client does not duplicate variants.

**Valid paths only:** only `/site/...` and `/static-assets/...` paths from publish dialog items (`path`, `localId`) or preview guest path are checked — numeric ids and bare URLs are ignored.

## Related documents

- [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md) — step `actionType`
- [FUNCTIONAL_SPEC.md](./FUNCTIONAL_SPEC.md)
