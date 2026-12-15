# Design

## Context

Heute endet ein Paket über `WorkflowPackageService.archivePackage`, aufgerufen von der Schritt-Aktion in `WorkflowStepActionService.executeArchiveAction`, vom REST-Script `workflow-package/archive.get.groovy` und vom ausgeblendeten Menüpunkt in `CardActions.tsx`. `WorkflowPackageDao.archive` setzt nur `status = 'archived'` und `closed_on`. Alle lesenden Abfragen filtern deshalb auf `status = 'active'` (`WorkflowPackageDao`, `WorkflowPackageAttachmentDao`).

Abhängige Daten hängen ohne Fremdschlüssel am Paket: `wf_workflow_package_content_ref` über `workflow_package_id`, `wf_comment` und `wf_notification` über `target_type = 'workflow_package'` und `target_id`, `wf_audit_log` über `target_type = 'package'`.

`WorkflowDb.inTransaction` steht für zusammenhängende Schreibvorgänge bereit. Die letzte Schema-Version ist 20.

## Goals / Non-Goals

**Goals:**
- Ein Löschpfad für Pakete, den Schritt-Aktion, REST-Endpunkt und Menü gemeinsam nutzen.
- Atomares Löschen: entweder ist das Paket mit allen abhängigen Daten weg oder es bleibt vollständig erhalten.
- Kein Status-Konzept mehr an Paketen, weder in Schema noch in Abfragen oder DTOs.

**Non-Goals:**
- Archivieren von Kommentaren und Benachrichtigungen bleibt, wie es ist.
- Archivieren von Inhalten (die eigentliche Anforderung) ist nicht Teil dieses Changes.
- Das Paket-Aktionsmenü wird nicht eingeblendet.
- Endpunkte, deren Antwort nur das Feld `status` verliert (`workflow-package/details`, `update-title`, `update-description`, `update-due-on`, `packages-by-content`, `workflow/board` u. a.), werden nicht umgebaut. Das Weglassen eines Feldes ändert weder Aufruf noch Fehlerverhalten, ihr Umbau folgt gesammelt mit den übrigen einfachen Endpunkten.

## Decisions

**Ein Löschpfad in `WorkflowPackageService.removePackage`.** Er ersetzt `archivePackage` und nimmt optional den Namen des Schritts entgegen, damit die Schritt-Aktion ihn in die Audit-Notiz schreiben kann. Ein eigener Pfad je Aufrufer würde Umfang und Protokollierung auseinanderlaufen lassen.

**Löschen in einer Transaktion im DAO.** `WorkflowPackageDao.delete` löscht in `inTransaction` nacheinander Benachrichtigungen und Kommentare mit dem Paket als Ziel, Content-Referenzen und zuletzt das Paket. Die Abfragen auf `wf_comment` und `wf_notification` liegen bewusst dort und nicht in `CommentDao` und `NotificationDao`, weil nur so alle Statements dieselbe Verbindung und Transaktion nutzen. Fremdschlüssel mit `ON DELETE CASCADE` scheiden aus, weil Kommentare und Benachrichtigungen polymorph über `target_type` verweisen.

**Audit-Eintrag nach dem Commit.** `removePackage` liest Titel und Schritt vor dem Löschen und schreibt den Eintrag `package_removed` (neue Konstante `AuditOperation.PACKAGE_REMOVED`, Ziel `AuditTargetType.PACKAGE`) erst nach erfolgreicher Transaktion. Schlägt das Löschen fehl, entsteht kein Eintrag. Der bisherige Eintrag `package_modified` mit „Archived package“ entfällt.

**Schritt-Aktion `remove_package`.** `StepActionType.ARCHIVE_PACKAGE` wird zu `REMOVE_PACKAGE = 'remove_package'`, `isArchiveAction` zu `isRemoveAction`, das Label zu „Remove package“. Für den Altwert `'archive_package'` gibt es keine Abbildung, weder in `normalize` noch in `normalizeStepActionType` im Frontend. 1.0.0 ist nicht ausgeliefert, und Kompatibilitätscode für Daten aus der Entwicklung bliebe dauerhaft im Produktivcode. Ein Schritt mit dem Altwert gilt wie jeder unbekannte Wert als Schritt ohne Aktion.

**Antwort von `movePackage` nach dem Entfernen.** Das Paket existiert danach nicht mehr, `findById` liefert null. `movePackage` gibt in diesem Fall nur `id`, `removed: true` und das Ergebnis der Schritt-Aktion zurück. Das Board lädt nach jedem Verschieben ohnehin neu und braucht keine weiteren Felder.

**Reihenfolge im Audit-Log.** `movePackage` schreibt `package_step_changed` direkt nach dem Verschieben und vor der Schritt-Aktion. Danach folgt deren Ergebnis: `package_step_action` bei Erfolg und Fehlschlag, `package_removed` beim Entfernen. Das automatische Zurückverschieben nach einem Fehlschlag bekommt keinen eigenen Eintrag, die Notiz des Fehlschlags nennt es. Ein Folgeschritt nach erfolgreichem Veröffentlichen ist ein eigenes Verschieben und wird ebenso protokolliert.

