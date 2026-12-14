# Proposal

## Why

Freigabe und Veröffentlichung sollen ausschließlich über das Workflow-Plugin laufen. Die Schritt-Aktion „Veröffentlichung anfordern“ reicht Inhalte aber in Studios eigenen Workflow ein. Ab da lassen sie sich über das Dashboard oder am Element veröffentlichen, und weil der Schritt mit dieser Aktion vom Bypass Guard ausgenommen ist, hält ihn dort nichts auf. Das Paket bleibt danach auf dem Board liegen, weil Studio das Plugin über die Veröffentlichung nicht informiert. Von Studio braucht das Plugin daher nur noch das Veröffentlichen auf Live oder Staging, nicht mehr das Einreichen.

## What Changes

- **BREAKING** Die Schritt-Aktionen `request_publish_staging` und `request_publish_live` entfallen. Eine Definition, die sie noch enthält, wird so gelesen, als hätte der Schritt keine Aktion. Abwärtskompatibilität ist nicht nötig, das Plugin ist noch nicht im Einsatz.
- Der Workflow-Editor bietet die beiden Aktionen nicht mehr an, der Server ruft `workflowService.requestPublish` nicht mehr auf.
- Der Bypass Guard fängt das Einreichen über Studio auf jedem Schritt ab, auch auf einem Publish-Schritt. Publish und Reject behalten ihre heutige Regel. Der Guard greift weiterhin nur, wenn der Workflow mindestens einen Publish-Schritt hat.
- Der Guard erkennt das Einreichen eines Nutzers ohne Publish-Recht an den Items des Studio-Dialogs. Heute stuft er es als Publish ein.
- Docs, Übersetzungskatalog, Groovy-Whitelist und Testsuiten werden bereinigt.

Nicht Teil dieses Changes: das Aktionsmenü der Paketkarte, das ein Folge-Change entfernt, der Bestätigungsmodus (`allowUiBypass`) samt seinem HTTP-400-Fehler und die Checkbox „Request approval“, mit der ein Publisher im Studio-Dialog selbst einreichen kann. Bestätigungsmodus und Checkbox sind in der Analyse festgehalten und werden gesondert entschieden.

## Capabilities

### New Capabilities

- `step-actions`: welche automatischen Aktionen ein Workflow-Schritt beim Betreten eines Pakets ausführen kann und wie unbekannte Werte gelesen werden.
- `workflow-bypass-guard`: wann der Guard Studios Publish-, Einreichen- und Reject-Dialog für Inhalte in einem Paket abfängt.

### Modified Capabilities

Keine.

## Impact

- Backend: `StepActionType`, `WorkflowStepActionService`, `WorkflowBypassService`, `WorkflowDefinitionSupport` (nur indirekt über `StepActionType`), `crafterwf-plugin-whitelist.append`.
- Frontend: `stepActions.ts` samt Test (wirkt auf den `WorkflowEditorDialog`), `WorkflowBypassGuard`, Übersetzungskatalog `de.json`.
- Docs: `WORKFLOW_DEFINITIONS.md`, `FUNCTIONAL_SPEC.md`, `API_CONTRACT.md`, `WORKFLOW_BYPASS_GUARD.md`.
- Tests: `scripts/tests/suites/24-mutations-admin.sh` nutzt `request_publish_live` als Beispielwert.
- Datenbank: keine Änderung.
- Reihenfolge: setzt auf `remove-legacy-workflow-tables` auf, das die Legacy-Flags der Schritt-Aktionen und die Tabelle `wf_workflow_step` vorher entfernt.
