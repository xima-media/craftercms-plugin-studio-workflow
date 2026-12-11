# Tasks

## 1. Verdrahtung entfernen

- [x] 1.1 Die `installation:`-Einträge für `contentCommentsToolbarButton`, `contentCommentsPanel`, `notificationsToolbarButton`, `notificationsPanel`, `tasksToolbarButton`, `tasksPanel`, `recycleBinToolbarButton`, `recycleBinDialog` und `activeWorkflowsToolbarButton`, `calendarToolbarButton`, `calendarDialog` und `myUnpublishedWorkDashlet` aus `craftercms-plugin.yaml` entfernen und prüfen, dass `grep -nE "contentComments|notifications|tasks|recycleBin|activeWorkflows|calendar|myUnpublishedWork" craftercms-plugin.yaml` nichts mehr findet
- [x] 1.2 In der Widget-Tabelle von `docs/FUNCTIONAL_SPEC.md` eine Spalte „Wired" führen, die zeigt, welche Widgets der Descriptor verdrahtet, und prüfen, dass kein anderes Dokument diese Information wiederholt
- [x] 1.3 Die Einleitung der Plugin-`CLAUDE.md` so fassen, dass sie den Zweck des Plugins beschreibt, keine einzelnen Widgets mehr aufzählt und die Oberfläche als offen für die Neukonzeption von Version 1.0.0 kennzeichnet

## 2. Verifikation

- [x] 2.1 `update.sh` laut `CLAUDE.md` läuft fehlerfrei durch, die Smoke-Suite laut Abschnitt „Änderung prüfen" ist grün
- [x] 2.2 Der Entwickler deinstalliert das Plugin über den Extended Plugin Manager, installiert es neu und prüft im Studio, dass die Buttons für Inhaltskommentare, Benachrichtigungen, Aufgaben, Papierkorb, Page packages und Kalender sowie das Dashlet fehlen und Paketkommentare in den Kartendetails weiter funktionieren
