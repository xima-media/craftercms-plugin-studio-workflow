# Extensions

Cross-cutting features beyond the core workflow aggregate.

## Implemented

| Feature | Document | Status |
|---------|----------|--------|
| **Comments** | [COMMENTS.md](./COMMENTS.md) | ✅ Package + content targets; independent of workflow |
| **Notifications (in-app)** | [NOTIFICATIONS.md](./NOTIFICATIONS.md) | ✅ Bell widget, panel, @mention trigger |
| **Immediate email** | [NOTIFICATIONS.md](./NOTIFICATIONS.md) | ✅ `email_enabled` + `immediate` via direct SMTP |
| **Audit log** | [AUDIT_LOG.md](./AUDIT_LOG.md) | ✅ Package events; Project Tools tab |
| **Step rules** | [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md) | ✅ JSON `responsibleRoles` / `contentRule`; enforced on move |
| **Step publish actions** | [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md) | ✅ `actionType` on steps; runs on package move |
| **Content event listeners** | [WORKFLOW_DEFINITIONS.md](./WORKFLOW_DEFINITIONS.md) | ✅ `createListeners` / `editListeners` in workflow JSON; server enrollment on content save |
| **Workflow bypass guard** | [WORKFLOW_BYPASS_GUARD.md](./WORKFLOW_BYPASS_GUARD.md) | ✅ Blocks Studio submit on any step and publish/reject outside publish steps |
| **Recycle bin** | [RECYCLE_BIN.md](./RECYCLE_BIN.md) | ✅ Soft-delete to `/recyclebin/{uuid}/…`; toolbar + restore |

```mermaid
flowchart TB
    subgraph Implemented["Implemented"]
        CM[Comments]
        N[Notifications in-app]
        IE[Immediate email]
        A[Audit log]
        SR[Step rules JSON]
        SA[Step publish actions]
        EL[Content event listeners]
        BG[Workflow bypass guard]
        RB[Recycle bin]
    end

    subgraph Deferred["Deferred"]
        E[Daily email digest]
        H[Groovy hooks]
        WR[WorkflowRole DB]
    end

    CORE[Core workflow model] --> CM
    CORE --> N
    N --> IE
    CORE --> A
    CORE --> EL
    CORE --> BG
    CORE --> RB
    N -.-> E
    CORE -.-> H
    CORE -.-> WR
```

## Deferred

| Feature | Description |
|---------|-------------|
| **Daily email digest** | Scheduled `daily_summary` delivery job not yet implemented (`email_enabled` + immediate send ✅ via direct SMTP) |
| **Groovy hooks** | Post-commit `package.moved` / `package.modified` scripts (not implemented) |
| **WorkflowRole (DB)** | Per-workflow Studio role → capabilities tables (step `responsibleRoles` in JSON is implemented) |

## Related documents

- [CANONICAL_MODEL.md](./CANONICAL_MODEL.md)
- [COMMENTS.md](./COMMENTS.md)
- [NOTIFICATIONS.md](./NOTIFICATIONS.md)
- [AUDIT_LOG.md](./AUDIT_LOG.md)
- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
