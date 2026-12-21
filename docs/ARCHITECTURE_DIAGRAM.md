# Architecture Diagrams

Visual reference for the Crafter Workflow plugin. All diagrams use [Mermaid](https://mermaid.js.org/).

## Implementation stack

```mermaid
flowchart TB
    subgraph StudioUI["CrafterCMS Studio UI"]
        BOARD[Board dialog]
        PT[Project Tools]
        NB[Notifications bell]
        CC[Content comments]
    end

    subgraph PluginREST["Plugin REST — authoring/scripts/rest/.../crafterwf/"]
        R1[workflow/*]
        R2[workflow-package/*]
        R3[comment/*]
        R4[notification/*]
        R6[audit/*]
        R7[admin/*]
    end

    subgraph Services["Service layer — WorkflowContext"]
        CTX[WorkflowContext]
        SB[StudioBeans]
        WDS[WorkflowDefinitionService]
        BS[WorkflowBoardService]
        PS[WorkflowPackageService]
        CS[CommentService]
        NS[NotificationService]
        ALS[AuditLogService]
        ADM[WorkflowAdminService]
        SRS[StepRuleService]
        SAS[WorkflowStepActionService]
        SUS[StudioUserSupport]
        RBS[RecycleBinService]
    end

    subgraph Repo["Site sandbox"]
        DEF["/config/studio/workflow/definitions/*.workflow.json"]
    end

    subgraph DAO["DAO layer"]
        PD[WorkflowPackageDao]
        AD[WorkflowPackageAttachmentDao]
        CD[CommentDao]
        ND[NotificationDao]
        ALD[AuditLogDao]
    end

    subgraph DB["MariaDB crafter-workflow"]
        SCHEMA[(wf_* runtime tables)]
    end

    subgraph StudioSpring["Studio Spring beans"]
        BEANS[dataSource, content, configuration, security, user, publish, workflow and mail services]
        SEC[cstudioSecurityService]
    end

    StudioUI --> PluginREST
    PluginREST --> CTX
    CTX --> SB
    SB --> BEANS
    CTX --> BS & PS & CS & NS & ALS & ADM & WDS & SUS & RBS
    PS --> SRS & SAS
    WDS --> DEF
    BS --> WDS & PD
    PS --> PD & AD & CS & ALS & WDS
    SAS --> WDS & AD & ALS
    CS --> CD & NS & WDS
    ADM --> WDS & PD
    NS --> ND & PD
    ALS --> ALD
    BS & ALS & CS & RBS --> SUS
    SUS --> SEC
    DAO --> SCHEMA
```

`WorkflowPackageService` depends on `WorkflowStepActionService`, never the other way round. The step action only runs the action and returns a `StepActionOutcome`, the package service moves or removes the package.

### Lifetime of `WorkflowContext`

`WorkflowContext` is built once, on the first call of `create` or `createForSchemaSetup`, and then shared by every REST request and content lifecycle event of the site. Its services hold no state per request, the signed-in user is read on each call. Building it opens no database connection, so it also works before the schema is installed. A build that fails is not kept, the next call tries again.

Every call of `create` goes through the schema check, which remembers only a positive result (see [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)), so an outdated schema keeps answering 503 `SCHEMA_NOT_READY` and a migration takes effect with the next request, without a restart. `createForSchemaSetup` skips the check.

The shared instance lives in a static field of the class. REST scripts and the lifecycle bridge both load the class through the site's Groovy script engine. Reloading that engine, as `update.sh` does, loads the class anew with an empty field, so the next call builds the services from the new code. The old instance stays with the old classes and is no longer reached.

## Step action chain

```mermaid
flowchart TD
    MOVE[movePackage / createPackage: package enters step] --> COUNT{Step entered a third time in this move?}
    COUNT -->|yes| STOP[Record failure, action does not run]
    COUNT -->|no| RUN[WorkflowStepActionService.runEnteredStepAction]
    RUN -->|NONE| DONE[Package stays]
    RUN -->|ADVANCE| NEXT[Move to success step, audit package_step_changed]
    NEXT --> COUNT
    RUN -->|REMOVE| REMOVE[removePackage]
    REMOVE -->|fails| FAIL
    RUN -->|FAILED| FAIL[Record failure unless already recorded]
    STOP --> BACK[Move back to the step it came from, if any, no audit entry]
    FAIL --> BACK
```

## Studio widgets

```mermaid
flowchart LR
    subgraph Widgets["de.xima.craftercms.plugin.crafterwf widgets"]
        B1[openBoardButton]
        B2[board]
        B3[notificationsToolbarButton]
        B4[notificationsPanel]
        B7[contentCommentsToolbarButton]
        B8[contentCommentsPanel]
        B9[projectToolsConfiguration]
    end

    B1 --> B2
    B3 --> B4
    B7 --> B8
    B9 --> PT[General / Workflows / Audit Log tabs]
```

## Domain model (canonical entities)

Workflow-owned data (solid) vs independent collaboration entities (dashed optional links):

```mermaid
flowchart TB
    W[Workflow]
    W --> WS[WorkflowStep]
    WS --> WP[WorkflowPackage]
    WP --> CR[ContentRef]

    CM[Comment]
    N[Notification]
    AL[AuditLogEntry]
    CONTENT[Content path]

    WP -.->|optional target| CM
    CONTENT -.->|optional target| CM
    CM --> N
    WP --> AL
```

## Authorization flow

```mermaid
flowchart TD
    REQ[REST request with siteId] --> AUTH{Authenticated Studio session?}
    AUTH -->|no| E403[403 Forbidden]
    AUTH -->|yes| SITE{User has access to siteId?}
    SITE -->|no| E403
    SITE -->|yes| OP{Operation tier}
    OP -->|Read / Operate| OK[Allow]
    OP -->|Administer workflows| ADMIN{Site admin or developer?}
    ADMIN -->|yes| OK
    ADMIN -->|no| E403
```

Per-workflow RBAC (`WorkflowRole`) is **deferred**. See [AUTHORIZATION.md](./AUTHORIZATION.md).

## Audit recording flow

```mermaid
flowchart TD
    A[Package service action] --> B{Audit-worthy event?}
    B -->|package create| C[AuditLogService.record]
    B -->|package step change| C
    B -->|other| D[No audit row]
    C --> E[INSERT wf_audit_log]
```

## Notification flow (implemented)

```mermaid
flowchart TD
    E2[Comment @mention] --> CS[CommentService]
    CS --> NS[NotificationService.createNotification]
    NS --> INS[INSERT wf_notification]
    INS --> UI[NotificationsPanel / bell badge]
    NS --> ES[NotificationEmailService]
    ES --> PREF{email_enabled and delivery_mode immediate?}
    PREF -->|yes| SMTP[Direct send via Studio mailSender]
    PREF -->|no| SKIP[No email]
```

The email goes out right away as plugin HTML through Studio's mail sender, not through Studio's notification queue. The `daily_summary` digest is not implemented yet — see [NOTIFICATIONS.md](./NOTIFICATIONS.md).

## Schema migrations

```mermaid
flowchart LR
    V1[V001 Core] --> V2[V002 Comments]
    V2 --> V3[V003 Comment archive]
    V3 --> V4[V004 Notifications]
    V4 --> V5[V005 Tasks, removed in V017]
    V5 --> V6[V006 Audit log]
    V6 --> V7[V007 Step actions, removed in V019]
    V7 --> V8[V008 Action type, removed in V019]
    V8 --> V9[V009 allowAddPackage, removed in V019]
    V9 --> V10[V010 Package due_on]
    V10 --> V11[V011 Task start_on, removed in V017]
    V11 --> V12[V012 Content type + step rules, step rules removed in V019]
    V12 --> V13[V013 Recycle bin]
    V13 --> V14[V014 Recycle bin metadata]
    V14 --> V15[V015 Package creator snapshot]
    V15 --> V16[V016 Content ref path index]
    V16 --> V17[V017 Remove tasks]
    V17 --> V18[V018 Remove package links]
    V18 --> V19[V019 Remove legacy workflow tables]
    V19 --> V20[V020 Remove workflow bypass records]
    V20 --> V21[V021 Remove archived packages and package status]
```

Current target: **V21**. See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md).

