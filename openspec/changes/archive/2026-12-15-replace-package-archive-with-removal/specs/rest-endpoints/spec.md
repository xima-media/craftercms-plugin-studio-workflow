# Spec Delta

## ADDED Requirements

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
