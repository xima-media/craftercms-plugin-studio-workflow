# Tasks

## 1. Schritt-Aktion `remove_package` im Backend

- [x] 1.1 In `StepActionType` `ARCHIVE_PACKAGE` durch `REMOVE_PACKAGE = 'remove_package'` ersetzen, `isArchiveAction` zu `isRemoveAction` umbenennen, Label „Remove package“, Docs nachziehen; prüfen mit erweiterten Fällen in `StepActionTypeSpec` (`./gradlew test`)
- [x] 1.2 Aufrufer in `WorkflowDefinitionService` (Verwerfen des Erfolgsschritts, `resolveSuccessStepId`) und `WorkflowDefinitionSupport` auf `REMOVE_PACKAGE` / `isRemoveAction` umstellen; prüfen mit angepassten Fällen in `WorkflowDefinitionSupportSpec` und `WorkflowBypassServiceSpec`
- [x] 1.3 `docs/WORKFLOW_DEFINITIONS.md` und `docs/WORKFLOW_BYPASS_GUARD.md` auf `remove_package` umstellen; prüfen, dass `grep -n archive_package docs/` nichts findet

## 2. Löschpfad für Pakete

- [x] 2.1 `AuditOperation.PACKAGE_REMOVED = 'package_removed'` ergänzen; prüfen mit `./gradlew compileGroovy`
- [x] 2.2 `WorkflowPackageDao.archive` durch `delete` ersetzen, das in `inTransaction` Benachrichtigungen und Kommentare mit Ziel `workflow_package`, Content-Referenzen und das Paket löscht; prüfen mit `./gradlew compileGroovy`
- [x] 2.3 `WorkflowPackageService.archivePackage` durch `removePackage(siteId, workflowPackageId, userId, username, stepName)` ersetzen, das Titel vor dem Löschen liest und nach dem Commit `package_removed` protokolliert; Klassen-Doc nachziehen; prüfen mit `./gradlew compileGroovy`
- [x] 2.4 `movePackage` und `createPackageInWorkflow` geben für ein entferntes Paket nur `id`, `removed: true` und das Ergebnis der Schritt-Aktion zurück, statt `requirePackage` auf ein gelöschtes Paket aufzurufen; prüfen mit `./gradlew compileGroovy`
- [x] 2.5 In `WorkflowStepActionService` `executeArchiveAction` zu `executeRemoveAction` umbauen, das `removePackage` mit einer Notiz samt Schrittnamen aufruft, Log-Texte und Klassen-Doc anpassen; prüfen mit angepasstem `WorkflowStepActionServiceSpec` (Erfolg ruft `removePackage`, Fehler führt zu `failAndRevert`)
- [x] 2.6 `WorkflowContext.requireJsonBody(request)` ergänzen, das ungültiges JSON mit `InvalidInputException` (`INVALID_PARAMETER`, `params.name = 'body'`) ablehnt und für einen leeren Body eine leere Map liefert. `parseJsonBody` mit `@Deprecated` und einem `@deprecated` markieren, das auf `requireJsonBody` verweist. REST-Script `workflow-package/archive.get.groovy` löschen und `workflow-package/remove.post.groovy` nach dem Abschnitt „REST-Endpunkte“ der `CLAUDE.md` anlegen (`RestEndpoint.handle`, `siteId` in der Query, JSON-Body über `requireJsonBody` mit `workflowPackageId`, Antwort `[removed: true, workflowPackageId: …]`); prüfen mit `./gradlew compileGroovy` und Abschnitt 7
- [x] 2.7 Integrationstests: in `WorkflowPackageApiSpec` den Archiv-Test löschen und Tests ergänzen, dass `workflow-package/remove` über `StudioApi.postJson` Paket, Paket-Kommentar und Benachrichtigung löscht, einen Kommentar am Inhalt stehen lässt und einen Audit-Eintrag `package_removed` mit Titel erzeugt, dazu Fälle für 400 `MISSING_PARAMETER`, 400 `INVALID_PARAMETER` bei kaputtem Body und 404 `PACKAGE_NOT_FOUND`, nach dem Entfernen liefert `workflow-package/get` 404 `PACKAGE_NOT_FOUND`; `TestFixtures.cleanup` auf `workflow-package/remove` per POST umstellen; laufen in Abschnitt 7
- [x] 2.8 `docs/API_CONTRACT.md` (Endpunkt `workflow-package/remove` als POST mit JSON-Body, in der Liste der umgebauten Endpunkte, den Absatz „HTTP methods“ so ändern, dass er nicht mehr nur die beiden `save.post.groovy` als POST-Endpunkte nennt, `stepActionFailed`-Text, `removed` in der Move-Antwort), `docs/AUDIT_LOG.md` (`package_removed`), `docs/AUTHORIZATION.md`, `docs/FUNCTIONAL_SPEC.md` und `docs/CANONICAL_MODEL.md` auf Entfernen statt Archivieren umstellen; prüfen, dass `grep -niE "archiv" docs/` für Pakete keinen Treffer mehr liefert

