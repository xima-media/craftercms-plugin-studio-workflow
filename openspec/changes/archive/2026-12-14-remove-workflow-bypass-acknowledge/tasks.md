# Tasks

## 1. Backend: Bestätigungsmodus und Schutzmeldung

- [x] 1.1 In `WorkflowBypassService` `recordAcknowledgements`, `recordBypassActions`, `notifyStakeholders`, `resolveRecipientUserIds`, `listSiteAdminUserIds` und alle Helfer entfernen, die nur von diesen aufgerufen werden. `check` liefert `{ action, blocked, violations }`, `evaluatePackage` weder `allowUiBypass`, `warningMessage`, `workflowId`, `currentStepId`, `actionStepIds` noch `studioAction`. Klassen-Doc und Doc von `evaluatePackage` nachziehen, nicht mehr benötigte Konstruktor-Parameter entfernen. Prüfen, dass `grep -nE "auditLogService|notificationService|commentDao|allowUiBypass|warningMessage" WorkflowBypassService.groovy` nichts mehr findet
- [x] 1.2 In `WorkflowContext` die Verdrahtung von `WorkflowBypassService` an den neuen Konstruktor anpassen
- [x] 1.3 Die REST-Scripts `workflow-bypass/acknowledge.post.groovy` und `workflow-bypass/record-action.post.groovy` löschen. In `AuditOperation` `WORKFLOW_BYPASS_ACKNOWLEDGED` und `WORKFLOW_BYPASS_ACTION` entfernen. Prüfen, dass `grep -rn "WORKFLOW_BYPASS_\|recordAcknowledgements\|recordBypassActions" authoring/scripts` nichts mehr findet
- [x] 1.4 Docs bereinigen: `docs/WORKFLOW_BYPASS_GUARD.md` auf den Blockiermodus reduzieren (Abschnitte Acknowledge mode, Workflow configuration, Audit trail, Notifications, die beiden POST-Endpunkte, Intercept flow), in `docs/API_CONTRACT.md` die Abschnitte `acknowledge.json` und `record-action.json` entfernen und die Antwort von `check.json` mit `blocked` beschreiben, in `docs/AUDIT_LOG.md` die beiden Operationen, in `docs/NOTIFICATIONS.md` den Auslöser Workflow bypass, in `docs/FUNCTIONAL_SPEC.md`, `docs/EXTENSIONS.md`, `docs/POTENTIAL_REQUIREMENTS.md`, `docs/ARCHITECTURE_DIAGRAM.md` und `README.md` die Bezüge auf Bestätigen, Audit und Benachrichtigung einer Umgehung. Prüfen, dass `grep -rniE "acknowledge|record-action|workflow_bypass_|bypass alert|bypass trigger" docs README.md` nur noch fachfremde Treffer findet

## 2. Backend: Workflow-Felder

- [x] 2.1 In `WorkflowDefinitionSupport` `allowsUiBypass` entfernen und in `toWorkflowDto` `description`, `bypassWarningMessage` und `allowUiBypass` nicht mehr ausgeben
- [x] 2.2 In `WorkflowDefinitionService` `description` aus `listDefinitionSummaries` und `createWorkflow` (samt Parameter) entfernen und in `saveWorkflowDefinition` `description`, `bypassWarningMessage` und `allowUiBypass` nicht mehr in die geschriebene Definition übernehmen. In `WorkflowAdminService.createWorkflow` den Parameter `description` entfernen, in `WorkflowBoardService.toWorkflowDto` das Feld `description`
- [x] 2.3 In `admin/workflow/create.get.groovy` das Lesen von `params.description` entfernen, in `admin/workflow/save.post.groovy` `description` aus dem Fallback-Body. Prüfen, dass `grep -rnE "allowUiBypass|bypassWarningMessage|definition\.description|workflowFields\?\.description|params\.description" authoring/scripts` nur noch Paket-Treffer (`workflow-package/`) findet
- [x] 2.4 In `authoring/config/studio/workflow/definitions/editorial.workflow.json` das Feld `description` entfernen. Die Datei ist weiterhin gültiges JSON (`jq . editorial.workflow.json`)
- [x] 2.5 Docs bereinigen: in `docs/WORKFLOW_DEFINITIONS.md` das Feld `description` der Wurzelebene und die Tabelle mit `allowUiBypass` und `bypassWarningMessage` im Abschnitt „Workflow bypass guard“, in `docs/API_CONTRACT.md` `description`, `allowUiBypass` und `bypassWarningMessage` in den Workflow-Feldern, im Beispiel-JSON der Workflow-Antworten und beim Parameter von `admin/workflow/create`. Ein Hinweis, dass alte Definitionen diese Felder beim nächsten Speichern verlieren, steht in `docs/WORKFLOW_DEFINITIONS.md`

## 3. Schema

- [x] 3.1 In `SchemaMigrator` `applyV020` wie in `design.md` beschrieben anlegen (zwei `DELETE`, Doc-Block), `LATEST_SCHEMA_VERSION` auf 20 setzen und V020 mit der Bedingung `current < 20` und `recordVersion(sql, 20, 'Remove workflow bypass records')` an V019 anschließen
- [x] 3.2 `authoring/scripts/sql/crafter-workflow/V020__remove_workflow_bypass_records.sql` als Abbild von `applyV020` anlegen, im Format von `V019__remove_legacy_workflow_tables.sql`
- [x] 3.3 In `docs/DATABASE_SCHEMA.md` V020 in die Versionsübersicht aufnehmen und den Versionsbereich nachziehen, in `docs/ARCHITECTURE_DIAGRAM.md` V020 im Migrationsdiagramm ergänzen