## Implementation phases

```mermaid
flowchart LR
    P1[Phase 1 Foundation] --> P2[Phase 2 Attachments]
    P2 --> P3[Phase 3 Comments]
    P3 --> P4[Phase 4 Notifications]
    P4 --> P5[Phase 5 Tasks, removed]
    P5 --> P6[Phase 6 Audit log]
    P6 --> P7[Phase 7 Step rules and actions]
    P7 --> P8[Phase 8 Email, RBAC DB, hooks]
```

| Phase | Status |
|-------|--------|
| 1 — Foundation | ✅ |
| 2 — Attachments | ✅ |
| 3 — Comments | ✅ |
| 4 — Notifications (in-app) | ✅ |
| 5 — Tasks | removed |
| 6 — Audit log | ✅ |
| 7 — Step rules, publish actions, package due dates | ✅ |
| 8 — Email (immediate) | ✅ |
| 8 — Email digest, hooks, WorkflowRole (DB) | ❌ deferred |

## Deferred (future)

```mermaid
flowchart TB
    subgraph Current["Implemented"]
        W[Workflow / Step / Package]
        N[Notifications in-app]
        EM[Email, immediate]
        A[Audit log]
    end

    subgraph Deferred["Deferred"]
        E[Email daily summary]
        WR[WorkflowRole DB tables]
        WH[WorkflowHook]
    end
```

## Document map

```mermaid
flowchart LR
    README[docs/README.md]
    README --> CM[CANONICAL_MODEL]
    README --> FS[FUNCTIONAL_SPEC]
    README --> DS[DATABASE_SCHEMA]
    README --> AC[API_CONTRACT]
    README --> AUDIT[AUDIT_LOG]
    README --> NOTIF[NOTIFICATIONS]
    README --> AD[ARCHITECTURE_DIAGRAM]
```

## Related documents

- [CANONICAL_MODEL.md](./CANONICAL_MODEL.md)
- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
- [FUNCTIONAL_SPEC.md](./FUNCTIONAL_SPEC.md)
- [API_CONTRACT.md](./API_CONTRACT.md)
