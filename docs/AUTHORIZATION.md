# Authorization

Access control uses **Crafter Studio site roles and content permissions only**. The plugin does **not** store workflow capabilities in the database or modify `permissions.xml`.

Per-workflow role tables (`WorkflowRole`, etc.) are **deferred** — see [CANONICAL_MODEL.md](./CANONICAL_MODEL.md).

## Separation of concerns

```mermaid
flowchart TB
    subgraph Studio["Crafter Studio — not modified"]
        ID[User identity]
        SM[Site membership]
        CP[Content permissions]
    end

    subgraph Plugin["Plugin — crafter-workflow schema"]
        WD[Workflow data]
        PKG[Packages, comments]
    end

    REST[Plugin REST] --> Studio
    REST --> Plugin
```

| Layer | Source | Plugin modifies? |
|-------|--------|------------------|
| User identity | Studio user account | No |
| Site membership | Studio groups → role mappings | No |
| Content/repo permissions | `permission-mappings-config.xml` | **No** |
| Workflow plugin data | `` `crafter-workflow` `` | **Yes** (workflows, packages, comments — not permissions) |

## Current phase: Studio roles only

Every REST call:

1. Requires an authenticated Studio session
2. Validates `siteId` matches the active site
3. Ensures the user has access to that site (standard Studio site membership)

### Operation tiers (logical)

| Tier | Operations | Suggested gate (implementation TBD) |
|------|------------|-------------------------------------|
| **Read** | Open board, view packages, list comments | Any site member |
| **Operate** | Create/move/remove packages, attach content, add/resolve comments | Any site member with content access; moving a package out of a step with responsible roles needs one of them |
| **Administer** | Create/rename/delete/reorder WorkflowSteps, edit workflow metadata | Site `admin` (or `developer`) |

## Step responsibility

A workflow step may name Studio roles of the site as `responsibleRoles` ([WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md#responsible-roles)). Only users having one of them may move a package out of that step into another one, the server answers others with 403 `NOT_RESPONSIBLE_FOR_STEP`. A step without responsible roles leaves moving on to every site member.

A user's roles are resolved as Studio does it for the site: from the user's groups through the site's role mapping (`role-mappings-config.xml`). Members of `system_admin` have every role of the mapping and are therefore responsible for every step that names any role of it. No role is exempt beyond that, a site `admin` is only responsible for steps that name `admin`. Groups are not compared directly, a group counts only through the roles the mapping assigns to it.

The plugin reads the role mapping, it does not change it.

## What we avoid

| Approach | Why not |
|----------|---------|
| Workflow permissions in `permission-mappings-config.xml` | Cannot modify site config |
| Capabilities in git site files | Not per-workflow |
| Storing Crafter `availableActionsMap` in plugin DB | Must stay live from Studio |

## Future: per-workflow capabilities

A later phase may introduce `WorkflowRole` (Studio role → capability flags per workflow). Not in scope now.

## Related documents

- [CANONICAL_MODEL.md](./CANONICAL_MODEL.md) — deferred entities
- [API_CONTRACT.md](./API_CONTRACT.md) — endpoints