**Löschen eines Workflows mit Paketen.** Der Button in Project Tools bleibt bedienbar. Meldet die Liste Pakete, zeigt `WorkflowsTab` ohne Serveraufruf einen Dialog mit der Anzahl. Lehnt der Server mit einem Fehler ab, etwa 409 nach einem gleichzeitigen Anlegen, zeigt derselbe Dialog den Text aus `formatPluginApiError`. Rückfrage und Hinweis nutzen Studios `ConfirmDialog` aus `@craftercms/studio-ui`, ebenso die Rückfrage vor „Paket entfernen“ im Kartenmenü, statt `window.confirm` oder eines eigenen MUI-Dialogs.

**Fehlerfall der Schritt-Aktion.** Wie bisher führt ein Fehler über `failAndRevert` zum Zurückschieben auf den vorherigen Schritt. Da die Transaktion zurückgerollt ist, ist das Paket dabei vollständig erhalten.

**REST `workflow-package/remove.post.groovy`.** Ersetzt `archive.get.groovy`. Ein Aufruf, der Daten löscht, gehört nicht auf GET, wo Parameter in Logs landen und ein Prefetch ihn auslösen kann. Das Script folgt dem Endpunkt-Vertrag aus dem Change `rest-endpoint-contract` (Abschnitt „REST-Endpunkte“ der `CLAUDE.md`): es läuft in `RestEndpoint.handle`, liest `siteId` über `WorkflowContext.requireSiteId` aus der Query und `workflowPackageId` über `WorkflowContext.requireJsonBody` und `RestParams` aus dem Body und antwortet mit `[removed: true, workflowPackageId: …]`. Fehlt die ID, antwortet es mit 400 `MISSING_PARAMETER`, eine unbekannte ID ergibt über `requirePackage` 404 `PACKAGE_NOT_FOUND`. Wer per GET aufruft, trifft kein Script, Studio antwortet selbst. Der Alias `cardId` aus `archive.get.groovy` entfällt. Im Frontend ruft `removePackage` den Endpunkt über `pluginApiPost` auf und zeigt Fehler über `formatPluginApiError`.

**JSON-Body über `WorkflowContext.requireJsonBody`.** `parseJsonBody` liefert bei ungültigem JSON eine Map mit `__invalidJson`, die nur die beiden alten `save.post.groovy` auswerten. Ein Script nach dem Vertrag würde daraus 400 `MISSING_PARAMETER` machen und den eigentlichen Fehler verschweigen. Die neue Methode `requireJsonBody(request)` wirft stattdessen `InvalidInputException` mit `INVALID_PARAMETER` und `params.name = 'body'`, ein leerer Body ergibt eine leere Map. Alle POST-Scripts dieses Changes nutzen sie. `parseJsonBody` bleibt für die beiden alten Scripts unverändert.

**`workflow-package/create` und `workflow-package/move` nach dem Endpunkt-Vertrag.** Beide Antworten ändern sich durch das Entfernen (`removed: true`), nach der Übergangsregel werden sie deshalb hier umgebaut. Der Umbau ist klein: je ein Script, je eine Funktion in `workflowApi.ts` und drei Aufrufstellen im Frontend. `create.post.groovy` liest `workflowStepId`, `title`, `description` und `coverColor` aus dem JSON-Body, mit den bisherigen Vorgaben `'New Package'`, `''` und `'blue'`. `move.post.groovy` liest `workflowPackageId`, `workflowStepId` und `index` (Vorgabe 0). Die Aliase `cardId`, `listId` und `color` entfallen, das Frontend sendet sie nicht. `WorkflowDefinitionService.findStep` und `findStepByIdInSite` werfen für einen unbekannten Schritt `NotFoundException` mit `STEP_NOT_FOUND` und `params.workflowStepId`, `createPackageInWorkflow` wirft für einen Schritt ohne Anlegen `ConflictException` mit `ADD_PACKAGE_NOT_ALLOWED` und `params.workflowStepId`. Ein an Übergangs- oder Inhaltsregeln gescheitertes Verschieben bleibt eine Erfolgsantwort mit `moveBlocked`, weil es ein fachliches Ergebnis ist und das Board es so auswertet. Im Frontend rufen `createPackage` und `movePackage` die Endpunkte über `pluginApiPost` auf und liefern das Ergebnis ohne Studios Hülle. `Board.tsx` und `activeWorkflows.ts` lesen es direkt und zeigen Fehler über `formatPluginApiError`.

**Schema-Version 21.** `applyV021` löscht zuerst die Pakete mit `status = 'archived'` samt abhängigen Daten nach denselben Regeln wie `WorkflowPackageDao.delete`, danach entfernt es die Indizes `idx_workflow_package_workflow_status` und `idx_workflow_package_due` (beide enthalten `status`) sowie die Spalten `status` und `closed_on`, legt einen Index auf `(workflow_id)` an und `idx_workflow_package_due` neu auf `(site_id, due_on)`. Die Basis-Tabellendefinition aus V001 bleibt unverändert, weil V010 und V015 bei einer Neuinstallation noch auf `status` zugreifen. Auch dort entfernt erst V021 die Spalte. `applyV021` prüft vor jedem Schritt, ob Spalte und Index existieren, und läuft auch, wenn die Version stimmt, aber `status` noch existiert. Die Statusprüfung des Migrators bekommt eine Bedingung, dass `status` nicht mehr existiert.