## 3. Status entfernen und Workflow-Löschen umbauen

- [x] 3.1 In `SchemaMigrator` `LATEST_SCHEMA_VERSION` auf 21 setzen und `applyV021` ergänzen, das archivierte Pakete samt abhängigen Daten löscht, die Indizes mit `status` und die Spalten idempotent entfernt, einen Index auf `workflow_id` anlegt und den Fälligkeits-Index ohne `status` neu anlegt. Die Basis-Definition aus V001 bleibt, weil V010 und V015 `status` noch brauchen; Statusprüfung um „Spalte `status` existiert nicht“ erweitern; prüfen mit `./gradlew compileGroovy`
- [x] 3.2 Alle `status = 'active'`-Bedingungen in `WorkflowPackageDao` und `WorkflowPackageAttachmentDao` entfernen, `countActiveByWorkflow`/`countActiveByStep` zu `countByWorkflow`/`countByStep` umbenennen und Aufrufer (`WorkflowAdminService` u. a.) nachziehen; prüfen mit `./gradlew compileGroovy` und `./gradlew test`
- [x] 3.3 `admin/workflow/delete` nach dem Abschnitt „REST-Endpunkte“ der `CLAUDE.md` umbauen: `WORKFLOW_HAS_PACKAGES` und `WORKFLOW_NOT_FOUND` in `ApiErrorCode` ergänzen, `delete.get.groovy` durch `delete.post.groovy` in `RestEndpoint.handle` mit `requireJsonBody` ersetzen, `WorkflowAdminService.deleteWorkflow` wirft `ConflictException` mit `WORKFLOW_HAS_PACKAGES` und `params.packageCount`, `WorkflowDefinitionService.loadDefinition` wirft `NotFoundException` mit `WORKFLOW_NOT_FOUND` und `params.workflowId`, Docs nachziehen; prüfen mit `./gradlew compileGroovy`
- [x] 3.4 Im Frontend `deleteWorkflow` in `adminApi.ts` auf `pluginApiPost` umstellen und in `WorkflowsTab` Fehler über `formatPluginApiError` anzeigen, Meldungen für `WORKFLOW_HAS_PACKAGES` und `WORKFLOW_NOT_FOUND` in `pluginErrorMessages.ts` und `de.json` ergänzen; Tests in `adminApi.test.ts` (Methode POST, Body) und `pluginErrorMessages.test.ts` ergänzen (`npm test`, `npm run typecheck`)
- [x] 3.5 `AdminWorkflowApiSpec` auf POST umstellen, Fälle für 200, 409 `WORKFLOW_HAS_PACKAGES` mit `packageCount` und 404 `WORKFLOW_NOT_FOUND` prüfen, `TestFixtures.cleanup` löscht Workflows per POST; laufen in Abschnitt 7
- [x] 3.6 `status` aus allen Paket-DTOs in `WorkflowPackageService` und aus dem Interface in `src/crafterwf-widget-bundle/api/workflowApi.ts` entfernen, ebenso aus den Fixtures in `workflowApi.test.ts` und `WorkflowStepActionServiceSpec`, ohne das Fehlen eigens zu testen; prüfen mit `npm run typecheck`, `npm test` und `./gradlew test`
- [x] 3.7 Integrationstest in `SchemaApiSpec`, dass der Schema-Status Version 21 meldet; läuft in Abschnitt 7
- [x] 3.8 `docs/API_CONTRACT.md` (`admin/workflow/delete` als POST mit seinen Fehlercodes, in der Liste der umgebauten Endpunkte), `docs/DATABASE_SCHEMA.md` (Spalten von `wf_workflow_package`, Version 21 mit Hinweis auf gelöschte archivierte Pakete), `docs/ARCHITECTURE_DIAGRAM.md` (Migrationskette) und `docs/API_CONTRACT.md` (Paketfelder) nachziehen; prüfen, dass `grep -nE "closed_on|status.*archived" docs/` keinen Treffer zu Paketen liefert

## 4. `workflow-package/create` und `workflow-package/move` nach dem Vertrag

