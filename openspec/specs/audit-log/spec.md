# audit-log Specification

## Purpose

Legt fest, wie das Audit-Log des Plugins abgefragt und gefiltert wird, damit Einträge über Benutzer, Vorgang, Ziel und Zeitraum auffindbar sind.

## Requirements

### Requirement: Zeitraumfilter liest Zeitpunkte
Der Endpunkt `audit/list` SHALL die Parameter `from` und `to` nach denselben Regeln lesen wie `workflow-package/update-due-on` die
Fälligkeit: ein Wert mit Zeitzonenangabe als genau dieser Zeitpunkt, ein Wert ohne Zeitzonenangabe als UTC, jede angegebene
Uhrzeit auch ohne Sekunden. Ein Wert in keinem dieser Formate MUST mit HTTP 400, `INVALID_PARAMETER` und dem Parameternamen in
`params.name` abgelehnt werden.

#### Scenario: Filter mit Offset
- **WHEN** `audit/list` mit `from=2026-12-20T10:30+01:00` aufgerufen wird
- **THEN** enthält die Antwort nur Einträge ab 2026-12-20T09:30:00Z

#### Scenario: Filter ohne Zeitzone
- **WHEN** `audit/list` mit `from=2026-12-20T10:30` aufgerufen wird
- **THEN** enthält die Antwort nur Einträge ab 2026-12-20T10:30:00Z

#### Scenario: Ungültiger Filter
- **WHEN** `audit/list` mit `from=morgen` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `from`

### Requirement: Verschieben wird vor dem Ergebnis der Schritt-Aktion protokolliert
Verschiebt ein Benutzer ein Paket in einen anderen Schritt, SHALL das Plugin den Eintrag `package_step_changed` vor dem Eintrag zum Ergebnis der Schritt-Aktion schreiben. Die Anzeige des Audit-Logs sortiert nach Zeitstempeln in ganzen Sekunden, Einträge derselben Sekunde haben dort keine feste Reihenfolge. Der Eintrag MUST auch geschrieben werden, wenn die Schritt-Aktion danach fehlschlägt oder das Paket entfernt.

#### Scenario: Schritt-Aktion schlägt fehl
- **WHEN** ein Paket auf einen Schritt mit `publish_live` verschoben wird und das Veröffentlichen fehlschlägt
- **THEN** schreibt das Plugin zuerst `package_step_changed` in den Publish-Schritt und danach `package_step_action` mit dem Fehlschlag
- **AND** die Notiz des Fehlschlags nennt, dass das Paket zurückverschoben wurde

#### Scenario: Entfernen-Schritt
- **WHEN** ein Paket auf einen Schritt mit `remove_package` verschoben wird
- **THEN** schreibt das Plugin zuerst `package_step_changed` in diesen Schritt und danach `package_removed`
