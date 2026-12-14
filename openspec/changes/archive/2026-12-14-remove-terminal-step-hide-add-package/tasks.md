# Tasks

## 1. Endschritt entfernen

- [x] 1.1 Backend: In `util/WorkflowDefinitionSupport.groovy` und `service/WorkflowBoardService.groovy` `isTerminal` aus `toStepDto` entfernen. In `service/WorkflowDefinitionService.groovy` die Normalisierung von `isTerminal` in `saveWorkflowDefinition` durch `step.remove('isTerminal')` ersetzen und `isTerminal` aus `defaultSteps` entfernen. Docs der bearbeiteten Einheiten nachziehen
- [x] 1.2 Frontend: `isTerminal` aus `WorkflowStepDto` in `api/adminApi.ts` und aus `workflowSteps` in `api/workflowApi.ts` entfernen. In `components/projectTools/WorkflowEditorDialog.tsx` Message `terminal`, Checkbox und alle Zuweisungen entfernen. In `components/projectTools/WorkflowStepFlowNode.tsx` Feld, Message, Chip und den Bezug im Doc entfernen. In `components/projectTools/WorkflowStepsFlowView.tsx` das Feld aus den Node-Daten und aus `stepLabels` entfernen
- [x] 1.3 In `i18n/translations/de.json` `workflowEditorDialog.terminal` und `workflowStepFlowNode.terminal` entfernen
- [x] 1.4 In `scripts/tests/suites/20-mutations-workflow-package.sh` `isTerminal:true` aus dem Aufruf von `admin/workflow/save` entfernen
- [x] 1.5 Docs bereinigen: `docs/WORKFLOW_DEFINITIONS.md` (Feldtabelle, Editor-Tabelle, `isTerminal` im Hinweis auf ältere Definitionen ergänzen), `docs/API_CONTRACT.md` (Board-Beispiel, Feldliste der Schritte), `docs/CANONICAL_MODEL.md` (Abschnitt `WorkflowStep.is_terminal`), `docs/EXTENSIONS.md` (Zeile „Terminal step behavior“), `docs/FUNCTIONAL_SPEC.md` (Punkt „Terminal step runtime behavior“)
- [x] 1.6 Prüfen, dass `grep -rniE "isTerminal|is_terminal|terminal step|Endschritt" authoring/scripts/classes authoring/config src/packages/*/src scripts docs` nur noch `is_terminal` in der Migration V001 von `db/SchemaMigrator.groovy` sowie in `saveWorkflowDefinition` das gewollte `step.remove('isTerminal')` samt Doc und den Hinweis auf ältere Definitionen in `docs/WORKFLOW_DEFINITIONS.md` findet

## 2. Pakete hinzufügen ausblenden

- [x] 2.1 In `components/projectTools/WorkflowEditorDialog.tsx` die Konstante `SHOW_ALLOW_ADD_PACKAGE = false` anlegen, das `FormControlLabel` der Checkbox nur bei gesetzter Konstante rendern und das Doc des Dialogs ergänzen
- [x] 2.2 `allowAddPackage` an allen Schritten in `authoring/config/studio/workflow/definitions/editorial.workflow.json` und in `WorkflowDefinitionService.defaultSteps` auf `false` setzen und `isTerminal` aus der Vorlage entfernen
- [x] 2.3 In `docs/WORKFLOW_DEFINITIONS.md` die Zeile `allowAddPackage` der Feldtabelle um den Hinweis ergänzen, dass die Checkbox im Editor derzeit ausgeblendet ist, und `allowAddPackage` aus dem Beispiel entfernen. In `docs/FUNCTIONAL_SPEC.md` in der Zeile „Create“ von C2 nennen, dass das Anlegen auf dem Board `allowAddPackage` braucht und die Checkbox ausgeblendet ist

## 3. Endpunkte `workflow-step/*` aus den Docs entfernen

- [x] 3.1 In `docs/API_CONTRACT.md` die Abschnitte `workflow-step/create.json`, `workflow-step/update.json`, `workflow-step/delete.json` und `workflow-step/reorder.json` sowie die Zeile `stage/*` der Migrationstabelle entfernen
- [x] 3.2 In `scripts/tests/endpoints.manifest.json` den Schlüssel `documentedNotImplemented` entfernen, die Datei bleibt gültiges JSON (`jq . scripts/tests/endpoints.manifest.json`). In `scripts/tests/README.md` den Punkt „Documented but not implemented“ entfernen
- [x] 3.3 Prüfen, dass `grep -rn "workflow-step/\|documentedNotImplemented" docs scripts README.md` nichts mehr findet

## 4. Verifikation

- [x] 4.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laufen laut den Abschnitten „Frontend-Build“ und „Änderung ins laufende Crafter bringen“ der `CLAUDE.md` fehlerfrei durch
- [x] 4.2 Laut Abschnitt „Änderung prüfen“ der `CLAUDE.md`: Die Smoke-Suite ist grün, die Antwort von `admin/workflow/get` enthält kein `isTerminal`, und die Logs zeigen keine Exception
