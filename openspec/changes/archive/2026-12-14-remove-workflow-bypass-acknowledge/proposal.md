# Proposal

## Why

Der Bestätigungsmodus des Bypass Guards (`allowUiBypass: true`) lässt Redakteure einen abgefangenen Studio-Dialog nach einer Checkbox trotzdem ausführen. Das widerspricht der Anforderung, dass ein Workflow nicht umgangen werden kann. Funktioniert hat der Modus ohnehin nie: die Bestätigung scheitert mit HTTP 400, Audit-Eintrag und Benachrichtigung entstehen nicht. Mit ihm fällt das Akkordeon „Workflow details & guard settings“ im Workflow-Editor, und damit auch die Workflow-Beschreibung und die Workflow-Schutzmeldung, die beide nicht gebraucht werden. Die Beschreibung ist zudem ungebremst lang und wird ungekürzt in Listen angezeigt.

## What Changes

- **BREAKING** Der Bypass Guard kennt nur noch das Blockieren. Ein abgefangener Studio-Dialog wird immer verhindert, ein Weiter gibt es nicht mehr.
- **BREAKING** Das Workflow-Feld `allowUiBypass` entfällt aus Definition, API und Editor.
- **BREAKING** Das Workflow-Feld `bypassWarningMessage` (Workflow-Schutzmeldung) entfällt. Der Blockierdialog zeigt nur noch den festen Text des Plugins.
- **BREAKING** Das Workflow-Feld `description` entfällt aus Definition, API, Editor, der Workflow-Tabelle der Project Tools und dem Dialog „Workflow starten“ der Toolbar „Aktive Workflows“. `admin/workflow/create` nimmt keinen Parameter `description` mehr an. Die Beschreibung von Paketen und Schritten bleibt unberührt.
- Bestehende Definitionen mit diesen drei Feldern werden beim Lesen ignoriert. Beim nächsten Speichern fehlen sie in der geschriebenen Datei. Die Vorlage `editorial.workflow.json` wird bereinigt.
- **BREAKING** Die Endpunkte `workflow-bypass/acknowledge` und `workflow-bypass/record-action` entfallen, ebenso die Audit-Operationen `workflow_bypass_acknowledged` und `workflow_bypass_action` samt Filteroptionen im Audit-Tab und die Benachrichtigung über eine Umgehung.
- **BREAKING** Die Antwort von `workflow-bypass/check` verliert `allowUiBypass` und `requiresAcknowledgement` (ersetzt durch `blocked`), jede Violation verliert `allowUiBypass`, `warningMessage`, `workflowId`, `currentStepId`, `actionStepIds` und `studioAction`.
- Eine neue Schema-Migration V020 löscht vorhandene Audit-Einträge der beiden Operationen und die Benachrichtigungen über eine Umgehung.
- Das Akkordeon „Workflow details & guard settings“ im Workflow-Editor entfällt vollständig. Das Akkordeon „Content event listeners“ bleibt.
- Doku unter `docs/`, curl-Suiten und Endpunkt-Manifest werden angepasst.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities
- `workflow-bypass-guard`: das abgefangene Einreichen wird blockiert, der Bezug auf `allowUiBypass` entfällt.

## Impact

- **Groovy**: `WorkflowBypassService` (Aufzeichnen, Benachrichtigen, Empfängerermittlung, `allowUiBypass`, Schutzmeldung), `WorkflowContext` (Verdrahtung), `AuditOperation`, `WorkflowDefinitionService`, `WorkflowDefinitionSupport`, `WorkflowAdminService`, `WorkflowBoardService`, `SchemaMigrator` (V020), REST-Scripts `workflow-bypass/acknowledge.post.groovy`, `workflow-bypass/record-action.post.groovy` (entfallen), `workflow-bypass/check.get.groovy`, `admin/workflow/create.get.groovy`, `admin/workflow/save.post.groovy`.
- **SQL-Abbild**: neue Datei `authoring/scripts/sql/crafter-workflow/V020__remove_workflow_bypass_records.sql`.
- **Frontend**: `bypassApi.ts`, `WorkflowBypassGuard.tsx`, `WorkflowBypassDialog.tsx`, `WorkflowEditorDialog.tsx`, `WorkflowsTab.tsx`, `ActiveWorkflowsToolbarButton.tsx`, `adminApi.ts`, `workflowApi.ts`, `auditApi.ts`, `AuditLogTab.tsx`, `de.json`.
- **Vorlage**: `authoring/config/studio/workflow/definitions/editorial.workflow.json`.
- **Tests**: `scripts/tests/suites/20-mutations-workflow-package.sh`, `scripts/tests/suites/24-mutations-admin.sh`, `scripts/tests/lib/fixtures.sh`, `scripts/tests/endpoints.manifest.json`, `scripts/tests/README.md`.
- **Doku**: `docs/WORKFLOW_BYPASS_GUARD.md`, `docs/WORKFLOW_DEFINITIONS.md`, `docs/API_CONTRACT.md`, `docs/AUDIT_LOG.md`, `docs/NOTIFICATIONS.md`, `docs/FUNCTIONAL_SPEC.md`, `docs/EXTENSIONS.md`, `docs/POTENTIAL_REQUIREMENTS.md`, `docs/ARCHITECTURE_DIAGRAM.md`, `docs/DATABASE_SCHEMA.md`, `README.md`.
- Nicht betroffen: der Widget-Eintrag `org.rd.plugin.crafterwf.workflowBypassGuard` im Descriptor, der weiterhin auf den leeren Host zeigt. Ein Neuinstallieren des Plugins ist nicht nötig.