## 4. Frontend: Guard

- [x] 4.1 In `api/bypassApi.ts` `acknowledgeWorkflowBypass` und `recordWorkflowBypassAction` entfernen, in `WorkflowBypassCheckResult` `requiresAcknowledgement` und `allowUiBypass` durch `blocked` ersetzen, in `WorkflowBypassViolation` `allowUiBypass`, `warningMessage`, `workflowId`, `currentStepId` und `studioAction` entfernen
- [x] 4.2 In `WorkflowBypassGuard.tsx` die in `design.md` genannten States, Refs, Callbacks und Zweige zum Bestätigen und Aufzeichnen entfernen, ebenso `crafterwfBypassAcknowledged` im Typ `PublishDialogState`. `parseBypassCheckResult` und die Auswertung der Antwort lesen `blocked`. Doc-Blöcke der bearbeiteten Einheiten nachziehen
- [x] 4.3 In `WorkflowBypassDialog.tsx` die Props `allowUiBypass`, `acknowledging` und `onConfirm`, den Bestätigungszweig, den `Alert` mit `warningMessage` und die Messages `bypassWarningTitle`, `bypassWarningText`, `acknowledgeLabel` und `continue` entfernen, unbenutzte Imports mit. Doc-Block auf das reine Blockieren anpassen
- [x] 4.4 In `api/auditApi.ts` die beiden Operationswerte, in `AuditLogTab.tsx` die beiden Filteroptionen samt Messages entfernen
- [x] 4.5 In `i18n/translations/de.json` die Einträge der entfernten Messages aus 4.3 und 4.4 löschen. Prüfen, dass `grep -rnE "acknowledge|recordWorkflowBypassAction|requiresAcknowledgement|warningMessage|workflow_bypass_|crafterwfBypassAcknowledged|bypassWarning|operationBypass" src/packages/crafterwf-board-components/src` nichts mehr findet. Typecheck und Unit-Tests laufen laut Abschnitt „Frontend-Build“ der `CLAUDE.md` fehlerfrei

## 5. Frontend: Workflow-Editor und Beschreibung

- [x] 5.1 In `WorkflowEditorDialog.tsx` das Akkordeon „Workflow details & guard settings“, die States `description`, `bypassWarningMessage` und `allowUiBypass` samt Laden und Speichern, die Messages `detailsAndGuardSettings`, `allowUiBypass`, `guardMessage` und `guardMessageHelp` und danach unbenutzte Imports entfernen
- [x] 5.2 In `WorkflowsTab.tsx` die Beschreibung unter dem Namen entfernen und `createWorkflow` ohne Beschreibung aufrufen, in `ActiveWorkflowsToolbarButton.tsx` das `secondary` des Listeneintrags
- [x] 5.3 In `api/adminApi.ts` `description` aus `WorkflowSummary` und `WorkflowDetail.workflow`, `bypassWarningMessage` und `allowUiBypass` aus `WorkflowDetail.workflow` und den Parameter `description` aus `createWorkflow` entfernen, in `api/workflowApi.ts` `description` aus `BoardApiResponse.workflow`
- [x] 5.4 In `i18n/translations/de.json` die Einträge der Messages aus 5.1 löschen. Prüfen, dass `grep -rnE "allowUiBypass|bypassWarningMessage|guardMessage|detailsAndGuardSettings|workflow\.description" src/packages/crafterwf-board-components/src` nichts mehr findet. Typecheck und Unit-Tests laufen laut Abschnitt „Frontend-Build“ der `CLAUDE.md` fehlerfrei

## 6. Testsuiten

- [x] 6.1 In `scripts/tests/endpoints.manifest.json` die Einträge `workflow-bypass/acknowledge` und `workflow-bypass/record-action` und den Parameter `description` von `admin/workflow/create` entfernen und die Beschreibung von `workflow-bypass/check` anpassen
- [x] 6.2 In `suites/20-mutations-workflow-package.sh` die Prüfung auf `requiresAcknowledgement` durch `blocked` ersetzen und `allowUiBypass` aus dem Speichern des Guard-Workflows entfernen, in `suites/24-mutations-admin.sh` das Setzen und Prüfen von `allowUiBypass` entfernen, in `lib/fixtures.sh` die Beschreibung beim Anlegen des Test-Workflows entfernen
- [x] 6.3 In `scripts/tests/README.md` die Bezüge auf `allowUiBypass`, `acknowledge` und `record-action` entfernen. Prüfen, dass `grep -rnE "allowUiBypass|acknowledge|record-action|requiresAcknowledgement" scripts/tests` nichts mehr findet

## 7. Verifikation

- [x] 7.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laufen laut den Abschnitten „Frontend-Build“ und „Änderung ins laufende Crafter bringen“ der `CLAUDE.md` fehlerfrei durch
- [x] 7.2 Laut Abschnitt „Änderung prüfen“ der `CLAUDE.md`: Der Schema-Status meldet Version 20 und `installed: true`, die Smoke-Suite und die Mutations-Suiten 20 und 24 sind grün, die Logs zeigen keine Exception, `workflow-bypass/check` liefert `blocked` ohne `allowUiBypass`, `admin/workflow/get` liefert weder `description` noch Guard-Felder, und `workflow-bypass/acknowledge` existiert nicht mehr
- [x] 7.3 Der Abgleich aus `design.md` (Risiko „Verwaiste Verweise“) über `authoring/scripts`, `src/packages/*/src`, `scripts/tests`, `docs` und `README.md` findet nur noch V020, dessen Abbild und fachfremde Treffer
