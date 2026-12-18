## ADDED Requirements

### Requirement: Kommentare lesen folgt dem Vertrag
`comment/list` SHALL nach dem Vertrag antworten und die Kommentare eines Ziels aus `targetType` und `targetId` unter `result.comments` liefern. `targetType` MUST `workflow_package` oder `content` sein. Ist das Ziel ein Paket, das es nicht gibt, MUST der Endpunkt mit 404 `PACKAGE_NOT_FOUND` antworten.

#### Scenario: Kommentare eines Pakets
- **WHEN** `comment/list` mit `targetType` `workflow_package` und der ID eines bestehenden Pakets aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.comments` ist eine Liste

#### Scenario: Unbekannter Zieltyp
- **WHEN** `comment/list` mit `targetType` `folder` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `targetType`

#### Scenario: Fehlende Ziel-ID
- **WHEN** `comment/list` ohne `targetId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `targetId`

#### Scenario: Unbekanntes Paket als Ziel
- **WHEN** `comment/list` mit `targetType` `workflow_package` und einer unbekannten ID aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `PACKAGE_NOT_FOUND`

### Requirement: Kommentar anlegen folgt dem Vertrag
`comment/create` SHALL als POST mit JSON-Body `targetType`, `targetId`, `body` und optional `mentionedUserIds` nach dem Vertrag antworten und den angelegten Kommentar liefern. `mentionedUserIds` MUST eine Liste positiver Ganzzahlen sein.

#### Scenario: Kommentar an einem Paket
- **WHEN** `comment/create` mit einem bestehenden Paket als Ziel und einem Text aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.id` ist gesetzt

#### Scenario: Leerer Text
- **WHEN** `comment/create` mit `body` aus Leerzeichen aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `body`

#### Scenario: Ungültige Erwähnung
- **WHEN** `comment/create` mit `mentionedUserIds` `["abc"]` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `mentionedUserIds`

#### Scenario: Unbekanntes Paket als Ziel beim Anlegen
- **WHEN** `comment/create` mit einer unbekannten Paket-ID als Ziel aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `PACKAGE_NOT_FOUND`

### Requirement: Kommentar erledigen und archivieren folgt dem Vertrag
`comment/resolve` und `comment/archive` SHALL als POST mit JSON-Body `commentId` und dem Wahrheitswert `resolved` bzw. `archived` nach dem Vertrag antworten und den geänderten Kommentar liefern. Gibt es den Kommentar in der Site nicht, MUST der Endpunkt mit 404 `COMMENT_NOT_FOUND` und `params.commentId` antworten.

#### Scenario: Kommentar erledigen
- **WHEN** `comment/resolve` mit der ID eines bestehenden Kommentars und `resolved` `true` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und der Kommentar ist erledigt

#### Scenario: Unbekannter Kommentar
- **WHEN** `comment/archive` mit einer unbekannten `commentId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404, `COMMENT_NOT_FOUND` und `params.commentId` ist die angefragte ID

#### Scenario: Fehlender Wahrheitswert
- **WHEN** `comment/resolve` ohne `resolved` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `resolved`

### Requirement: Pakete und Kommentare zu einem Inhalt folgen dem Vertrag
`workflow-package/packages-by-content` SHALL nach dem Vertrag antworten und zu `contentPath` die Kommentare des Inhalts und die Pakete mit ihren Kommentaren liefern.

#### Scenario: Inhalt abfragen
- **WHEN** `workflow-package/packages-by-content` mit einem `contentPath` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `contentPath`, `contentComments` und `packages`

#### Scenario: Fehlender Pfad
- **WHEN** `workflow-package/packages-by-content` ohne `contentPath` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `contentPath`
