# package-due-date Specification

## Purpose

Legt fest, wie die Fälligkeit eines Workflow-Pakets übermittelt, als Zeitpunkt gespeichert und ausgeliefert wird und ob sie in der Oberfläche des Boards erscheint.

## Requirements

### Requirement: Fälligkeit bleibt bei der Eingabe zeitgetreu
Das Board SHALL eine in lokaler Zeit eingegebene Fälligkeit als denselben Zeitpunkt speichern, sodass sie nach dem Speichern und nach erneutem Laden mit der eingegebenen Uhrzeit angezeigt wird, unabhängig von der Zeitzone des Browsers.

#### Scenario: Eingabe in UTC+1
- **WHEN** ein Benutzer in einem Browser mit Zeitzone Europe/Berlin im Winter die Fälligkeit 20.12.2026 10:30 setzt
- **THEN** speichert der Server den Zeitpunkt 2026-12-20T09:30:00Z
- **AND** das Board zeigt nach dem Speichern und nach erneutem Laden 10:30 an

#### Scenario: Eingabe in der Sommerzeit
- **WHEN** ein Benutzer in einem Browser mit Zeitzone Europe/Berlin die Fälligkeit 15.06.2027 10:30 setzt
- **THEN** speichert der Server den Zeitpunkt 2027-06-15T08:30:00Z

#### Scenario: Fälligkeit entfernen
- **WHEN** ein Benutzer eine gesetzte Fälligkeit leert
- **THEN** hat das Paket keine Fälligkeit mehr

### Requirement: Server liest Fälligkeiten als Zeitpunkt
Der Endpunkt `workflow-package/update-due-on` SHALL einen Wert mit Zeitzonenangabe als genau diesen Zeitpunkt lesen und einen Wert ohne Zeitzonenangabe als UTC, unabhängig von der Zeitzone des Servers. Er MUST dabei jede angegebene Uhrzeit übernehmen, auch ohne Sekunden.

#### Scenario: Wert mit Zeitzone
- **WHEN** `dueOn=2026-12-20T09:30:00.000Z` übermittelt wird
- **THEN** wird 2026-12-20T09:30:00Z gespeichert

#### Scenario: Wert mit Offset
- **WHEN** `dueOn=2026-12-20T10:30:00+01:00` übermittelt wird
- **THEN** wird 2026-12-20T09:30:00Z gespeichert

#### Scenario: Wert ohne Zeitzone mit Sekunden
- **WHEN** `dueOn=2026-12-20T10:30:00` übermittelt wird
- **THEN** wird 2026-12-20T10:30:00Z gespeichert

#### Scenario: Wert ohne Zeitzone und ohne Sekunden
- **WHEN** `dueOn=2026-12-20T10:30` übermittelt wird
- **THEN** wird 2026-12-20T10:30:00Z gespeichert

#### Scenario: Nur ein Datum
- **WHEN** `dueOn=2026-12-20` übermittelt wird
- **THEN** wird 2026-12-20T00:00:00Z gespeichert

#### Scenario: Ungültiger Wert
- **WHEN** `dueOn=morgen` übermittelt wird
- **THEN** antwortet der Endpunkt mit einem Fehler und die gespeicherte Fälligkeit bleibt unverändert

### Requirement: Fälligkeit wird als UTC-Zeitpunkt ausgeliefert
Jeder Endpunkt, der ein Paket mit Fälligkeit ausliefert, SHALL sie als ISO-8601-Zeitpunkt in UTC mit dem Suffix `Z` liefern, oder als `null`, wenn keine gesetzt ist.

#### Scenario: Paket mit Fälligkeit lesen
- **WHEN** für ein Paket mit gespeicherter Fälligkeit 2026-12-20T09:30:00Z `workflow-package/get` aufgerufen wird
- **THEN** enthält die Antwort `dueOn` mit dem Wert `2026-12-20T09:30:00Z`

### Requirement: Fälligkeit ist in der Oberfläche ausgeblendet
Das Board SHALL die Fälligkeit eines Pakets weder anzeigen noch zur Bearbeitung anbieten. Gespeicherte Fälligkeiten MUST dabei erhalten bleiben, und der Endpunkt zum Setzen der Fälligkeit MUST weiter funktionieren.

#### Scenario: Kartendetails öffnen
- **WHEN** ein Benutzer die Details eines Pakets im Board öffnet
- **THEN** gibt es keinen Abschnitt zur Fälligkeit und keine Schaltfläche, um eine Fälligkeit hinzuzufügen

#### Scenario: Bestehende Fälligkeit bleibt erhalten
- **WHEN** ein Paket mit gespeicherter Fälligkeit im Board geöffnet und Titel oder Beschreibung geändert werden
- **THEN** liefert `workflow-package/get` danach dieselbe Fälligkeit wie vorher

#### Scenario: Fälligkeit über die API setzen
- **WHEN** ein Client `workflow-package/update-due-on` mit einem gültigen Wert aufruft
- **THEN** wird die Fälligkeit gespeichert und im Audit-Log protokolliert wie bisher
