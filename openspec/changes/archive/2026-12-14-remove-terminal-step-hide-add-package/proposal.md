# Proposal

## Why

Im Workflow-Editor lässt sich an einem Schritt „Pakete hinzufügen erlauben“ setzen. Das manuelle Anlegen von Paketen auf dem Board ist für Version 1.0.0 nicht vorgesehen, die Option wird ausgeblendet, ihr Code bleibt für eine spätere Version erhalten. Das Feld „Endschritt“ (`isTerminal`) wird gespeichert und angezeigt, aber nirgends ausgewertet. Es wird vollständig entfernt. `docs/API_CONTRACT.md` beschreibt zudem vier Endpunkte `workflow-step/*`, die es nie gab. Schritte werden über `admin/workflow/save` gepflegt, die Abschnitte werden entfernt.

## What Changes

- Frontend: Der Workflow-Editor blendet die Checkbox „Pakete hinzufügen erlauben“ über die Konstante `SHOW_ALLOW_ADD_PACKAGE = false` aus. Der Chip „+ Paket“ am Flow-Knoten und der Button „Paket hinzufügen“ auf dem Board bleiben im Code und folgen weiter dem Wert von `allowAddPackage` in der Definition.
- Vorlagen: `editorial.workflow.json` und die Default-Schritte in `WorkflowDefinitionService.defaultSteps` setzen `allowAddPackage` an allen Schritten auf `false` und verlieren `isTerminal`. Ein neuer Workflow hat damit keinen Schritt mit Board-Button.
- **BREAKING** Das Feld `isTerminal` entfällt in den Workflow-Definitionen und in den Antworten von `admin/workflow/list`, `admin/workflow/get` und `workflow/board`. `admin/workflow/save` übernimmt es nicht mehr, ein mitgeschicktes Feld wird ignoriert.
- Frontend: Checkbox „Endschritt“ im Editor, Chip „Endschritt“ am Flow-Knoten, das Feld in den DTOs und die Übersetzungen entfallen.
- Testsuite: Der Speicheraufruf in `20-mutations-workflow-package.sh` schickt `isTerminal` nicht mehr mit.
- Docs: Die Abschnitte zu `workflow-step/create.json`, `update.json`, `delete.json` und `reorder.json` und die Zeile `stage/*` der Migrationstabelle in `API_CONTRACT.md` entfallen, ebenso die Einträge unter `documentedNotImplemented` in `scripts/tests/endpoints.manifest.json` und der Hinweis in `scripts/tests/README.md`.
- Docs werden bereinigt.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Keine bestehende Spec beschreibt `allowAddPackage` oder `isTerminal`. Der Change setzt deshalb `skip_specs: true`.

## Impact

- Backend: `util/WorkflowDefinitionSupport.groovy`, `service/WorkflowDefinitionService.groovy`, `service/WorkflowBoardService.groovy`.
- Vorlage: `authoring/config/studio/workflow/definitions/editorial.workflow.json`.
- Frontend: `api/adminApi.ts`, `api/workflowApi.ts`, `components/projectTools/WorkflowEditorDialog.tsx`, `components/projectTools/WorkflowStepFlowNode.tsx`, `components/projectTools/WorkflowStepsFlowView.tsx`, `i18n/translations/de.json`.
- Tests: `scripts/tests/suites/20-mutations-workflow-package.sh`, `scripts/tests/endpoints.manifest.json`, `scripts/tests/README.md`.
- Docs: `docs/WORKFLOW_DEFINITIONS.md`, `docs/API_CONTRACT.md`, `docs/CANONICAL_MODEL.md`, `docs/EXTENSIONS.md`, `docs/FUNCTIONAL_SPEC.md`.
- Bestehende Definitionen in einer Site: Ein vorhandenes `isTerminal` wird ignoriert und verschwindet beim nächsten Speichern des Workflows. Eine aktive Bereinigung gibt es nicht. Ein vorhandenes `allowAddPackage: true` bleibt wirksam, solange es in der Definition steht, ist über den Editor aber nicht mehr änderbar.
- Datenbank: nicht betroffen. Die Spalten `is_terminal` und `allow_add_package` gehörten zu `wf_workflow_step`, die V019 bereits entfernt.
