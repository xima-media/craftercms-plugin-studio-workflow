## Why

Vier Endpunkte folgen noch nicht dem Antwort- und Fehlervertrag: `admin/workflow/list`, `admin/workflow/create`,
`admin/publishing/targets` und `audit/list`. `admin/workflow/create` legt per GET einen Workflow an. `audit/list` ersetzt
ungültige Sortierung und Seitenwerte still. Sind sie umgebaut, folgen alle Endpunkte des Plugins dem Vertrag. Dann
können die Übergangsregel, der deprecated Aufrufweg `pluginGet`/`pluginPost` und die Hinweise auf nicht umgebaute
Endpunkte entfallen.

## What Changes

- Die vier Endpunkte laufen im Rahmen `RestEndpoint.handle` nach dem Vertrag.
- **BREAKING** `admin/workflow/create` wird zu POST mit JSON-Body `name` und `withDefaultSteps`.
- **BREAKING** `audit/list` prüft `page`, `pageSize` (1 bis 200), `sortBy`, `sortOrder`, `operation`, `targetType`, `from`
  und `to` und antwortet bei ungültigen Werten mit 400. Der Alias `query` für `q` entfällt.
- Abschluss des Umbaus: `pluginHttp.ts` mit `pluginGet` und `pluginPost` entfällt. Kein Frontend-Code ruft einen
  Plugin-Endpunkt mehr an `pluginApi.ts` vorbei auf. Die Übergangsregel in der Plugin-`CLAUDE.md` und die Hinweise auf
  nicht umgebaute Endpunkte in `CLAUDE.md` und `docs/API_CONTRACT.md` entfallen. Die Spec `rest-endpoints` verlangt den
  Vertrag für jeden Endpunkt.

## Capabilities

### New Capabilities

### Modified Capabilities

- `rest-endpoints`: Die vier Endpunkte folgen dem Vertrag. Neu: Jeder Endpunkt des Plugins folgt dem Vertrag, ändernde
  per POST.
- `audit-log`: Ein ungültiger Zeitraumfilter wird mit 400 `INVALID_PARAMETER` und seinem Namen abgelehnt.

## Impact

- REST: `admin/workflow/list.get.groovy`, `admin/workflow/create.get.groovy` → `create.post.groovy`,
  `admin/publishing/targets.get.groovy`, `audit/list.get.groovy`.
- Groovy: `WorkflowDefinitionService.createWorkflow` (Vorgabe für den Namen), `AuditLogService.search` bzw. `AuditLogDao`
  (Prüfung statt Ersetzung), `RecycleBinDao.listPaged` (Offset, Sortierrichtung).
- Frontend: `adminApi.ts`, `auditApi.ts`, Aufrufer `OpenBoardDialogPanelButton.tsx`, `ActiveWorkflowsToolbarButton.tsx`,
  `WorkflowsTab.tsx`, `WorkflowEditorDialog.tsx`, `AuditLogTab.tsx`, `PackageAuditTrailSection.tsx`. `pluginHttp.ts`
  entfällt.
- Tests: `AdminWorkflowApiSpec`, `AuditApiSpec`, `RecycleBinApiSpec`, `AuditLogServiceSpec`,
  `WorkflowDefinitionServiceSpec`, Frontend-Tests.
- Docs: `docs/API_CONTRACT.md`, `docs/AUDIT_LOG.md`, `docs/COMMENTS.md`, `docs/RECYCLE_BIN.md`,
  `docs/WORKFLOW_BYPASS_GUARD.md`, Plugin-`CLAUDE.md`.
