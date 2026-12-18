## MODIFIED Requirements

### Requirement: HTTP-Status nach Fehlerart
Ein Endpunkt nach dem Muster SHALL ungültige oder fehlende Eingaben mit 400, fehlende Berechtigung mit 403, eine nicht gefundene Ressource mit 404, eine am aktuellen Zustand scheiternde Änderung mit 409 und einen vorübergehend nicht verfügbaren Dienst mit 503 beantworten. Jeder andere Fehler MUST mit 500 und dem Code `INTERNAL_ERROR` beantwortet werden.

#### Scenario: Fehlende Paket-ID
- **WHEN** `workflow-package/get` ohne `workflowPackageId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400
- **AND** `result.error.code` ist `MISSING_PARAMETER` und `result.error.params.name` ist `workflowPackageId`

#### Scenario: Schema nicht aktuell
- **GIVEN** das Schema des Plugins ist nicht aktuell
- **WHEN** `workflow-package/get` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 503
- **AND** `result.error.code` ist `SCHEMA_NOT_READY`

## ADDED Requirements

### Requirement: Schema-Status folgt dem Vertrag
`admin/schema/status` SHALL nach dem Vertrag antworten. Kann der Status nicht gelesen werden, MUST er mit HTTP 500 und `INTERNAL_ERROR` antworten.

#### Scenario: Status lesen
- **WHEN** `admin/schema/status` mit `siteId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `installed`, `upToDate`, `version`, `latestVersion` und `schemaName`

### Requirement: Schema-Installation folgt dem Vertrag
`admin/schema/install` SHALL als POST nach dem Vertrag antworten und bei Erfolg den Status wie `admin/schema/status` liefern. Fehlt dem Datenbankbenutzer das Recht auf das Schema, MUST er mit 409 und `SCHEMA_PRIVILEGES_MISSING` antworten. Hält ein anderer Aufruf den Migrations-Lock, MUST er mit 409 und `SCHEMA_MIGRATION_LOCKED` antworten.

#### Scenario: Installation gelingt
- **WHEN** `admin/schema/install` per POST mit `siteId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.upToDate` ist `true`

#### Scenario: Grant fehlt
- **GIVEN** der Datenbankbenutzer von Studio hat kein Recht auf das Schema `crafter-workflow`
- **WHEN** `admin/schema/install` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 409 und `SCHEMA_PRIVILEGES_MISSING`
- **AND** das Frontend zeigt eine Meldung, die den fehlenden Datenbank-Grant nennt

#### Scenario: Migration läuft bereits
- **GIVEN** ein anderer Aufruf hält den Migrations-Lock
- **WHEN** `admin/schema/install` aufgerufen wird und den Lock nicht bekommt
- **THEN** antwortet der Endpunkt mit HTTP 409 und `SCHEMA_MIGRATION_LOCKED`

### Requirement: Bypass-Prüfung folgt dem Vertrag
`workflow-bypass/check` SHALL nach dem Vertrag antworten und die zu prüfenden Inhalte aus `contentPaths` lesen, als wiederholten oder kommagetrennten Parameter. Fehlt `contentPaths` oder enthält er keinen Pfad, MUST er mit 400 `MISSING_PARAMETER` und `params.name` `contentPaths` antworten. Ist `action` keine von `publish`, `request_publish` und `reject`, MUST er mit 400 `INVALID_PARAMETER` und `params.name` `action` antworten.

#### Scenario: Inhalte prüfen
- **WHEN** `workflow-bypass/check` mit `siteId`, `contentPaths` und `action` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `action`, `blocked` und `violations`

#### Scenario: Keine Inhalte
- **WHEN** `workflow-bypass/check` ohne `contentPaths` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `contentPaths`

#### Scenario: Unbekannte Aktion
- **WHEN** `workflow-bypass/check` mit `contentPaths` und `action` `delete` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `action`
