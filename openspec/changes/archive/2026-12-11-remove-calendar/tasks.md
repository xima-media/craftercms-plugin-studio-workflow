# Tasks

## 1. Gemeinsam genutzten Helfer sichern

- [x] 1.1 `parseCalendarDate` aus `utils/taskCalendarUtils.ts` als `parseDate` nach `utils/dateTimeFormatting.ts` verschieben, den Import in `ActiveWorkflowsToolbarButton` umstellen und per Typecheck prüfen

## 2. Frontend entfernen

- [x] 2.1 Den Ordner `calendar/` vollständig löschen, einschließlich `TaskDetailDialog.tsx`, das nur `CalendarEventActions` verwendet
- [x] 2.2 `types/calendarEvent.ts`, `utils/calendarEventUtils.ts`, `utils/openCalendarDialog.ts` und `utils/taskCalendarUtils.ts` löschen
- [x] 2.3 In `index.tsx` Imports, Widget-Einträge und Exporte von `CalendarDialog` und `CalendarToolbarButton` entfernen
- [x] 2.4 In `BoardCard` Import und Aufruf von `notifyCalendarUpdated` entfernen
- [x] 2.5 Die Schlüssel `calendarToolbarButton.*`, `siteCalendarView.*` und `taskDetailDialog.*` aus `i18n/translations/de.json` entfernen und prüfen, dass `translations.test.ts` keine verwaisten Schlüssel meldet

## 3. Backend entfernen

- [x] 3.1 REST-Script `workflow-package/calendar-list.get.groovy` löschen
- [x] 3.2 `WorkflowPackageService.listCalendarPackages` und `resolveDefinitionSummary` sowie `WorkflowPackageDao.findScheduledForCalendar` entfernen und prüfen, dass keine Referenz darauf übrig ist
- [x] 3.3 Den Check auf `calendar-list` aus `scripts/tests/suites/11-read-workflow.sh` und den Eintrag aus `scripts/tests/endpoints.manifest.json` entfernen

## 4. Dokumentation

- [x] 4.1 Kalender aus `README.md`, `docs/README.md`, `docs/FUNCTIONAL_SPEC.md`, `docs/DATABASE_SCHEMA.md` und `docs/ARCHITECTURE_DIAGRAM.md` entfernen, das Fälligkeitsdatum an Paketen bleibt beschrieben, und `docs/images/site-calendar.png` löschen
- [x] 4.2 Den Kalender aus der Feature-Aufzählung in der Einleitung der Plugin-`CLAUDE.md` nehmen und prüfen, dass `grep -rni "calendar\|kalender"` außerhalb von `openspec/` und `analyse/` nur noch das Fälligkeitsdatum betrifft

## 5. Verifikation

- [x] 5.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laut `CLAUDE.md` laufen fehlerfrei durch, die Smoke-Suite laut Abschnitt „Änderung prüfen" ist grün
- [x] 5.2 Der Entwickler prüft im Studio, dass Board und Kartendetails ohne Fehler laufen
