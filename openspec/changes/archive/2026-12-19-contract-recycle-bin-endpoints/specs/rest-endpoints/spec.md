## ADDED Requirements

### Requirement: Papierkorb lesen folgt dem Vertrag
`recycle-bin/can-access`, `recycle-bin/list` und `recycle-bin/check-restore` SHALL nach dem Vertrag antworten. `list` und
`check-restore` MUST einem Benutzer ohne Zugang zum Papierkorb mit 403 `RECYCLE_BIN_ACCESS_DENIED` antworten. `list` MUST `state`,
`sortBy`, `sortOrder`, `page` und `pageSize` prüfen, `pageSize` zwischen 1 und 100, und einen ungültigen Wert mit 400
`INVALID_PARAMETER` beantworten.

#### Scenario: Zugang abfragen
- **WHEN** `recycle-bin/can-access` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.allowed` ist ein Wahrheitswert

#### Scenario: Liste lesen
- **WHEN** ein Benutzer mit Zugang `recycle-bin/list` aufruft
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `items`, `total`, `page`, `pageSize` und `totalPages`

#### Scenario: Unbekannter Status
- **WHEN** `recycle-bin/list` mit `state` `deleted` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `state`

#### Scenario: Zu große Seite
- **WHEN** `recycle-bin/list` mit `pageSize` `101` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `pageSize`

#### Scenario: Kein Zugang
- **WHEN** ein Benutzer ohne Zugang zum Papierkorb `recycle-bin/list` aufruft
- **THEN** antwortet der Endpunkt mit HTTP 403 und `RECYCLE_BIN_ACCESS_DENIED`

#### Scenario: Unbekannter Eintrag bei der Prüfung
- **WHEN** `recycle-bin/check-restore` mit einer unbekannten `id` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404, `RECYCLE_BIN_ITEM_NOT_FOUND` und `params.id` ist die angefragte ID

### Requirement: In den Papierkorb verschieben folgt dem Vertrag
`recycle-bin/bin` SHALL als POST mit JSON-Body `paths` jeden Pfad einzeln verschieben und `{ items, errors }` liefern. Jeder
Eintrag in `errors` MUST `path`, `code` und `params` tragen. Scheitert jeder Pfad, MUST der Endpunkt mit Status und Code des
ersten Fehlers antworten. Ein Benutzer ohne Zugang zum Papierkorb MUST 403 `RECYCLE_BIN_ACCESS_DENIED` erhalten.

#### Scenario: Pfade fehlen
- **WHEN** `recycle-bin/bin` ohne `paths` oder mit leerer Liste aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `paths`

#### Scenario: Nur unbekannte Inhalte
- **WHEN** `recycle-bin/bin` mit einem Pfad aufgerufen wird, unter dem es keinen Inhalt gibt
- **THEN** antwortet der Endpunkt mit HTTP 404, `CONTENT_NOT_FOUND` und `params.path` ist dieser Pfad

#### Scenario: Pfad im Papierkorb
- **WHEN** `recycle-bin/bin` nur mit einem Pfad unter `/recyclebin` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 409, `RECYCLE_BIN_ALREADY_BINNED` und `params.path` ist dieser Pfad

#### Scenario: Teilweise erfolgreich
- **WHEN** `recycle-bin/bin` mit einem verschiebbaren und einem unbekannten Pfad aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.items` enthält den verschobenen Inhalt
- **AND** `result.errors` enthält den unbekannten Pfad mit `code` `CONTENT_NOT_FOUND`

### Requirement: Wiederherstellen und endgültig löschen folgt dem Vertrag
`recycle-bin/restore` SHALL als POST mit JSON-Body `id` und optional `confirmCollision`, `recycle-bin/purge` als POST mit `id`
nach dem Vertrag antworten und den geänderten Eintrag unter `result.item` liefern. Ein unbekannter Eintrag MUST mit 404
`RECYCLE_BIN_ITEM_NOT_FOUND` beantwortet werden, ein nicht mehr im Papierkorb liegender mit 409 `RECYCLE_BIN_ITEM_NOT_BINNED`. Ist
der Originalpfad belegt und `confirmCollision` nicht wahr, MUST `restore` mit 409 `RESTORE_PATH_TAKEN` antworten.

#### Scenario: Unbekannter Eintrag beim Wiederherstellen
- **WHEN** `recycle-bin/restore` mit einer unbekannten `id` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `RECYCLE_BIN_ITEM_NOT_FOUND`

#### Scenario: Belegter Originalpfad
- **GIVEN** am Originalpfad eines Eintrags liegt inzwischen neuer Inhalt
- **WHEN** `recycle-bin/restore` ohne `confirmCollision` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 409, `RESTORE_PATH_TAKEN` und `params.originalPath`

#### Scenario: Id fehlt beim endgültigen Löschen
- **WHEN** `recycle-bin/purge` ohne `id` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `id`

#### Scenario: Kein Zugang beim endgültigen Löschen
- **WHEN** ein Benutzer ohne Zugang zum Papierkorb `recycle-bin/purge` aufruft
- **THEN** antwortet der Endpunkt mit HTTP 403 und `RECYCLE_BIN_ACCESS_DENIED`
