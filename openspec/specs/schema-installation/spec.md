# schema-installation Specification

## Purpose

Legt fest, wann und durch wen das Datenbankschema des Plugins angelegt und migriert wird, wie sein Stand gemeldet wird
und wie sich das Plugin verhält, solange es fehlt oder veraltet ist.

## Requirements

### Requirement: Migration nur auf ausdrücklichen Aufruf
Das Plugin SHALL sein Schema nur über `admin/schema/install` anlegen oder migrieren. Kein anderer Endpunkt und kein Content-Ereignis MUST das Schema anlegen, migrieren oder dafür den Migrations-Lock anfordern.

#### Scenario: Endpunkt bei veraltetem Schema
- **GIVEN** das Schema hat eine ältere Version als die, die das Plugin erwartet
- **WHEN** ein beliebiger Endpunkt außer `admin/schema/install` aufgerufen wird
- **THEN** bleibt die Version des Schemas unverändert

### Requirement: Dienst nur mit aktuellem Schema
Jeder Endpunkt, der Daten des Plugins liest oder ändert, SHALL vor seiner Arbeit sicherstellen, dass das Schema aktuell ist. Ist es nicht aktuell, MUST er mit 503 und `SCHEMA_NOT_READY` antworten, ohne Daten zu lesen oder zu ändern. Ausgenommen sind nur `admin/schema/status` und `admin/schema/install`. Ein positives Ergebnis der Prüfung MAY bis zum Neuladen des Plugins gelten.

#### Scenario: Endpunkt bei fehlendem Schema
- **GIVEN** das Schema `crafter-workflow` existiert nicht
- **WHEN** `workflow/board` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 503 und `result.error.code` `SCHEMA_NOT_READY`
- **AND** das Schema existiert danach weiterhin nicht

#### Scenario: Nach der Installation
- **GIVEN** ein Endpunkt hat mit `SCHEMA_NOT_READY` geantwortet
- **WHEN** `admin/schema/install` erfolgreich war und derselbe Endpunkt erneut aufgerufen wird
- **THEN** antwortet er wieder regulär

### Requirement: Installieren und Aktualisieren über einen Aufruf
`admin/schema/install` SHALL ein fehlendes Schema anlegen und ein vorhandenes auf die erwartete Version migrieren. Ein aktuelles Schema MUST dabei unverändert bleiben.

#### Scenario: Aktuelles Schema erneut installieren
- **GIVEN** das Schema ist aktuell
- **WHEN** `admin/schema/install` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.upToDate` ist `true`
- **AND** die Version ist dieselbe wie vorher

### Requirement: Status ohne Seiteneffekt
`admin/schema/status` SHALL den Stand des Schemas melden, ohne es zu ändern. Das Ergebnis MUST `installed`, `upToDate`, `version`, `latestVersion` und `schemaName` enthalten. `installed` ist wahr, sobald das Schema mit seiner Versionstabelle existiert, `upToDate`, wenn keine Migration mehr aussteht.

#### Scenario: Fehlendes Schema
- **GIVEN** das Schema `crafter-workflow` existiert nicht
- **WHEN** `admin/schema/status` aufgerufen wird
- **THEN** ist `result.installed` `false`, `result.upToDate` `false` und `result.version` `0`
- **AND** das Schema existiert danach weiterhin nicht

#### Scenario: Aktuelles Schema
- **GIVEN** das Schema ist aktuell
- **WHEN** `admin/schema/status` aufgerufen wird
- **THEN** sind `result.installed` und `result.upToDate` `true` und `result.version` gleich `result.latestVersion`

### Requirement: Zustände in Project Tools
Project Tools → General SHALL den Zustand des Schemas als nicht installiert, Update nötig oder aktuell anzeigen und für die ersten beiden eine Aktion anbieten, die `admin/schema/install` aufruft. Die Tabs, die Daten des Schemas lesen, MUST nur bei aktuellem Schema bedienbar sein.

#### Scenario: Veraltetes Schema
- **GIVEN** das Schema ist installiert, aber nicht aktuell
- **WHEN** ein Administrator Project Tools → Crafter Workflow öffnet
- **THEN** zeigt der Tab General „Update nötig“ mit installierter und erwarteter Version und einer Aktion zum Aktualisieren
- **AND** die Tabs Workflows und Audit sind nicht bedienbar

#### Scenario: Aktualisieren abgeschlossen
- **WHEN** der Administrator die Aktualisierung ausführt und sie gelingt
- **THEN** zeigt der Tab General „aktuell“ und die Tabs Workflows und Audit werden bedienbar

### Requirement: Hinweis im Board
Antwortet `workflow/board` mit `SCHEMA_NOT_READY`, SHALL das Board statt der Spalten einen Hinweis zeigen, dass ein Administrator das Schema unter Project Tools → Crafter Workflow installieren oder aktualisieren muss.

#### Scenario: Redakteur öffnet das Board bei veraltetem Schema
- **GIVEN** das Schema ist nicht aktuell
- **WHEN** ein Redakteur das Board öffnet
- **THEN** sieht er den Hinweis auf Project Tools
