# Proposal

## Why

Die Hintergrundfarbe des Boards lässt sich pro Workflow wählen, bringt fachlich aber nichts. Die Farben sind feste helle Töne und reagieren nicht auf das Theme von Studio. Im Darkmode steht deshalb heller Text auf hellem Grund, und die Inhalte des Boards sind kaum lesbar. Die Auswahl wird vollständig entfernt. Das Board setzt fest `background.default` aus Studios Theme, wie das Dashboard und der Body der Studio-Dialoge.

## What Changes

- **BREAKING** Das Feld `backgroundUrl` entfällt in den Workflow-Definitionen und in den Antworten von `admin/workflow/list`, `admin/workflow/get` und `workflow/board`. `admin/workflow/save` liest es nicht mehr, ein mitgeschicktes Feld wird ignoriert.
- Hintergrundbilder über eine `http(s)`-URL in `backgroundUrl` fallen mit weg.
- Frontend: Der `WorkflowEditorDialog` verliert die Auswahl „Board-Hintergrund". `colors.ts` verliert `BOARD_BACKGROUND_SWATCHES`, `resolveBoardBackgroundColor`, `normalizeBoardBackgroundId` und die Labels der Hintergrundfarben. `BoardView` verliert `prefs`. `Board.tsx` setzt fest `bgcolor: 'background.default'`, unabhängig vom Ladezustand. Die nicht mehr genutzte Konstante `STEP_COLOR_OPTIONS` und der unbenutzte Re-Export der Schrittfarben in `consts.ts` fallen mit weg.
- Backend: `WorkflowDefinitionService`, `WorkflowDefinitionSupport`, `WorkflowBoardService` und das REST-Script `admin/workflow/save` lesen und schreiben `backgroundUrl` nicht mehr.
- Die Vorlage `editorial.workflow.json` und die Docs werden bereinigt.
- Der `ColorSwatchPicker` und die Schrittfarben bleiben unverändert.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Keine der bestehenden Specs beschreibt den Board-Hintergrund, deshalb setzt der Change `skip_specs: true`.

## Impact

- Frontend: `colors.ts`, `consts.ts`, `api/workflowApi.ts`, `api/adminApi.ts`, `components/Board.tsx`, `components/projectTools/WorkflowEditorDialog.tsx`, `i18n/translations/de.json`.
- Backend: `WorkflowDefinitionService`, `WorkflowDefinitionSupport`, `WorkflowBoardService`, REST `admin/workflow/save.post.groovy`.
- Vorlage: `authoring/config/studio/workflow/definitions/editorial.workflow.json`.
- Docs: `docs/WORKFLOW_DEFINITIONS.md`, `docs/API_CONTRACT.md`.
- Bestehende Definitionen in einer Site: Ein vorhandenes `backgroundUrl` wird ignoriert und verschwindet beim nächsten Speichern des Workflows. Eine aktive Bereinigung gibt es nicht.
- Datenbank: nicht betroffen. Die Spalte `background_url` gehörte zu `wf_workflow`, das V019 bereits entfernt hat.
