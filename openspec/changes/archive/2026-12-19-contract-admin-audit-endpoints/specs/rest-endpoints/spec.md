## ADDED Requirements

### Requirement: Jeder Endpunkt folgt dem Vertrag
Jeder REST-Endpunkt des Plugins SHALL nach dem Vertrag antworten. Ein Endpunkt, der Daten ändert, MUST per POST mit JSON-Body
aufgerufen werden, ein lesender per GET.

#### Scenario: Ändernder Aufruf per POST
- **WHEN** ein Workflow über `admin/workflow/create` angelegt wird
- **THEN** geschieht das per POST mit JSON-Body und `siteId` als Query-Parameter

### Requirement: Workflows auflisten und anlegen folgt dem Vertrag
`admin/workflow/list` SHALL die Workflows der Site unter `result.workflows` liefern. `admin/workflow/create` SHALL als POST mit
JSON-Body, optional `name` und `withDefaultSteps` (Vorgabe `true`), einen Workflow anlegen und ihn so liefern, wie
`admin/workflow/get` ihn liefert. Ein fehlender oder leerer Name MUST durch einen Standardnamen ersetzt werden.

#### Scenario: Workflow anlegen
- **WHEN** `admin/workflow/create` mit `name` `Redaktion` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.workflow.name` ist `Redaktion` und `result.steps` enthält die
  Standardschritte

#### Scenario: Workflow ohne Schritte
- **WHEN** `admin/workflow/create` mit `withDefaultSteps` `false` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.steps` ist leer

#### Scenario: Ungültiger Schalter
- **WHEN** `admin/workflow/create` mit `withDefaultSteps` `"ja"` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `withDefaultSteps`

### Requirement: Publishing-Ziele folgen dem Vertrag
`admin/publishing/targets` SHALL nach dem Vertrag antworten und `stagingEnabled`, `targets`, `live` und `staging` liefern.

#### Scenario: Ziele lesen
- **WHEN** `admin/publishing/targets` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.targets` enthält mindestens das Live-Ziel

### Requirement: Audit-Log durchsuchen folgt dem Vertrag
`audit/list` SHALL nach dem Vertrag antworten und die Einträge seitenweise liefern. `page` MUST mindestens 1 sein, `pageSize`
zwischen 1 und 200, `sortBy`, `sortOrder`, `operation` und `targetType` aus ihren bekannten Werten, `from` und `to` gültige
Zeitangaben. Ein ungültiger Wert MUST mit 400 `INVALID_PARAMETER` und seinem Namen beantwortet werden.

#### Scenario: Einträge lesen
- **WHEN** `audit/list` ohne Filter aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `entries`, `total`, `page`, `pageSize`, `totalPages`,
  `hasNextPage` und `hasPreviousPage`

#### Scenario: Zu große Seite
- **WHEN** `audit/list` mit `pageSize` `500` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `pageSize`

#### Scenario: Unbekannte Operation
- **WHEN** `audit/list` mit `operation` `package_exploded` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `operation`

## MODIFIED Requirements

### Requirement: Erfolgsantwort
Jeder Endpunkt SHALL bei Erfolg mit HTTP 200 antworten und sein Ergebnis unter `result` liefern. Das Ergebnis MUST keine Felder
enthalten, die einen Fehlschlag anzeigen.

#### Scenario: Paket lesen
- **WHEN** `workflow-package/get` mit der ID eines bestehenden Pakets aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200
- **AND** `result.workflowPackage.id` ist die angefragte ID

### Requirement: Einheitlicher Fehler-Body
Schlägt ein Endpunkt fehl, SHALL die Antwort unter `result.error` die Felder `status`, `code`, `params`, `detail` und `requestId`
tragen. `status` MUST dem HTTP-Status der Antwort entsprechen, `code` ist ein flacher Code in Großbuchstaben, `params` ein Objekt
mit den Werten, die die Meldung braucht.

#### Scenario: Unbekanntes Paket
- **WHEN** `workflow-package/get` mit einer ID aufgerufen wird, zu der es kein Paket gibt
- **THEN** antwortet der Endpunkt mit HTTP 404
- **AND** `result.error.code` ist `PACKAGE_NOT_FOUND`
- **AND** `result.error.params.workflowPackageId` ist die angefragte ID
- **AND** `result.error.requestId` ist nicht leer

### Requirement: HTTP-Status nach Fehlerart
Jeder Endpunkt SHALL ungültige oder fehlende Eingaben mit 400, fehlende Berechtigung mit 403, eine nicht gefundene Ressource mit
404, eine am aktuellen Zustand scheiternde Änderung mit 409 und einen vorübergehend nicht verfügbaren Dienst mit 503 beantworten.
Jeder andere Fehler MUST mit 500 und dem Code `INTERNAL_ERROR` beantwortet werden.

#### Scenario: Fehlende Paket-ID
- **WHEN** `workflow-package/get` ohne `workflowPackageId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400
- **AND** `result.error.code` ist `MISSING_PARAMETER` und `result.error.params.name` ist `workflowPackageId`

