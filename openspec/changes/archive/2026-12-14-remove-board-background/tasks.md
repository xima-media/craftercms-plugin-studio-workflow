# Tasks

## 1. Backend

- [x] 1.1 `backgroundUrl` aus `WorkflowDefinitionSupport.toWorkflowDto`, `WorkflowBoardService.toWorkflowDto` und der Summary in `WorkflowDefinitionService.listDefinitionSummaries` entfernen, dazu die Docs der Methoden nachziehen
- [x] 1.2 In `WorkflowDefinitionService` `backgroundUrl` aus der Definition von `createWorkflow` und `saveWorkflowDefinition` entfernen und das `@param workflowFields` anpassen. Im REST-Script `admin/workflow/save.post.groovy` `backgroundUrl` aus dem Fallback für `workflowFields` entfernen
- [x] 1.3 In der Vorlage `authoring/config/studio/workflow/definitions/editorial.workflow.json` das Feld `backgroundUrl` entfernen
- [x] 1.4 Docs bereinigen: in `docs/WORKFLOW_DEFINITIONS.md` die Zeile `backgroundUrl` der Feldtabelle, in `docs/API_CONTRACT.md` `backgroundUrl` in der Antwort von `workflow/board` und in den Root-Feldern von `admin/workflow/save`. Prüfen, dass `grep -rniE "backgroundUrl|background" docs` keinen Board-Hintergrund mehr findet

## 2. Frontend

- [x] 2.1 In `colors.ts` `BOARD_BACKGROUND_SWATCHES`, `BOARD_BY_ID`, `resolveBoardBackgroundColor`, `normalizeBoardBackgroundId`, `isHttpUrl` und die 28 Labels der Hintergrundfarben entfernen und den Datei-Header auf die Schrittfarben beschränken. In `colors.ts` außerdem die unbenutzte Konstante `STEP_COLOR_OPTIONS` entfernen und in `consts.ts` den gesamten Re-Export der Farben
- [x] 2.2 In `api/workflowApi.ts` `prefs` aus `BoardView.board` und die Auswertung von `backgroundUrl` aus `mapBoardResponse` entfernen, in `api/adminApi.ts` `backgroundUrl` aus `WorkflowSummary` und `WorkflowDetail.workflow`
- [x] 2.3 In `components/Board.tsx` die bedingte Hintergrund-Zuweisung am Root-`Box` durch ein festes `bgcolor: 'background.default'` ersetzen und den Import von `resolveBoardBackgroundColor` entfernen
- [x] 2.4 In `components/projectTools/WorkflowEditorDialog.tsx` State, Laden und Speichern von `boardBackground`, die Message `boardBackground`, den zugehörigen `ColorSwatchPicker` samt Überschrift und die nicht mehr genutzten Imports entfernen
- [x] 2.5 In `i18n/translations/de.json` `workflowEditorDialog.boardBackground` und die Labels der Hintergrundfarben entfernen. Prüfen, dass `grep -rniE "backgroundUrl|backgroundImage|boardBackground|BOARD_BACKGROUND|prefs" src/packages/*/src` nichts mehr findet

## 3. Verifikation

- [x] 3.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laufen laut den Abschnitten „Frontend-Build" und „Änderung ins laufende Crafter bringen" der `CLAUDE.md` fehlerfrei durch
- [x] 3.2 Laut Abschnitt „Änderung prüfen" der `CLAUDE.md`: Die Smoke-Suite ist grün, die Logs zeigen keine Exception, und weder `admin/workflow/list` noch `admin/workflow/get` noch `workflow/board` liefern ein Feld `backgroundUrl`