**Abfragen ohne Statusfilter.** Alle `status = 'active'`-Bedingungen in `WorkflowPackageDao` und `WorkflowPackageAttachmentDao` entfallen. `countActiveByWorkflow` und `countActiveByStep` werden zu `countByWorkflow` und `countByStep`. `toPackageDto` und die übrigen DTO-Builder verlieren `status`, das Frontend-Interface in `workflowApi.ts` ebenso. Tests, die `status` lesen oder in Fixtures setzen, verlieren das Feld. Dass es fehlt, wird nicht eigens getestet.

**`admin/workflow/delete` nach dem Endpunkt-Vertrag.** Der Change berührt den Endpunkt über `WorkflowAdminService.deleteWorkflow`, der Umbau ist klein und wird deshalb hier erledigt. `delete.get.groovy` wird zu `delete.post.groovy` in `RestEndpoint.handle` und liest `siteId` aus der Query und `workflowId` aus dem JSON-Body. `deleteWorkflow` wirft `ConflictException` mit `WORKFLOW_HAS_PACKAGES` und `params.packageCount` statt `IllegalStateException`. `WorkflowDefinitionService.loadDefinition` wirft für eine fehlende Definition `NotFoundException` mit `WORKFLOW_NOT_FOUND` und `params.workflowId`. Nicht umgebaute Endpunkte, die `loadDefinition` oder `findStep` nutzen, antworten dadurch weiter mit 500, wie bisher. Die neuen Codes `WORKFLOW_HAS_PACKAGES`, `WORKFLOW_NOT_FOUND`, `STEP_NOT_FOUND` und `ADD_PACKAGE_NOT_ALLOWED` kommen in `ApiErrorCode`, ihre Meldungen in `pluginErrorMessages.ts` und `de.json`. Im Frontend ruft `deleteWorkflow` in `adminApi.ts` den Endpunkt über `pluginApiPost` auf, `WorkflowsTab` zeigt Fehler über `formatPluginApiError` statt `e.response?.response`. Die Prüfung auf `packageCount` vor dem Aufruf bleibt, sie erspart dem Admin den Umweg über den Server.

**Alte Helfer als deprecated.** Wo es einen Ersatz nach dem Vertrag gibt, wird der alte Helfer markiert, damit neuer Code ihn nicht mehr nutzt: `parseJsonBody` verweist auf `requireJsonBody`, `pluginGet`, `pluginPost` und `pluginDelete` verweisen auf `pluginApiGet` und `pluginApiPost`. Die Markierung ist ein Hinweis in IDE und Doc, kein Build-Fehler, weil das Projekt keinen Linter hat. Gelöscht werden die Helfer, wenn kein Aufruf mehr übrig ist. Nebenbei entfallen die toten Einheiten `RecycleBinService.ensureParentFolders` und `PackageComment`.

**Oberfläche.** Neue Message-IDs statt umbenannter Werte unter alten IDs, damit keine ID mehr „archive“ für Pakete trägt: `stepActions.removePackage`, `cardActions.removePackage`, `board.confirmRemoveStepAction`, `workflowEditorDialog.removeActionHint`. Der Hinweis in `WorkflowsTab` behält seine ID, nur der Text ändert sich. `CardActions` zeigt vor dem Aufruf von `removePackage` einen Bestätigungsdialog, weil der Schritt nicht umkehrbar ist. `SHOW_PACKAGE_ACTIONS` bleibt `false`.

## Risks / Trade-offs

- [Archivierte Pakete gehen bei der Migration verloren] → In `docs/DATABASE_SCHEMA.md` bei Version 21 vermerken. 1.0.0 ist noch nicht ausgeliefert, betroffen sind nur Entwicklungs- und Testinstallationen.
- [Ein versehentlich auf einen Entfernen-Schritt gezogenes Paket ist weg] → Der bestehende Bestätigungsdialog des Boards nennt das endgültige Entfernen ausdrücklich. Das Audit-Log hält fest, wer es wann entfernt hat.
- [Audit-Einträge verweisen auf ein nicht mehr existierendes Paket] → Gewollt, der Eintrag `package_removed` trägt den Titel, damit der Verlauf lesbar bleibt.
- [Eine Definition aus der Entwicklung trägt noch `archive_package`] → Der Schritt verliert seine Aktion. Der Admin setzt ihn im Editor einmal auf „Paket entfernen“.

## Migration Plan

1. Plugin aktualisieren (Build und `./update.sh` laut `CLAUDE.md`).
2. Schema in Studio über Project Tools → Crafter Workflow aktualisieren, das wendet Version 21 an.
3. Workflow-Definitionen müssen nicht angefasst werden.

Ein Rollback des Codes ist möglich, gelöschte Pakete lassen sich aber nicht wiederherstellen.