#### Scenario: Schema nicht aktuell
- **GIVEN** das Schema des Plugins ist nicht aktuell
- **WHEN** `workflow-package/get` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 503
- **AND** `result.error.code` ist `SCHEMA_NOT_READY`

### Requirement: Unerwartete Fehler verraten keine Interna
Bei einem Fehler mit 500 SHALL `result.error.detail` leer bleiben. Meldung und Stacktrace der Ursache MUST nur im Log stehen.

#### Scenario: Datenbank nicht erreichbar
- **WHEN** ein Endpunkt wegen einer unerwarteten Exception fehlschlägt
- **THEN** antwortet er mit HTTP 500, `result.error.code` `INTERNAL_ERROR` und ohne `detail`
- **AND** das Log enthält die Exception mit Stacktrace und derselben `requestId`

### Requirement: Fehler-Log ohne personenbezogene Daten
Jeder Fehler eines Endpunkts SHALL genau einen Logeintrag mit dem Präfix `[crafterwf]`, der `requestId`, dem Endpunkt, der Site,
dem Code und dem Status erzeugen. Der Eintrag MUST weder Benutzername noch User-ID noch Werte aus Parametern oder Body der Anfrage
enthalten, abgesehen von der Site. Fehler mit 4xx werden als Warnung ohne Stacktrace geloggt, Fehler mit 500 als Fehler mit
Stacktrace.

#### Scenario: Fehler über die Request-ID finden
- **WHEN** `workflow-package/get` mit einer unbekannten ID fehlschlägt und die Antwort `requestId` `abc` trägt
- **THEN** findet `docker logs` mit `grep abc` genau einen Eintrag mit Endpunkt `workflow-package/get`, Code `PACKAGE_NOT_FOUND`
  und Status 404
- **AND** der Eintrag enthält weder den Benutzernamen des Aufrufers noch die angefragte Paket-ID

### Requirement: Benutzertexte entstehen im Frontend
Das Frontend SHALL einem Benutzer einen Fehler eines Endpunkts nur als übersetzte Meldung zum `code` mit eingesetzten `params`
zeigen. Für einen Code ohne eigene Meldung MUST eine allgemeine Meldung mit der `requestId` erscheinen. `detail` und Texte aus der
Antwort MUST NOT angezeigt werden.

#### Scenario: Bekannter Code
- **WHEN** das Frontend einen Fehler mit Code `PACKAGE_NOT_FOUND` erhält und die Oberfläche auf Deutsch steht
- **THEN** zeigt es die deutsche Meldung zu `PACKAGE_NOT_FOUND`

#### Scenario: Unbekannter Code
- **WHEN** das Frontend einen Fehler mit einem Code erhält, für den es keine Meldung kennt
- **THEN** zeigt es die allgemeine Fehlermeldung mit der `requestId` der Antwort

### Requirement: Ungültiger JSON-Body
Erhält ein Endpunkt, der einen JSON-Body erwartet, einen Body, der kein gültiges JSON ist, SHALL er mit HTTP 400,
`result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `body` antworten. Er MUST dabei nichts ändern.

#### Scenario: Paket entfernen mit kaputtem Body
- **WHEN** `workflow-package/remove` per POST mit dem Body `{"workflowPackageId":` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `body`

### Requirement: Textfelder nehmen nur Text an
Jeder Endpunkt SHALL ein Textfeld, das ein JSON-Objekt, eine Liste oder einen Boolean enthält, mit HTTP 400, `INVALID_PARAMETER`
und dem Feld in `params.name` ablehnen. Eine Zahl MUST als ihr Text gelesen werden.

#### Scenario: Titel als Objekt
- **WHEN** `workflow-package/update-title` mit `title` `{"text": "x"}` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `title`
