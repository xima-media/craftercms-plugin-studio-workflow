# Design

## Context

Aufgaben hängen an mehr Stellen als ihren eigenen Klassen: am Schema-Status, an der Zielauflösung der Benachrichtigungen, an den Empfängern des Bypass Guards und an zwei Helfern, die die Fälligkeit am Paket mitnutzt. Motivation und Umfang stehen in `proposal.md`.

Das Schema wird über `SchemaMigrator` aufgebaut. Jeder Schritt läuft, wenn seine Version fehlt oder sein Ready-Check scheitert. `isSchemaReady` und `getStatus` prüfen dieselben Ready-Checks, `getStatus` speist die Anzeige unter Project Tools → Crafter Workflow. Es gibt mehrere lokale Installationen, deshalb muss das Entfernen über eine Migration laufen.

## Goals / Non-Goals

**Goals:**

- Nach dem Change gibt es im Code, im Schema und in den Daten keine Aufgaben mehr.
- Was andere Funktionen mitnutzen, funktioniert unverändert, liegt aber an einer fachlich passenden Stelle und trägt keinen Task-Bezug mehr im Namen.

**Non-Goals:**

- Keine Bereinigung der Migrationshistorie. V005 und V011 bleiben, bis das Plugin fertig ist.
- Kein Ersatz für die Empfängerquelle „Zuständige der Aufgaben" im Bypass Guard. Ob der Guard bleibt und wer benachrichtigt wird, ist noch offen.
- Keine Vereinheitlichung der Datumsverarbeitung in `AuditLogService` und `RecycleBinService`.

## Decisions

### Schema: V017 entfernt, V005 und V011 bleiben

`applyV017` führt `DROP TABLE IF EXISTS wf_task` aus und löscht die zugehörigen Daten:

- in `wf_audit_log` alle Zeilen mit `target_type = 'task'`, das sind genau die von `TaskService` geschriebenen Operationen `task_created` und `task_modified`
- in `wf_notification` alle Zeilen mit `target_type = 'task'` und zusätzlich die mit einem der Titel aus `TaskNotificationSupport` (`Task assigned to you`, `Task updated`, `Task completed`, `Task reopened`, `Task archived`, `Task restored`), weil Benachrichtigungen zu Aufgaben an einem Paket das Paket als Ziel tragen und nur am Titel erkennbar sind

Der Ready-Check `taskTablesRemoved` prüft, dass `wf_task` nicht existiert. Er ersetzt `taskTableReady` und `taskStartOnColumnReady` in `isSchemaReady` und `getStatus` und gehört zur Bedingung von V017. `LATEST_SCHEMA_VERSION` wird 17. `V017__remove_tasks.sql` ist das Abbild für den Bootstrap per Shell, wie bei den übrigen Migrationen.

Die Bedingungen von V005 und V011 prüfen danach nur noch die Version. Heute lauten sie `current < 5 || !taskTableReady(sql)`, nach V017 würde V005 die Tabelle bei jedem Lauf neu anlegen. `taskTableReady` und `taskStartOnColumnReady` entfallen danach. `applyV005` und `applyV011` bleiben, damit eine neue Installation dieselbe Versionsfolge durchläuft wie eine bestehende.

`scripts/install-workflow-schema.sh` bleibt unverändert. Es spielt nur bis V005 ein, den Rest erledigt `SchemaMigrator` beim nächsten Aufruf, V017 eingeschlossen.

Alternative: V005 und V011 ganz entfernen. Verworfen, weil es mehrere Installationen gibt, deren Tabelle sonst stehen bliebe.

### Umzug und Umbenennung der mitgenutzten Helfer

| Heute | Neu |
|---|---|
| `TaskService.parseDueOn(value)` und `RestParams.parseDueOn(paramName, value, parser)` | `RestParams.optionalDateTime(params, name)`, der Parser wird private in `RestParams` |
| `formatDueOnForApi` in `api/taskApi.ts` | `toApiDateTime` in `utils/dateTimeFormatting.ts` |
| `formatTaskDateForApi` | entfällt ohne Ersatz |
| `openWorkflowPackage` in `api/taskApi.ts` | gleicher Name, in `utils/openWorkflowBoard.ts` |

`RestParams` liest und validiert laut seinem Doc die Parameter der REST-Scripts, und der Parser wird nur dort gebraucht. `optionalDateTime(params, name)` folgt dem Muster von `optionalString`. Die Fehlermeldung nennt den Parameter statt „due date". Das REST-Script `workflow-package/update-due-on` ruft nur noch `optionalDateTime` auf und muss den Unterschied zwischen fehlendem Parameter und leerem Wert weiter selbst über `params.containsKey('dueOn')` treffen, weil ein leerer Wert die Fälligkeit löscht.

`toApiDateTime` ist die Gegenrichtung zu `toDateTimeInputValue` in derselben Datei. `BoardCard` braucht den Wert auch für die Änderungserkennung, deshalb gehört er nicht in `workflowApi.ts`.

`openWorkflowPackage` ist eine Hülle um `openWorkflowBoard` und zieht in dessen Datei.

### Abhängigkeiten auf `TaskDao` lösen

`NotificationService` verliert den Konstruktorparameter `taskDao` und den Zweig für `'task'` in der Zielauflösung. `WorkflowBypassService` verliert `taskDao` und in `resolveRecipientUserIds` die Schleife über die Aufgaben des Pakets. `WorkflowContext` reicht `taskDao` nicht mehr durch.

### Frontend

`studioUserDisplay.tsx` verliert `TaskAssigneeOption`, `AssigneeMenuItem`, `findAssigneeOption` und `resolveAssigneeLabel`, die nur die Task-Komponenten nutzen. Der Datei-Header nennt die Assignee-Optionen danach nicht mehr. `notificationNavigation.ts` behält die Ziele Inhalt und Paket. Der Hilfetext in `NotificationsPanel` nennt keine Aufgaben mehr.

## Risks / Trade-offs

- [Verwaiste Verweise auf entfernte Exporte] → Typecheck über `tsc` und `translations.test.ts` für den Übersetzungskatalog, dazu `grep -rni "task"` über `authoring/scripts`, `src/packages/*/src`, `scripts/tests` und `docs`. Treffer dürfen nur noch V005, V011, V017, deren Abbilder und fachfremde Bedeutungen betreffen.
- [Titelvergleich in V017 trifft fremde Benachrichtigungen] → Die sechs Titel kommen nur in `TaskNotificationSupport` vor. Erwähnungen und Bypass nutzen andere Titel.
- [Groovy-Fehler erst zur Laufzeit] → Nach `update.sh` den Schema-Status abfragen und die Smoke-Suite laufen lassen. Ein Fehler beim Laden von `WorkflowContext` zeigt sich dort sofort.

## Migration Plan

Nach `update.sh` führt `SchemaMigrator` V017 beim nächsten Zugriff aus, weil `isSchemaReady` die Version 17 verlangt. Danach meldet der Schema-Status Version 17 und `installed: true`. Einen Rollback gibt es nicht, die Daten zu Aufgaben sind nach V017 gelöscht.
