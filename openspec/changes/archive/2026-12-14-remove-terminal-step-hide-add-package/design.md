# Design

## Context

Schritte liegen als JSON in der Site-Config. `WorkflowDefinitionService.saveWorkflowDefinition` kopiert jeden Schritt aus dem Request und normalisiert danach einzelne Felder, darunter `isTerminal` und `allowAddPackage`. Unbekannte Felder eines Schritts werden also unverändert mitgeschrieben. `WorkflowDefinitionSupport.toStepDto` und `WorkflowBoardService.toStepDto` bauen die Antworten dagegen aus einer festen Feldliste.

`allowAddPackage` wirkt an drei Stellen: Checkbox im Schritt-Panel des `WorkflowEditorDialog`, Chip am `WorkflowStepFlowNode`, Button „Paket hinzufügen“ am Fuß einer Board-Spalte. Chip und Button hängen nur am Wert, die Checkbox ist der einzige Weg, ihn in der Oberfläche zu setzen. `isTerminal` wirkt nur an Checkbox und Chip. Motivation und Umfang stehen in `proposal.md`.

## Goals / Non-Goals

**Goals:**

- Nach dem Change gibt es in Code, Vorlagen, Übersetzungen, Testsuite und Docs keine Spur von `isTerminal` mehr, außer dort, wo beschrieben ist, dass das Feld beim Speichern aus älteren Definitionen entfernt wird.
- `allowAddPackage` lässt sich in der Oberfläche nicht mehr setzen, der Code dafür bleibt vollständig.

**Non-Goals:**

- Keine Änderung an Board-Button, Flow-Chip und Backend-Logik von `allowAddPackage`.
- Keine Bereinigung bestehender Definitionen in einer Site.
- Keine Migration, die Spalten lagen in der bereits entfernten Tabelle `wf_workflow_step`.

## Decisions

### Checkbox über eine Konstante ausblenden

`WorkflowEditorDialog.tsx` bekommt die Konstante `SHOW_ALLOW_ADD_PACKAGE = false` mit demselben Kommentarmuster wie `SHOW_PACKAGE_ACTIONS` in `BoardCard.tsx`. Das `FormControlLabel` der Checkbox wird nur bei gesetzter Konstante gerendert. Message, State und das Mitschicken des Werts beim Speichern bleiben, damit der geladene Wert erhalten bleibt und das Wiedereinblenden nur die Konstante umstellt. Das Doc des Dialogs nennt die Checkbox als abhängig von der Konstante. Chip und Board-Button brauchen keine eigene Konstante: Ohne Checkbox und ohne Flag in den Vorlagen bleibt der Wert `false`.

### Vorlagen mit `allowAddPackage: false`

`editorial.workflow.json` und `WorkflowDefinitionService.defaultSteps` setzen `allowAddPackage` an allen Schritten auf `false` und lassen `isTerminal` weg. Das Feld bleibt ausdrücklich stehen, weil die Logik dahinter erhalten bleibt und der Wert in der Definition sichtbar sein soll.

### `isTerminal` beim Speichern entfernen

`saveWorkflowDefinition` ersetzt die Normalisierung von `isTerminal` durch `step.remove('isTerminal')`. Sonst würde ein mitgeschicktes Feld wegen der Kopie des Request-Schritts weiter in die Datei geschrieben, „ignoriert“ hieße das nicht. Beim Lesen genügt, dass beide `toStepDto` das Feld nicht mehr übernehmen. So verschwindet es aus einer bestehenden Definition beim nächsten Speichern, wie zuvor `backgroundUrl`.

### Frontend ohne `isTerminal`

`WorkflowStepDto` in `adminApi.ts` und `workflowSteps` in `workflowApi.ts` verlieren das Feld. Der Editor verliert Message, Checkbox und die Zuweisungen beim Einlesen, beim Anlegen eines Schritts und beim Speichern. `WorkflowStepFlowNodeData` verliert das Feld, der Knoten den Chip und die Message, sein Doc nennt nur noch Paketanlage und Regeln. `WorkflowStepsFlowView` übernimmt es nicht mehr in die Node-Daten und in den Schlüssel `stepLabels`. `de.json` verliert `workflowEditorDialog.terminal` und `workflowStepFlowNode.terminal`, sonst meldet `translations.test.ts` sie als `obsolete`.

### Endpunkte `workflow-step/*` aus den Docs

`API_CONTRACT.md` beschreibt seit dem ersten Stand des Dokuments `workflow-step/create.json`, `update.json`, `delete.json` und `reorder.json`. Ein REST-Script dazu gab es in der Historie nie. Die Abschnitte sind auf das DB-Modell mit `wf_workflow_step` zugeschnitten, das V019 entfernt hat. `admin/workflow/save` deckt alle vier Fälle ab, indem es die vollständige Schrittliste schreibt. Die vier Abschnitte entfallen samt der Zeile `stage/*` in der Migrationstabelle, die auf `workflow-step/*` verweist. In `endpoints.manifest.json` entfällt der Schlüssel `documentedNotImplemented` ganz, er enthält nur diese vier Einträge und wird von keinem Script gelesen. In `scripts/tests/README.md` entfällt der Punkt „Documented but not implemented“.

### Docs

`WORKFLOW_DEFINITIONS.md` verliert die Zeile `isTerminal` der Feldtabelle, in der Editor-Tabelle entfällt „terminal flag“. Der Hinweis auf ältere Definitionen nennt `isTerminal` als Feld, das beim Speichern entfällt. Die Zeile `allowAddPackage` nennt die ausgeblendete Checkbox, ebenso die Zeile „Create“ in C2 von `FUNCTIONAL_SPEC.md`, weil das Anlegen auf dem Board an `allowAddPackage` hängt. `API_CONTRACT.md` verliert `isTerminal` im Board-Beispiel und in der Feldliste der Schritte. `CANONICAL_MODEL.md` verliert den Abschnitt `WorkflowStep.is_terminal`, `EXTENSIONS.md` die Zeile „Terminal step behavior“, `FUNCTIONAL_SPEC.md` den Punkt „Terminal step runtime behavior“.

## Risks / Trade-offs

- [Eine bestehende Definition mit `allowAddPackage: true` zeigt den Board-Button weiter, im Editor lässt er sich nicht abschalten.] → Hingenommen, eine Installation mit solchen Definitionen gibt es nicht. Abhilfe wäre, das Feld in der Datei zu entfernen.