- [x] 4.1 `STEP_NOT_FOUND` und `ADD_PACKAGE_NOT_ALLOWED` in `ApiErrorCode` ergänzen. `WorkflowDefinitionService.findStep` und `findStepByIdInSite` werfen `NotFoundException` mit `STEP_NOT_FOUND` und `params.workflowStepId`, `createPackageInWorkflow` wirft `ConflictException` mit `ADD_PACKAGE_NOT_ALLOWED` und `params.workflowStepId`, Docs der Methoden nachziehen; prüfen mit `./gradlew compileGroovy` und `./gradlew test`
- [x] 4.2 `create.get.groovy` durch `create.post.groovy` und `move.get.groovy` durch `move.post.groovy` ersetzen, beide in `RestEndpoint.handle` mit `requireJsonBody`. `create` liest `workflowStepId` (Pflicht), `title`, `description` und `coverColor` mit den bisherigen Vorgaben, `move` liest `workflowPackageId` und `workflowStepId` (Pflicht) und `index` (Vorgabe 0). Die Aliase `cardId`, `listId` und `color` entfallen; prüfen mit Abschnitt 7
- [x] 4.3 Im Frontend `createPackage` und `movePackage` in `workflowApi.ts` auf `pluginApiPost` umstellen, die das Ergebnis ohne Studios Hülle liefern. `Board.tsx` (`addCardToList`, `moveCard`) und `utils/activeWorkflows.ts` lesen das Ergebnis direkt und zeigen Fehler über `formatPluginApiError`, `getPackageActionFailureMessage` an das ungehüllte Ergebnis anpassen, falls nötig. Doc-Blöcke nachziehen; Tests in `workflowApi.test.ts` für URL, Methode POST und Body; prüfen mit `npm test` und `npm run typecheck`
- [x] 4.4 Meldungen für `STEP_NOT_FOUND` und `ADD_PACKAGE_NOT_ALLOWED` in `pluginErrorMessages.ts` und `de.json` ergänzen, Tests in `pluginErrorMessages.test.ts`; prüfen mit `npm test`
- [x] 4.5 Integrationstests: `TestFixtures` legt Pakete per `postJson` an, die Verschiebe-Tests in `WorkflowPackageApiSpec` nutzen `postJson`. Neue Fälle für `create` mit 409 `ADD_PACKAGE_NOT_ALLOWED`, 404 `STEP_NOT_FOUND` und 400 `MISSING_PARAMETER`, für `move` mit 404 `PACKAGE_NOT_FOUND`, 404 `STEP_NOT_FOUND`, 400 `MISSING_PARAMETER` und dem Verschieben auf einen Entfernen-Schritt mit `removed: true`; laufen in Abschnitt 7
- [x] 4.6 `docs/API_CONTRACT.md`: `workflow-package/create` und `workflow-package/move` als POST mit JSON-Body und ihren Fehlercodes beschreiben, in die Liste der umgebauten Endpunkte aufnehmen, Aliase streichen

## 5. Oberfläche

- [x] 5.1 In `stepActions.ts` den Typ, die Konstante und die Option auf `remove_package` mit Message `stepActions.removePackage` („Remove package“) umstellen, `isArchiveStepAction` zu `isRemoveStepAction` umbenennen; `stepActions.test.ts` anpassen; prüfen mit `npm test`
- [x] 5.2 `WorkflowEditorDialog.tsx` und `WorkflowStepsFlowView.tsx` auf die neuen Namen umstellen, Hinweis `workflowEditorDialog.removeActionHint` („Removing deletes the package permanently from the workflow. No success step is used.“); prüfen mit `npm run typecheck`
- [x] 5.3 In `Board.tsx` `confirmArchiveStepAction` durch `confirmRemoveStepAction` ersetzen, Text nennt das endgültige Entfernen aus dem Workflow; prüfen mit `npm run typecheck`
- [x] 5.4 In `CardActions.tsx` den Menüpunkt `cardActions.removePackage` („Remove package“) mit Bestätigungsdialog vor dem Aufruf von `removePackage` umsetzen, `archivePackage` in `workflowApi.ts` durch `removePackage` ersetzen, das `workflow-package/remove` über `pluginApiPost` aufruft und Fehler über `formatPluginApiError` zeigt, Doc-Blöcke nachziehen; `SHOW_PACKAGE_ACTIONS` bleibt `false`; Test in `workflowApi.test.ts` für URL, Methode POST und Body ergänzen; prüfen mit `npm test`
- [x] 5.5 Text von `workflowsTab.deleteBlocked` auf Entfernen oder Verschieben ändern
- [x] 5.6 `de.json` nachziehen: alte Paket-Archiv-Keys entfernen, neue Keys mit „Paket entfernen“ und deutschen Texten ergänzen, `deleteBlocked` anpassen; prüfen mit `translations.test.ts` über `npm test`
- [x] 5.7 `docs/WORKFLOW_DEFINITIONS.md` und `docs/FUNCTIONAL_SPEC.md` an die Bezeichnungen der Oberfläche (Editor, Board-Dialog, Menüpunkt) angleichen; prüfen durch Abgleich der Texte mit `de.json` und den `defaultMessage`s

