# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
