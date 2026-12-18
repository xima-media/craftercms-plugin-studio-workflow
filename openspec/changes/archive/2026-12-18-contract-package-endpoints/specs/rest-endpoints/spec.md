## ADDED Requirements

### Requirement: Paketfelder ändern folgt dem Vertrag
`workflow-package/update-title`, `update-description` und `update-due-on` SHALL als POST mit JSON-Body `workflowPackageId` und dem neuen Wert nach dem Vertrag antworten und das geänderte Paket liefern. Der Titel MUST nicht leer und höchstens 512 Zeichen lang sein, die Beschreibung höchstens 10.000 Zeichen. `description` und `dueOn` MUST im Body stehen, ein leerer Text oder `null` leert das jeweilige Feld. Ein unbekanntes Paket MUST mit 404 `PACKAGE_NOT_FOUND` beantwortet werden.

#### Scenario: Titel ändern
- **WHEN** `workflow-package/update-title` mit einem bestehenden Paket und einem neuen Titel aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.title` ist der neue Titel

#### Scenario: Zu langer Titel
- **WHEN** `workflow-package/update-title` mit einem Titel aus 513 Zeichen aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `title`

#### Scenario: Fälligkeit leeren
- **WHEN** `workflow-package/update-due-on` mit `dueOn` `null` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und das Paket hat keine Fälligkeit

#### Scenario: Beschreibung leeren
- **WHEN** `workflow-package/update-description` mit `description` `null` oder einem leeren Text aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und das Paket hat keine Beschreibung

#### Scenario: Ungültiges Datum
- **WHEN** `workflow-package/update-due-on` mit `dueOn` `morgen` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `dueOn`

#### Scenario: Beschreibung fehlt
- **WHEN** `workflow-package/update-description` ohne den Schlüssel `description` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `description`

#### Scenario: Unbekanntes Paket beim Ändern
- **WHEN** `workflow-package/update-title` mit einer unbekannten `workflowPackageId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `PACKAGE_NOT_FOUND`

### Requirement: Anhänge lesen folgt dem Vertrag
`workflow-package/details` SHALL nach dem Vertrag antworten und die Anhänge eines Pakets unter `result.attachments` liefern. Ein unbekanntes Paket MUST mit 404 `PACKAGE_NOT_FOUND` beantwortet werden.

#### Scenario: Anhänge lesen
- **WHEN** `workflow-package/details` mit einem bestehenden Paket aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.attachments` ist eine Liste

#### Scenario: Unbekanntes Paket beim Lesen der Anhänge
- **WHEN** `workflow-package/details` mit einer unbekannten `workflowPackageId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `PACKAGE_NOT_FOUND`

### Requirement: Inhalt anhängen folgt dem Vertrag
`workflow-package/attach-content` SHALL als POST mit JSON-Body `workflowPackageId`, `contentPath` und optional `displayName` nach dem Vertrag antworten und den Anhang liefern. Ist der Inhalt schon angehängt, MUST der bestehende Anhang unverändert geliefert werden.

#### Scenario: Inhalt anhängen
- **WHEN** `workflow-package/attach-content` mit einem bestehenden Paket und einem Inhaltspfad aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.id` ist gesetzt

#### Scenario: Pfad fehlt
- **WHEN** `workflow-package/attach-content` ohne `contentPath` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `contentPath`

### Requirement: Anhang entfernen folgt dem Vertrag
`workflow-package/remove-attachment` SHALL als POST mit JSON-Body `workflowPackageId` und `attachmentId` den Anhang dieses Pakets entfernen und `{ removed: true, attachmentId }` liefern. Gehört der Anhang nicht zu diesem Paket oder existiert er nicht, MUST der Endpunkt mit 404 `ATTACHMENT_NOT_FOUND` und `params.attachmentId` antworten und weder etwas löschen noch protokollieren.

#### Scenario: Anhang entfernen
- **WHEN** `workflow-package/remove-attachment` mit einem Anhang des genannten Pakets aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und der Anhang ist entfernt

#### Scenario: Anhang eines anderen Pakets
- **WHEN** `workflow-package/remove-attachment` mit Paket A und der ID eines Anhangs von Paket B aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `ATTACHMENT_NOT_FOUND`
- **AND** der Anhang von Paket B besteht weiter und das Audit-Log enthält keinen neuen Eintrag

### Requirement: Textfelder nehmen nur Text an
Ein Endpunkt nach dem Muster SHALL ein Textfeld, das ein JSON-Objekt, eine Liste oder einen Boolean enthält, mit HTTP 400, `INVALID_PARAMETER` und dem Feld in `params.name` ablehnen. Eine Zahl MUST als ihr Text gelesen werden.

#### Scenario: Titel als Objekt
- **WHEN** `workflow-package/update-title` mit `title` `{"text": "x"}` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `title`
