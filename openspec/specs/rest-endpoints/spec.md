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
`workflow-package/move` SHALL per POST mit JSON-Body aufgerufen werden und nach dem Muster antworten. Ein an Übergangs- oder Inhaltsregeln gescheitertes Verschieben MUST weiterhin eine Erfolgsantwort mit `moveBlocked` sein. Ein Verschieben in einen anderen Schritt ohne Zuständigkeit für den Quell-Schritt MUST vor Übergangs- und Inhaltsregel mit HTTP 403 und dem Code `NOT_RESPONSIBLE_FOR_STEP` abgelehnt werden.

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

#### Scenario: Ohne Zuständigkeit aus dem Schritt
- **WHEN** `workflow-package/move` ein Paket in einen anderen Schritt verschieben soll und der Aufrufer keine der zuständigen Rollen des Schritts hat, in dem das Paket steht
- **THEN** antwortet der Endpunkt mit HTTP 403, `result.error.code` `NOT_RESPONSIBLE_FOR_STEP` und `result.error.params.workflowStepId` mit der ID dieses Schritts
- **AND** das Paket bleibt in seinem Schritt und es entsteht kein Audit-Eintrag

### Requirement: Board lesen folgt dem Vertrag
`workflow/board` SHALL per GET aufgerufen werden und nach dem Muster antworten. Jeder Schritt im Ergebnis MUST `responsibleRoles` tragen und MUST NOT `roleRule` tragen. `currentUser` MUST die Rollen des Aufrufers im Projekt als `roles` tragen und MUST NOT seine Gruppen enthalten.

#### Scenario: Board lesen
- **WHEN** `workflow/board` mit der ID eines bestehenden Workflows aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.workflowSteps` enthält jeden Schritt mit seiner Liste `responsibleRoles` und `result.currentUser.roles` ist eine Liste

#### Scenario: Unbekannter Workflow auf dem Board
- **WHEN** `workflow/board` mit einer `workflowId` aufgerufen wird, zu der es keinen Workflow gibt
- **THEN** antwortet der Endpunkt mit HTTP 404, `result.error.code` `WORKFLOW_NOT_FOUND` und `result.error.params.workflowId`

#### Scenario: Site ohne Workflow
- **WHEN** `workflow/board` ohne `workflowId` in einer Site aufgerufen wird, die keine Workflow-Definition hat
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `NO_WORKFLOW`

### Requirement: Workflow-Definition lesen folgt dem Vertrag
`admin/workflow/get` SHALL per GET aufgerufen werden und nach dem Muster antworten.

#### Scenario: Definition lesen
- **WHEN** `admin/workflow/get` mit der ID eines bestehenden Workflows aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.steps` enthält jeden Schritt mit `responsibleRoles`

#### Scenario: Fehlende Workflow-ID beim Lesen
- **WHEN** `admin/workflow/get` ohne `workflowId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `MISSING_PARAMETER` und `result.error.params.name` `workflowId`

#### Scenario: Unbekannter Workflow beim Lesen
- **WHEN** `admin/workflow/get` mit einer `workflowId` aufgerufen wird, zu der es keinen Workflow gibt
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `WORKFLOW_NOT_FOUND`

### Requirement: Workflow-Definition speichern folgt dem Vertrag
`admin/workflow/save` SHALL per POST mit JSON-Body aufgerufen werden und nach dem Muster antworten. Fehlende oder ungültige Schritte MUST mit 400 abgelehnt werden, ohne die Definition zu ändern.

#### Scenario: Definition speichern
- **WHEN** `admin/workflow/save` mit `workflowId` und einer Liste benannter Schritte im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `admin/workflow/get` liefert danach die gespeicherten Schritte

#### Scenario: Fehlende Workflow-ID beim Speichern
- **WHEN** `admin/workflow/save` ohne `workflowId` im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `MISSING_PARAMETER` und `result.error.params.name` `workflowId`

#### Scenario: Keine Schritte
- **WHEN** `admin/workflow/save` mit fehlender, leerer oder nicht als Liste gesendeter `steps` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `steps`

#### Scenario: Schritt ohne Namen
- **WHEN** `admin/workflow/save` mit einem Schritt ohne Namen aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `steps`
- **AND** die gespeicherte Definition bleibt unverändert

#### Scenario: Zuständige Rollen keine Liste
- **WHEN** `admin/workflow/save` mit einem Schritt aufgerufen wird, dessen `responsibleRoles` vorhanden, aber keine Liste ist
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `steps`

#### Scenario: Unbekannter Workflow beim Speichern
- **WHEN** `admin/workflow/save` mit einer `workflowId` aufgerufen wird, zu der es keinen Workflow gibt
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `WORKFLOW_NOT_FOUND`

### Requirement: Rollen des Projekts auflisten
`admin/site-roles/list` SHALL per GET nach dem Muster antworten und unter `result.roles` die Rollen liefern, die das Role-Mapping des Projekts nennt, jede genau einmal und alphabetisch sortiert.

#### Scenario: Standard-Role-Mapping
- **WHEN** `admin/site-roles/list` für ein Projekt mit dem Standard-Role-Mapping aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.roles` ist `["admin", "author", "developer", "publisher", "reviewer"]`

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
