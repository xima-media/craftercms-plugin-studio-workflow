# Tasks

## 1. Fälligkeit im Frontend als UTC-Zeitpunkt senden

- [x] 1.1 `toApiDateTime` in `utils/dateTimeFormatting.ts` wie in design.md beschrieben umstellen (Eingabe über `Date` lesen, reines Datum als lokale Mitternacht, Ausgabe über `toISOString()`, Unparsbares getrimmt unverändert) und das Doc anpassen, verifiziert durch 1.2
- [x] 1.2 `utils/dateTimeFormatting.test.ts` nach dem Muster von `attachmentUtils.test.ts` anlegen, mit `process.env.TZ = 'Europe/Berlin'` vor dem ersten `Date`: Winterwert `2026-12-20T10:30` ergibt `2026-12-20T09:30:00.000Z`, Sommerwert `2027-06-15T10:30` ergibt `2027-06-15T08:30:00.000Z`, `2026-12-20` ergibt `2026-12-19T23:00:00.000Z`, der Serverwert `2026-12-20T09:30:00Z` ergibt `2026-12-20T09:30:00.000Z`, leere Werte ergeben `null`. Den Test in `test:unit` der `package.json` von `crafterwf-board-components` aufnehmen und prüfen, dass `test:unit` grün ist
- [x] 1.3 Prüfen, dass `handleDueOnChange` in `BoardCard.tsx` bei unveränderter Fälligkeit weiter keinen Request auslöst, weil beide Seiten des Vergleichs durch `toApiDateTime` laufen, und dass der Typecheck laut `CLAUDE.md` („Frontend-Build") fehlerfrei ist
- [x] 1.4 In `docs/FUNCTIONAL_SPEC.md` unter „C2 — WorkflowPackage lifecycle" eine Zeile „Due date" ergänzen: optional, als Zeitpunkt in UTC gespeichert und als ISO-8601 mit `Z` ausgeliefert, im Board in lokaler Zeit eingegeben und angezeigt, Audit `package_modified`

## 2. Zeitparser des Servers vereinheitlichen

- [x] 2.1 `RestParams.parseDateTime` wie in design.md beschrieben umstellen: `Z` nur bei fehlender Zonenangabe anhängen, fehlende Sekunden und bei reinem Datum `T00:00:00` ergänzen, über `DatatypeConverter.parseDateTime` parsen, die `Date.parse`-Muster entfernen. Das Doc von `parseDateTime` auf die angenommenen Formate bringen und prüfen, dass `optionalDateTime` keine Doc-Aussage über die alten Muster mehr trägt
- [x] 2.2 In `scripts/tests/suites/20-mutations-workflow-package.sh` nach dem bestehenden `update-due-on`-Aufruf Fälle ergänzen, die über `workflow-package/get` zurücklesen und `dueOn` prüfen: `2026-12-20T10:30` ergibt `2026-12-20T10:30:00Z`, `2026-12-20T10:30:00+01:00` ergibt `2026-12-20T09:30:00Z`, `2026-12-20` ergibt `2026-12-20T00:00:00Z`. Verifiziert durch den Lauf der Suite in 3.1
- [x] 2.3 Die Zeile „Due date" aus 1.4 um die Formate ergänzen, die `workflow-package/update-due-on` annimmt, und zonenlose Werte als UTC kennzeichnen

## 3. Reparatur ausrollen und vom Entwickler prüfen lassen

- [x] 3.1 Bauen, ausrollen und prüfen wie in `CLAUDE.md` unter „Frontend-Build", „Änderung ins laufende Crafter bringen" und „Änderung prüfen" beschrieben, einschließlich der Suiten ohne `--smoke`, damit die Fälle aus 2.2 laufen. Kein Stacktrace im Log
- [x] 3.2 Haltepunkt: Der Entwickler setzt im Studio in den Kartendetails eines Pakets eine Fälligkeit und bestätigt, dass nach dem Speichern und nach erneutem Öffnen die eingegebene Uhrzeit angezeigt wird. Gruppe 4 beginnt erst nach dieser Bestätigung

## 4. Fälligkeit in der Oberfläche ausblenden

- [x] 4.1 In `BoardCard.tsx` die Konstante `SHOW_PACKAGE_DUE_DATE = false` mit einem einzeiligen Kommentar zum Grund anlegen und `dueOn`, `onDueOnChange` und `savingDueOn` nur bei `true` an `CardDetails` übergeben. Prüfen, dass Typecheck und `test:unit` laut `CLAUDE.md` grün sind und `CardDetails.tsx` unverändert bleibt
- [x] 4.2 In `docs/FUNCTIONAL_SPEC.md` die Zeile „Due date" um den Hinweis ergänzen, dass die Fälligkeit im Board derzeit ausgeblendet ist und nur über die API gesetzt wird, und in `docs/README.md` die Zeile „Package due dates" entsprechend kennzeichnen. Prüfen, dass kein anderes Dokument unter `docs/` die Fälligkeit als sichtbare Funktion des Boards beschreibt

## 5. Verifikation

- [x] 5.1 Bauen, ausrollen und prüfen wie in `CLAUDE.md` unter „Frontend-Build", „Änderung ins laufende Crafter bringen" und „Änderung prüfen" beschrieben, die Suite aus 2.2 ist weiter grün
- [x] 5.2 Der Entwickler prüft im Studio, dass die Kartendetails keinen Abschnitt „Due date" mehr zeigen und dass ein Paket mit Fälligkeit diese nach einer Änderung von Titel oder Beschreibung laut `workflow-package/get` behält

## 6. Datumsfilter des Audit-Logs vereinheitlichen

- [x] 6.1 In `audit/list.get.groovy` `from` und `to` über `RestParams.optionalDateTime` lesen, `AuditLogService.parseDateFilter` entfernen und prüfen, dass `grep -rn parseDateFilter authoring/` nichts mehr findet. `AuditLogService.groovy` bekommt als bearbeitete Datei einen Doc-Block mit `@author` und `@since`
- [x] 6.2 In `scripts/tests/suites/12-read-comments-notifications.sh` Fälle für `audit/list` ergänzen und in `scripts/tests/endpoints.manifest.json` den Parameter `from` eintragen: derselbe Zeitpunkt als UTC, mit Offset und ohne Zeitzone liefert dasselbe `total`, kleiner als ohne Filter, `from` in ferner Zukunft liefert `total` 0, `from=tomorrow` wird mit Fehlerstatus abgelehnt. Verifiziert durch den Lauf in 7.1
- [x] 6.3 In `docs/API_CONTRACT.md` bei `audit/list.json` die Zeile `from`, `to` um die angenommenen Formate ergänzen zonenlose Werte als UTC kennzeichnen und festhalten, dass ein reines Datum Mitternacht UTC bedeutet und `to` diesen Tag damit ausschließt, `docs/AUDIT_LOG.md` verweist für die Formate dorthin

## 7. Verifikation nach der Ergänzung

- [x] 7.1 Ausrollen und prüfen wie in `CLAUDE.md` unter „Änderung ins laufende Crafter bringen" und „Änderung prüfen" beschrieben, einschließlich der Suiten ohne `--smoke`. Alle Suiten grün, kein Stacktrace aus der Änderung im Log
