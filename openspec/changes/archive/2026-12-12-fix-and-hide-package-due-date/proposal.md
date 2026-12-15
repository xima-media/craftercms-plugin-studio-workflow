# Proposal

## Why

Wer an einem Paket eine Fälligkeit setzt, sieht die Uhrzeit nach dem Speichern um die UTC-Differenz verschoben, in UTC+1 also eine Stunde später, im Sommer zwei. Das Board schickt die Eingabe ohne Zeitzone, der Server liest sie als UTC. Für Version 1.0.0 soll die Fälligkeit zudem aus der Oberfläche verschwinden, weil sie vom Kernkonzept ablenkt. Sie bleibt aber funktional erhalten, damit sie in einer späteren Version ohne Umbau wieder sichtbar werden kann. Damit sie dann korrekt arbeitet, wird sie vor dem Ausblenden repariert.

## What Changes

Der Change läuft in zwei Phasen, dazwischen testet der Entwickler die Reparatur im Studio.

Phase 1, Reparatur:

- Das Board übermittelt die Fälligkeit als eindeutigen Zeitpunkt in UTC, die angezeigte Uhrzeit entspricht nach dem Speichern der eingegebenen.
- Der Server liest einen Zeitwert ohne Zeitzone durchgehend als UTC und verliert bei einem Wert ohne Sekunden nicht mehr die Uhrzeit.
- Der Datumsfilter des Audit-Logs (`from`, `to` von `audit/list`) hatte denselben Fehler im eigenen Parser und liest seine Werte künftig nach denselben Regeln.
- Unit-Test für die Umrechnung im Frontend, Fälle in der curl-Suite, die Fälligkeiten in den angenommenen Formaten setzen und zurücklesen.

Phase 2, Ausblenden:

- Der Abschnitt „Due date" in den Kartendetails wird nicht mehr angezeigt. Damit gibt es in der verdrahteten Oberfläche keine Stelle mehr, an der die Fälligkeit sichtbar oder änderbar ist.
- Code, REST-Endpunkt `workflow-package/update-due-on`, Datenbankspalte und Audit-Einträge bleiben. Gespeicherte Fälligkeiten bleiben unverändert erhalten und werden weiter ausgeliefert.
- Die Doku unter `docs/` kennzeichnet die Fälligkeit als vorhanden, aber ausgeblendet.

## Capabilities

### New Capabilities

- `package-due-date`: Fälligkeit eines Workflow-Pakets, ihre Übermittlung und Speicherung als Zeitpunkt sowie ihre Sichtbarkeit in der Oberfläche.
- `audit-log`: Abfrage des Audit-Logs, zunächst nur der Zeitraumfilter.

### Modified Capabilities

Keine.

## Impact

- Frontend: `dateTimeFormatting.ts` samt neuem Unit-Test, `BoardCard.tsx`, `package.json` des Board-Packages (Test-Script).
- Server: `RestParams.groovy`, `AuditLogService.groovy` und `audit/list.get.groovy`. Der Parser in `RestParams` wird danach von `workflow-package/update-due-on` und `audit/list` benutzt.
- Tests: `scripts/tests/suites/20-mutations-workflow-package.sh`, `scripts/tests/suites/12-read-comments-notifications.sh` und `scripts/tests/endpoints.manifest.json`.
- Doku: `docs/README.md`, `docs/FUNCTIONAL_SPEC.md`, `docs/API_CONTRACT.md`, `docs/AUDIT_LOG.md`.
- Kein Schema-Update, keine Änderung am Descriptor. Bereits gespeicherte Fälligkeiten werden nicht migriert, sie behalten den Zeitpunkt, mit dem sie damals falsch gespeichert wurden.
