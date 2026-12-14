# Design

## Context

Der Guard läuft headless im Bundle (`WorkflowBypassGuard`), beobachtet Studios Redux-Store, schließt einen Publish- oder Reject-Dialog und fragt `workflow-bypass/check`. Die Antwort trägt heute `requiresAcknowledgement`, `allowUiBypass` und je Violation `allowUiBypass` und `warningMessage`. Im Bestätigungsmodus ruft das Frontend `acknowledge`, öffnet Studios Dialog mit dem Payload-Flag `crafterwfBypassAcknowledged` erneut, verfolgt `isSubmitting` und ruft nach dem Schließen `record-action`. Beide POSTs scheitern mit HTTP 400, weil `siteId` nur im Body steht. Motivation und Umfang stehen in `proposal.md`.

Workflow-Definitionen liegen als JSON im Site-Repo. `WorkflowDefinitionService.saveWorkflowDefinition` baut die zu schreibende Map vollständig neu auf, statt die bestehende Definition zu ergänzen. Unbekannte Felder einer alten Datei fallen beim Speichern also von selbst weg, sobald der Service sie nicht mehr übernimmt.

Das Schema wird über `SchemaMigrator` hochgezogen, letzte Version ist V019. Benachrichtigungen haben keinen Typ, eine Umgehung erkennt man nur am Titel `Workflow bypass: …`.

## Goals / Non-Goals

**Goals:**

- Nach dem Change gibt es im Code, in den Tests und in `docs/` keinen Bestätigungsmodus, keine Schutzmeldung und keine Workflow-Beschreibung mehr.
- Der Guard blockiert wie heute im Blockiermodus, mit unveränderter Erkennung von Einreichen, Veröffentlichen und Ablehnen.

**Non-Goals:**

- Keine Änderung an der Frage, wann der Guard greift (Publish-Schritt, Einreichen auf jedem Schritt). Die offene Lücke der Checkbox „Request approval“ bleibt offen.
- Keine Umbenennung von Guard, Endpunkt `workflow-bypass/check`, Service oder Widget-ID. „Bypass“ bezeichnet weiterhin, wovor der Guard schützt.
- Kein aktives Umschreiben bestehender Definitionen der Site. Sie werden beim nächsten Speichern bereinigt.
- Beschreibungen von Paketen und Schritten bleiben.

## Decisions

### Check-Antwort: `blocked` statt `requiresAcknowledgement`

`check` liefert `{ action, blocked, violations }`. `requiresAcknowledgement` beschreibt nach dem Change etwas, das es nicht mehr gibt, und ein Feld mit falschem Namen wäre schlechter als eine Umbenennung, deren einzige Konsumenten das eigene Frontend und die curl-Suite sind. `blocked` ist `true`, sobald es mindestens eine Violation gibt.

Eine Violation verliert `allowUiBypass` und `warningMessage`, dazu `workflowId`, `currentStepId`, `actionStepIds` und `studioAction`. Die vier Felder brauchte nur das Zurückschicken an `acknowledge` und `record-action`, `studioAction` steht außerdem schon als `action` in der Antwort. Übrig bleiben `contentPath`, `packageId`, `packageTitle`, `workflowName` und `currentStepName`, die Fallbacks der Namen auf die IDs bleiben unverändert. Der Blockiertext steht schon im Frontend (`blockedText`, übersetzt in `de.json`). Der Server-Text war nur der englische Fallback für eine fehlende Schutzmeldung und doppelte den Dialogtext im `Alert`. Mit ihm entfällt der `Alert` im Dialog.

### Frontend-Guard: nur noch Abfangen, Prüfen, Blockieren oder Durchlassen

Aus `WorkflowBypassGuard` entfallen `acknowledging`, `allowUiBypass`, `pendingBypassRecord`, `resumeStudioDialog`, `recordCompletedBypass`, `handleConfirm`, die Refs `publishWasSubmittingRef` und `rejectWasSubmittingRef` sowie das Payload-Flag `crafterwfBypassAcknowledged` und seine Zweige in `evaluateDialogs`. `restoreStudioDialog` bleibt, weil Studios Dialog weiter zurückkommt, wenn die Prüfung keine Violation findet oder fehlschlägt.

`WorkflowBypassDialog` hat danach zwei Zustände, Prüfen und Blockiert. Props `allowUiBypass`, `acknowledging` und `onConfirm` entfallen, ebenso die Messages `bypassWarningTitle`, `bypassWarningText`, `acknowledgeLabel` und `continue` samt Einträgen in `de.json`. Der Dialog behält seinen Namen, wie der Guard, zu dem er gehört.

`bypassApi.ts` behält nur `checkWorkflowBypass` und die Typen dazu.

### Server: `WorkflowBypassService` schrumpft auf `check`

Entfallen: `recordAcknowledgements`, `recordBypassActions`, `notifyStakeholders`, `resolveRecipientUserIds`, `listSiteAdminUserIds` und die übrigen Helfer, die nur diese aufrufen (Notizen, Normalisierung der Violations, Aktionslabel). Der Konstruktor verliert `commentDao`, `auditLogService`, `notificationService` und, falls danach unbenutzt, `applicationContext`. `WorkflowContext` wird entsprechend verdrahtet. Welche Helfer wirklich nur am Aufzeichnen hängen, entscheidet die Umsetzung anhand der Aufrufer.

