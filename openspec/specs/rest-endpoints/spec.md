# rest-endpoints Specification

## Purpose

Legt den Vertrag der REST-Endpunkte des Plugins fest: wie Erfolg und Fehler beantwortet werden, welcher HTTP-Status und Fehlercode wofür steht, wie ein Fehler im Log auffindbar ist und wie das Frontend ihn dem Benutzer zeigt. Er gilt für jeden Endpunkt, der nach diesem Muster gebaut ist.

## Requirements

### Requirement: Erfolgsantwort
Ein Endpunkt nach dem Muster SHALL bei Erfolg mit HTTP 200 antworten und sein Ergebnis unter `result` liefern. Das Ergebnis MUST keine Felder enthalten, die einen Fehlschlag anzeigen.

#### Scenario: Paket lesen
- **WHEN** `workflow-package/get` mit der ID eines bestehenden Pakets aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200
- **AND** `result.workflowPackage.id` ist die angefragte ID

### Requirement: Einheitlicher Fehler-Body
Schlägt ein Endpunkt nach dem Muster fehl, SHALL die Antwort unter `result.error` die Felder `status`, `code`, `params`, `detail` und `requestId` tragen. `status` MUST dem HTTP-Status der Antwort entsprechen, `code` ist ein flacher Code in Großbuchstaben, `params` ein Objekt mit den Werten, die die Meldung braucht.

#### Scenario: Unbekanntes Paket
- **WHEN** `workflow-package/get` mit einer ID aufgerufen wird, zu der es kein Paket gibt
- **THEN** antwortet der Endpunkt mit HTTP 404
- **AND** `result.error.code` ist `PACKAGE_NOT_FOUND`
- **AND** `result.error.params.workflowPackageId` ist die angefragte ID
- **AND** `result.error.requestId` ist nicht leer

### Requirement: HTTP-Status nach Fehlerart
Ein Endpunkt nach dem Muster SHALL ungültige oder fehlende Eingaben mit 400, fehlende Berechtigung mit 403, eine nicht gefundene Ressource mit 404 und eine am aktuellen Zustand scheiternde Änderung mit 409 beantworten. Jeder andere Fehler MUST mit 500 und dem Code `INTERNAL_ERROR` beantwortet werden.

