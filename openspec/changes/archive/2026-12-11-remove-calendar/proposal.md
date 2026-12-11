# Proposal

## Why

Der Kalender des Projekts kommt unter den Features unseres Konzepts nicht vor und bläht die Oberfläche nur weiter auf. Er wird deshalb vollständig entfernt, nicht nur ausgeblendet.

## What Changes

- Der Kalender wird vollständig entfernt: Toolbar-Button, Dialog, Ansicht, Ereignisquellen für Pakete und Aufgaben, die Detailansicht einer Aufgabe aus dem Kalender und der REST-Endpunkt `workflow-package/calendar-list`.
- `parseCalendarDate` bleibt erhalten, zieht als `parseDate` nach `utils/dateTimeFormatting.ts` um, weil das Überfällig-Badge im Code von `ActiveWorkflowsToolbarButton` es nutzt. Der Button ist zwar ausgeblendet, sein Code bleibt aber.
- Docs, Testsuiten und Übersetzungskatalog werden bereinigt.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Es gibt noch keine Specs, deshalb setzt der Change `skip_specs: true`.

## Impact

- Frontend: `calendar/` vollständig, `types/calendarEvent.ts`, `utils/calendarEventUtils.ts`, `utils/openCalendarDialog.ts`, `utils/taskCalendarUtils.ts`, Registrierungen in `index.tsx`, der Aufruf von `notifyCalendarUpdated` in `BoardCard`.
- Backend: `WorkflowPackageDao.findScheduledForCalendar`, `WorkflowPackageService.listCalendarPackages` samt dem nur dafür genutzten `resolveDefinitionSummary`, REST `workflow-package/calendar-list`.
- Datenbank: keine Änderung. Spalte `due_on` und Index `idx_workflow_package_due` bleiben, weil das Fälligkeitsdatum an Paketen bleibt.
- Aufgaben selbst bleiben bis zu ihrem späteren Rückbau funktionsfähig. Ihre Panels nutzen den Kalender nicht.
- Die Verdrahtung im Descriptor hat bereits der Change `hide-widgets` entfernt.