`WorkflowDefinitionSupport.allowsUiBypass` entfällt. `toWorkflowDto`, `listDefinitionSummaries`, `createWorkflow`, `saveWorkflowDefinition` und `WorkflowBoardService.toWorkflowDto` übernehmen weder `description` noch die beiden Guard-Felder. `WorkflowDefinitionService.createWorkflow` und `WorkflowAdminService.createWorkflow` verlieren den Parameter `description`. `WorkflowAdminService.updateWorkflow` entfällt ganz, es hatte keinen Aufrufer, Workflows werden nur über `admin/workflow/save` aktualisiert. `admin/workflow/create` liest `params.description` nicht mehr, ein mitgeschickter Wert wird ignoriert statt abgewiesen. Gleiches gilt für `description` im Fallback-Body von `admin/workflow/save`.

### Schema: V020 löscht Datensätze, ohne eigenen Ready-Check

`applyV020` führt zwei `DELETE` aus: Audit-Einträge mit `operation IN ('workflow_bypass_acknowledged', 'workflow_bypass_action')` und Benachrichtigungen mit `title LIKE 'Workflow bypass:%'`. `LATEST_SCHEMA_VERSION` wird 20, die Bedingung ist nur `current < 20`. Anders als bei V017 bis V019 gibt es keinen strukturellen Zustand, den ein Ready-Check prüfen könnte, und neue Datensätze entstehen nach dem Change nicht mehr. Ein Zählen der Zeilen in `isSchemaReady` würde bei jedem Zugriff eine Abfrage auf das Audit-Log kosten. `V020__remove_workflow_bypass_records.sql` ist das Abbild für den Bootstrap per Shell.

Der Titel-Filter ist die einzige Kennung einer Bypass-Benachrichtigung. Er trifft nur Titel, die `notifyStakeholders` gebaut hat, weil kein anderer Erzeuger mit `Workflow bypass:` beginnt.

### Workflow-Editor, Liste und Start-Dialog

Im `WorkflowEditorDialog` entfallen das Akkordeon „Workflow details & guard settings“, die States `description`, `bypassWarningMessage`, `allowUiBypass` samt Laden und Speichern sowie die Messages `detailsAndGuardSettings`, `allowUiBypass`, `guardMessage` und `guardMessageHelp` und ihre Einträge in `de.json`. Danach unbenutzte Imports (`Checkbox`, `FormControlLabel`, ggf. `commonMessages`) fallen mit weg, `Accordion` bleibt für „Content event listeners“.

`WorkflowsTab` zeigt nur noch den Namen, `ActiveWorkflowsToolbarButton` setzt kein `secondary` mehr. Die Typen `WorkflowSummary`, `WorkflowDetail.workflow` und `BoardApiResponse.workflow` verlieren `description`, `WorkflowDetail.workflow` zusätzlich die Guard-Felder. `createWorkflow` in `adminApi.ts` verliert den Parameter. `commonMessages.description` bleibt, Pakete nutzen es.

Im Audit-Tab entfallen die beiden Filteroptionen samt Messages, in `auditApi.ts` die beiden Werte des Operationstyps.

## Risks / Trade-offs

- [Eine Installation hat bewusst `allowUiBypass: true` gesetzt und verliert die Hintertür] → Gewollt. Der Modus funktionierte wegen HTTP 400 nie, es geht also kein tatsächlich genutztes Verhalten verloren.
- [Beschreibungen gehen beim nächsten Speichern verloren] → Gewollt, die Beschreibung wird nicht mehr gebraucht. Wer sie behalten will, sichert die JSON-Dateien unter `config/studio/workflow/definitions/` vorher.
- [Verwaiste Verweise] → Typecheck über `tsc` und Unit-Tests, dazu `grep -rniE "allowUiBypass|bypassWarningMessage|requiresAcknowledgement|warningMessage|workflow_bypass_|acknowledge|record-action|crafterwfBypassAcknowledged"` über `authoring/scripts`, `src/packages/*/src`, `scripts/tests`, `docs` und `README.md`, und ein gezielter Blick auf `description` an Workflows. Treffer dürfen nur noch V020, dessen Abbild und fachfremde Bedeutungen betreffen.
- [Groovy-Fehler erst zur Laufzeit] → Nach `update.sh` Schema-Status abfragen und die Smoke-Suite sowie die Mutations-Suiten 20 und 24 laufen lassen.

## Migration Plan

Nach `dist:deploy` und `update.sh` führt `SchemaMigrator` V020 beim nächsten Zugriff aus, weil `isSchemaReady` Version 20 verlangt. Danach meldet der Schema-Status Version 20 und `installed: true`. Der Descriptor ändert sich nicht, ein Neuinstallieren ist nicht nötig. Einen Rollback gibt es nicht, die gelöschten Datensätze sind weg.
