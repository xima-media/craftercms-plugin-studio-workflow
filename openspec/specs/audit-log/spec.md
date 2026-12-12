# audit-log Specification

## Purpose

Legt fest, wie das Audit-Log des Plugins abgefragt und gefiltert wird, damit Einträge über Benutzer, Vorgang, Ziel und Zeitraum auffindbar sind.

## Requirements

### Requirement: Zeitraumfilter liest Zeitpunkte
Der Endpunkt `audit/list` SHALL die Parameter `from` und `to` nach denselben Regeln lesen wie `workflow-package/update-due-on` die Fälligkeit: ein Wert mit Zeitzonenangabe als genau dieser Zeitpunkt, ein Wert ohne Zeitzonenangabe als UTC, jede angegebene Uhrzeit auch ohne Sekunden. Ein Wert in keinem dieser Formate MUST mit einem Fehler abgelehnt werden.

#### Scenario: Filter mit Offset
- **WHEN** `audit/list` mit `from=2026-12-20T10:30+01:00` aufgerufen wird
- **THEN** enthält die Antwort nur Einträge ab 2026-12-20T09:30:00Z

#### Scenario: Filter ohne Zeitzone
- **WHEN** `audit/list` mit `from=2026-12-20T10:30` aufgerufen wird
- **THEN** enthält die Antwort nur Einträge ab 2026-12-20T10:30:00Z

#### Scenario: Ungültiger Filter
- **WHEN** `audit/list` mit `from=morgen` aufgerufen wird
- **THEN** antwortet der Endpunkt mit einem Fehler
