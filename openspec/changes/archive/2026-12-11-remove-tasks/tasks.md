# Tasks

## 1. Mitgenutzte Helfer umziehen

- [x] 1.1 `RestParams.optionalDateTime(params, name)` anlegen, den Parser aus `TaskService.parseDueOn` als private Methode übernehmen und `RestParams.parseDueOn` entfernen. `workflow-package/update-due-on.get.groovy` darauf umstellen, die Unterscheidung über `params.containsKey('dueOn')` bleibt. Prüfen, dass `grep -rn "parseDueOn" authoring/scripts` nur noch die REST-Scripts unter `task/` findet
- [x] 1.2 `formatDueOnForApi` als `toApiDateTime` nach `utils/dateTimeFormatting.ts` verschieben, `formatTaskDateForApi` ersatzlos streichen und `BoardCard` für die Fälligkeit am Paket umstellen
- [x] 1.3 `openWorkflowPackage` nach `utils/openWorkflowBoard.ts` verschieben und den Import in `notificationNavigation.ts` umstellen. Typecheck läuft danach fehlerfrei

## 2. Frontend entfernen

- [x] 2.1 `components/tasks/`, `api/taskApi.ts` und `utils/taskListOrganization.ts` löschen und in `index.tsx` Imports, Widget-Einträge und Exporte von `TasksPanel` und `TasksToolbarButton` entfernen
- [x] 2.2 In `BoardCard` Laden, State, Handler und Props der Aufgaben entfernen, in `CardDetails` den Abschnitt „Tasks" samt Props und Message, in `CardDetailsRecord` das Feld `tasks`
- [x] 2.3 In `notificationNavigation.ts` das Ziel `TASK`, den Sprung ins Tasks-Panel und die zugehörigen Messages entfernen, im Hilfetext von `NotificationsPanel` die Aufgaben streichen
- [x] 2.4 In `auditApi.ts` den Zieltyp `task` und die Operationen `task_created` und `task_modified` entfernen, in `AuditLogTab` die Filteroptionen und Messages dazu
- [x] 2.5 In `studioUserDisplay.tsx` `TaskAssigneeOption`, `AssigneeMenuItem`, `findAssigneeOption` und `resolveAssigneeLabel` entfernen und den Datei-Header anpassen, in `commonMessages` `addTask` und `createTask` entfernen
- [x] 2.6 Die Schlüssel `tasksPanel.*`, `tasksToolbarButton.*`, `packageTasksSection.*`, `cardDetails.tasks`, `common.addTask`, `common.createTask`, `auditLogTab.targetTypeTask`, `auditLogTab.operationTask*`, `notificationNavigation.targetTask` und `notificationNavigation.tasksPanelTitle` aus `i18n/translations/de.json` entfernen. Typecheck und Unit-Tests laufen fehlerfrei, `translations.test.ts` meldet keine verwaisten Schlüssel
- [x] 2.7 Docs zur Oberfläche bereinigen: `docs/images/tasks-panel.png` löschen, Tasks-Panel, Screenshot und Feature-Status aus dem `README.md` des Plugins und aus `docs/README.md` entfernen, in `docs/NOTIFICATIONS.md` die Navigation zu Aufgaben und die Ziel-Labels anpassen

## 3. Backend entfernen

- [x] 3.1 Den REST-Ordner `task/` löschen, dazu `TaskService`, `TaskDao`, `TaskPriority` und `TaskNotificationSupport`, und die Verdrahtung in `WorkflowContext` entfernen
- [x] 3.2 In `NotificationService` den Konstruktorparameter `taskDao` und den Zweig für `'task'` in der Zielauflösung entfernen, in `NotificationEmailService` das Label `'task'`
- [x] 3.3 In `WorkflowBypassService` den Konstruktorparameter `taskDao` und die Aufgaben als Empfängerquelle in `resolveRecipientUserIds` entfernen
- [x] 3.4 `AuditOperation.TASK_CREATED`, `AuditOperation.TASK_MODIFIED` und `AuditTargetType.TASK` entfernen. Prüfen, dass `grep -rni "task" authoring/scripts` außerhalb von `SchemaMigrator` und `sql/` nichts mehr findet
- [x] 3.5 Docs zu Backend und API bereinigen: `docs/TASKS.md` löschen, Aufgaben aus `docs/API_CONTRACT.md`, `docs/AUDIT_LOG.md`, `docs/NOTIFICATIONS.md`, `docs/WORKFLOW_BYPASS_GUARD.md` (Empfängerliste), `docs/CANONICAL_MODEL.md`, `docs/COMMENTS.md`, `docs/EXTENSIONS.md`, `docs/ARCHITECTURE_DIAGRAM.md`, `docs/FUNCTIONAL_SPEC.md`, `docs/WORKFLOW_DEFINITIONS.md`, `docs/POTENTIAL_REQUIREMENTS.md` und dem Datenmodell in `docs/README.md` entfernen. Prüfen, dass `grep -rni "task" docs README.md` nur noch fachfremde Treffer liefert

## 4. Schema

- [x] 4.1 In `SchemaMigrator` `applyV017` und den Ready-Check `taskTablesRemoved` wie in `design.md` beschrieben anlegen, `LATEST_SCHEMA_VERSION` auf 17 setzen, die Bedingungen von V005 und V011 auf die Version reduzieren und `taskTableReady` und `taskStartOnColumnReady` in `isSchemaReady` und `getStatus` durch `taskTablesRemoved` ersetzen
- [x] 4.2 `authoring/scripts/sql/crafter-workflow/V017__remove_tasks.sql` als Abbild von `applyV017` anlegen
- [x] 4.3 In `docs/DATABASE_SCHEMA.md` `wf_task` entfernen und V017 in der Versionsübersicht ergänzen

## 5. Testsuiten

- [x] 5.1 Die Suite `22-mutations-tasks.sh` löschen, `fixtures_create_task` aus `fixtures.sh` und `FIX_TASK_ID` aus `env.sh` entfernen
- [x] 5.2 Die Task-Checks aus `12-read-comments-tasks-notifications.sh` entfernen und die Suite in `12-read-comments-notifications.sh` umbenennen, ebenso ihren Aufruf und Titel in `run-all.sh`. Den Aufruf von Suite 22 aus `run-all.sh` entfernen
- [x] 5.3 Den Fall `task/create` aus `90-negative.sh`, die Einträge `task/*` aus `endpoints.manifest.json` entfernen, den Suite-Namen dort nachziehen und `scripts/tests/README.md` anpassen. Prüfen, dass `grep -rni "task" scripts/tests` nichts mehr findet

## 6. Verifikation

- [x] 6.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laufen laut den Abschnitten „Frontend-Build" und „Änderung ins laufende Crafter bringen" der `CLAUDE.md` fehlerfrei durch
- [x] 6.2 Laut Abschnitt „Änderung prüfen" der `CLAUDE.md`: Der Schema-Status meldet Version 17 und `installed: true`, die Smoke-Suite ist grün, die Logs zeigen keine Exception, und `wf_task` existiert nicht mehr
- [x] 6.3 Der Entwickler prüft im Studio, dass Board, Paketdetails, Benachrichtigungen und Audit-Log ohne Aufgaben und ohne Fehler laufen