## 6. Aufräumen

- [x] 6.1 `pluginGet` und `pluginPost` in `pluginHttp.ts` mit `@deprecated` markieren, das auf `pluginApiGet` bzw. `pluginApiPost` verweist. `pluginDelete` löschen, weil `deleteWorkflow` sein letzter Aufrufer war. Den Kommentar zu unzuverlässigem POST-Routing streichen; prüfen mit `npm run typecheck`
- [x] 6.2 Die ungenutzte private Methode `RecycleBinService.ensureParentFolders` löschen, vorher bestätigen, dass es keinen Aufruf gibt; prüfen mit `./gradlew compileGroovy` und `./gradlew test`
- [x] 6.3 Den ungenutzten Typ `PackageComment` in `workflowApi.ts` löschen, vorher bestätigen, dass es keinen Aufruf gibt; prüfen mit `npm run typecheck`
- [x] 6.4 In `WorkflowStepFlowNode.tsx` den Rahmen ohne Kurzformen setzen, die Farben je Seite (`borderTopColor` für die Schrittfarbe, `borderRightColor`, `borderBottomColor` und `borderLeftColor` für die Auswahl), damit das Auswählen eines Schritts dessen Farbe nicht überschreibt; prüfen mit `npm run typecheck` und im Editor

## 7. Abschlussprüfung

- [x] 7.1 Prüfungen ohne Crafter laut `CLAUDE.md`, Abschnitte „Frontend-Build“ und „Änderung prüfen“: Typecheck, Vitest, Formatierungsprüfung und Groovy-Unit-Specs laufen fehlerfrei
- [x] 7.2 Build und Update laut `CLAUDE.md`, Abschnitt „Änderung ins laufende Crafter bringen“, laufen fehlerfrei durch
- [x] 7.3 Schema über `admin/schema/install` auf Version 21 bringen (derselbe Aufruf wie Project Tools → Crafter Workflow) und über `admin/schema/status` prüfen, dass Version 21 aktiv ist
- [x] 7.4 `./gradlew integrationTest` laut Abschnitt „Änderung prüfen“ läuft fehlerfrei, die Container-Logs zeigen keine Exception aus `[crafterwf]`
- [x] 7.5 `grep -rniE "archive_?package|archivePackage|isArchive" authoring src docs test` liefert keinen Treffer mehr

## 8. Nachträge aus der Abnahme

- [x] 8.1 Abbildung des Altwerts `archive_package` in `StepActionType` und `stepActions.ts` samt Tests und Doku-Erwähnung entfernen; prüfen mit `./gradlew test` und `npm test`
- [x] 8.2 `movePackage` schreibt `package_step_changed` direkt nach dem Verschieben und vor der Schritt-Aktion, die Notiz eines Fehlschlags mit Zurückverschieben nennt das Zurückverschieben; `docs/AUDIT_LOG.md` und `docs/API_CONTRACT.md` nachziehen; Integrationstest, dass beim Entfernen-Schritt beide Einträge entstehen, die Reihenfolge sichert der Code, weil Einträge derselben Sekunde über die API nicht stabil sortiert sind; prüfen mit `./gradlew integrationTest`
- [x] 8.3 Löschen-Button in `WorkflowsTab.tsx` nicht mehr deaktivieren, bei Paketen und bei einem Serverfehler einen Dialog „Workflow cannot be deleted“ mit dem Grund zeigen, `deleteBlocked` nennt die Paketanzahl, `de.json` nachziehen; prüfen mit `npm run typecheck` und `npm test`
- [x] 8.4 Die 71 Testpakete der alten curl-Suite auf den Schritten `crafterwf-guard-*` der lokalen Site über `workflow-package/remove` entfernen; prüfen mit `admin/workflow/list`, dass `packageCount` dem Board entspricht
- [x] 8.5 Rückfrage vor dem Löschen eines Workflows, Hinweis bei blockiertem Löschen und Rückfrage vor „Paket entfernen“ in `CardActions.tsx` über Studios `ConfirmDialog` statt `window.confirm` und eigenem MUI-Dialog, Texte in Titel und Body geteilt, `de.json` nachziehen; prüfen mit `npm run typecheck`, `npm test` und im Studio
