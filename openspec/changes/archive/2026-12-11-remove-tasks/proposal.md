# Proposal

## Why

Nach unserem Konzept entsteht eine Aufgabe nicht dadurch, dass jemand sie frei an einem Paket oder Inhalt anlegt. Sie entsteht, sobald ein Inhalt erstellt oder bearbeitet wird und als Paket auf dem Board landet: Ab dann hat jemand mit diesem Paket etwas zu tun. Das deckt das Plugin heute schon ab. Die frei angelegten Aufgaben samt ihrer Benachrichtigungen werden deshalb vollständig entfernt, nicht nur ausgeblendet.

## What Changes

- **BREAKING** Die REST-Endpunkte `task/create`, `task/update`, `task/get`, `task/list`, `task/open-count`, `task/complete` und `task/archive` entfallen.
- Frontend: Tasks-Panel, Toolbar-Button mit Zähler und der Abschnitt „Tasks" in den Paketdetails entfallen, ebenso der Sprung aus einer Benachrichtigung zu einer Aufgabe und die Task-Einträge im Filter des Audit-Logs.
- Backend: `TaskService`, `TaskDao`, `TaskPriority` und `TaskNotificationSupport` entfallen. Die Audit-Operationen `task_created` und `task_modified` und der Audit-Zieltyp `task` entfallen, ebenso der Benachrichtigungs-Zieltyp `task`.
- Der Bypass Guard benachrichtigt nach einer bestätigten Umgehung nicht mehr die Zuständigen von Aufgaben am Paket. Alle übrigen Empfänger bleiben.
- Was andere Funktionen mitnutzen, zieht um und verliert den Bezug zu Tasks im Namen: das Parsen von Datumswerten für die Fälligkeit am Paket, im Backend wie im Frontend, und das Öffnen eines Pakets auf seinem Board.
- Datenbank: Eine neue Migration V017 entfernt die Tabelle `wf_task` sowie Audit-Einträge und Benachrichtigungen zu Aufgaben. V005 und V011 bleiben als Historie erhalten.
- Testsuiten, Übersetzungskatalog, Docs und das `README.md` des Plugins werden bereinigt.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Es gibt noch keine Specs, deshalb setzt der Change `skip_specs: true`.

## Impact

- Frontend: `components/tasks/`, `api/taskApi.ts`, `utils/taskListOrganization.ts`, Bezüge in `index.tsx`, `BoardCard`, `CardDetails`, `CardDetailsRecord`, `notificationNavigation`, `NotificationsPanel`, `AuditLogTab`, `auditApi`, `studioUserDisplay` und `commonMessages`.
- Backend: `WorkflowContext`, `NotificationService`, `NotificationEmailService`, `WorkflowBypassService`, `AuditOperation`, `AuditTargetType`, `RestParams`, `SchemaMigrator`, REST `workflow-package/update-due-on` und der REST-Ordner `task/`.
- Datenbank: Tabelle `wf_task` entfällt. Bestehende Daten gibt es nur in lokalen Entwicklungsinstallationen, eine Übernahme ist nicht nötig.
- Nicht betroffen: das Fälligkeitsdatum an Paketen, Kommentare, Erwähnungen und alle übrigen Benachrichtigungen. Die Verdrahtung von Tasks-Panel und Toolbar-Button im Descriptor hat bereits der Change `hide-widgets` entfernt.