#### Scenario: Fehlende Paket-ID
- **WHEN** `workflow-package/get` ohne `workflowPackageId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400
- **AND** `result.error.code` ist `MISSING_PARAMETER` und `result.error.params.name` ist `workflowPackageId`

### Requirement: Unerwartete Fehler verraten keine Interna
Bei einem Fehler mit 500 SHALL `result.error.detail` leer bleiben. Meldung und Stacktrace der Ursache MUST nur im Log stehen.

#### Scenario: Datenbank nicht erreichbar
- **WHEN** ein Endpunkt nach dem Muster wegen einer unerwarteten Exception fehlschlägt
- **THEN** antwortet er mit HTTP 500, `result.error.code` `INTERNAL_ERROR` und ohne `detail`
- **AND** das Log enthält die Exception mit Stacktrace und derselben `requestId`

### Requirement: Fehler-Log ohne personenbezogene Daten
Jeder Fehler eines Endpunkts nach dem Muster SHALL genau einen Logeintrag mit dem Präfix `[crafterwf]`, der `requestId`, dem Endpunkt, der Site, dem Code und dem Status erzeugen. Der Eintrag MUST weder Benutzername noch User-ID noch Werte aus Parametern oder Body der Anfrage enthalten, abgesehen von der Site. Fehler mit 4xx werden als Warnung ohne Stacktrace geloggt, Fehler mit 500 als Fehler mit Stacktrace.

#### Scenario: Fehler über die Request-ID finden
- **WHEN** `workflow-package/get` mit einer unbekannten ID fehlschlägt und die Antwort `requestId` `abc` trägt
- **THEN** findet `docker logs` mit `grep abc` genau einen Eintrag mit Endpunkt `workflow-package/get`, Code `PACKAGE_NOT_FOUND` und Status 404
- **AND** der Eintrag enthält weder den Benutzernamen des Aufrufers noch die angefragte Paket-ID

### Requirement: Benutzertexte entstehen im Frontend
Das Frontend SHALL einem Benutzer einen Fehler eines Endpunkts nach dem Muster nur als übersetzte Meldung zum `code` mit eingesetzten `params` zeigen. Für einen Code ohne eigene Meldung MUST eine allgemeine Meldung mit der `requestId` erscheinen. `detail` und Texte aus der Antwort MUST NOT angezeigt werden.

#### Scenario: Bekannter Code
- **WHEN** das Frontend einen Fehler mit Code `PACKAGE_NOT_FOUND` erhält und die Oberfläche auf Deutsch steht
- **THEN** zeigt es die deutsche Meldung zu `PACKAGE_NOT_FOUND`

#### Scenario: Unbekannter Code
- **WHEN** das Frontend einen Fehler mit einem Code erhält, für den es keine Meldung kennt
- **THEN** zeigt es die allgemeine Fehlermeldung mit der `requestId` der Antwort

### Requirement: Ungültiger JSON-Body
Erhält ein Endpunkt nach dem Muster, der einen JSON-Body erwartet, einen Body, der kein gültiges JSON ist, SHALL er mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `body` antworten. Er MUST dabei nichts ändern.

#### Scenario: Paket entfernen mit kaputtem Body
- **WHEN** `workflow-package/remove` per POST mit dem Body `{"workflowPackageId":` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `body`

### Requirement: Paket anlegen folgt dem Vertrag
`workflow-package/create` SHALL per POST mit JSON-Body aufgerufen werden und nach dem Muster antworten.

#### Scenario: Paket anlegen
- **WHEN** `workflow-package/create` per POST mit der ID eines Schritts, der das Anlegen erlaubt, und einem Titel im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält die ID des neuen Pakets

#### Scenario: Schritt erlaubt kein Anlegen
- **WHEN** `workflow-package/create` mit der ID eines Schritts aufgerufen wird, der das Anlegen nicht erlaubt
- **THEN** antwortet der Endpunkt mit HTTP 409, `result.error.code` `ADD_PACKAGE_NOT_ALLOWED` und `result.error.params.workflowStepId`
- **AND** es entsteht kein Paket

#### Scenario: Unbekannter Schritt beim Anlegen
- **WHEN** `workflow-package/create` mit einer `workflowStepId` aufgerufen wird, die in keinem Workflow der Site existiert
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `STEP_NOT_FOUND`

#### Scenario: Fehlender Schritt beim Anlegen
- **WHEN** `workflow-package/create` ohne `workflowStepId` im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400 und `result.error.code` `MISSING_PARAMETER`

#### Scenario: Anlegen in einem Entfernen-Schritt
- **WHEN** ein Paket in einem Schritt mit der Aktion `remove_package` angelegt wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.removed` `true`

### Requirement: Paket verschieben folgt dem Vertrag
`workflow-package/move` SHALL per POST mit JSON-Body aufgerufen werden und nach dem Muster antworten. Ein an Übergangs- oder Inhaltsregeln gescheitertes Verschieben MUST weiterhin eine Erfolgsantwort mit `moveBlocked` sein.

#### Scenario: Paket verschieben
- **WHEN** `workflow-package/move` per POST mit Paket-ID, Ziel-Schritt und Index im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und das Paket steht im Ziel-Schritt

#### Scenario: Verschieben auf einen Entfernen-Schritt
- **WHEN** ein Paket per `workflow-package/move` auf einen Schritt mit der Aktion `remove_package` verschoben wird
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.removed` `true` und der Paket-ID

#### Scenario: Unbekanntes Paket beim Verschieben
- **WHEN** `workflow-package/move` mit einer Paket-ID aufgerufen wird, zu der es kein Paket gibt
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `PACKAGE_NOT_FOUND`

#### Scenario: Unbekannter Ziel-Schritt
- **WHEN** `workflow-package/move` mit einer `workflowStepId` aufgerufen wird, die im Workflow des Pakets nicht existiert
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `STEP_NOT_FOUND`
- **AND** das Paket bleibt in seinem Schritt

#### Scenario: Fehlender Ziel-Schritt
- **WHEN** `workflow-package/move` ohne `workflowStepId` im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400 und `result.error.code` `MISSING_PARAMETER`
