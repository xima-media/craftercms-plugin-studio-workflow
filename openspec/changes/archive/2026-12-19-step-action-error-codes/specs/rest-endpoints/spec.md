## MODIFIED Requirements

### Requirement: Erfolgsantwort
Jeder Endpunkt SHALL bei Erfolg mit HTTP 200 antworten und sein Ergebnis unter `result` liefern. Das Ergebnis MUST keine Felder
enthalten, die einen Fehlschlag anzeigen. Ausgenommen sind `workflow-package/move` und `workflow-package/create`: Sie MUST einen
Fehlschlag der Schritt-Aktion in `result.stepActionError` und ein blockiertes Verschieben in `result.moveBlocked` melden, jeweils
mit `code` und `params`.

#### Scenario: Paket lesen
- **WHEN** `workflow-package/get` mit der ID eines bestehenden Pakets aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200
- **AND** `result.workflowPackage.id` ist die angefragte ID

### Requirement: Paket verschieben folgt dem Vertrag
`workflow-package/move` SHALL per POST mit JSON-Body aufgerufen werden und nach dem Muster antworten. Ein an Übergangs- oder Inhaltsregeln gescheitertes Verschieben MUST weiterhin eine Erfolgsantwort sein, mit `result.moveBlocked` aus `code` und `params`. Ein Verschieben in einen anderen Schritt ohne Zuständigkeit für den Quell-Schritt MUST vor Übergangs- und Inhaltsregel mit HTTP 403 und dem Code `NOT_RESPONSIBLE_FOR_STEP` abgelehnt werden.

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

#### Scenario: Übergang nicht erlaubt
- **WHEN** `workflow-package/move` ein Paket auf einen Schritt verschieben soll, der nicht unter den erlaubten Übergängen seines Schritts steht
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.moveBlocked.code` `MOVE_TRANSITION_NOT_ALLOWED` und `result.moveBlocked.params.workflowStepId` mit dem Ziel-Schritt
- **AND** das Paket bleibt in seinem Schritt

#### Scenario: Inhaltsregel verletzt
- **WHEN** `workflow-package/move` ein Paket auf einen Schritt verschieben soll, dessen Inhaltsregel einen Inhalt des Pakets nicht annimmt
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.moveBlocked.code` `MOVE_CONTENT_NOT_ALLOWED`, `result.moveBlocked.params.workflowStepId` mit dem Ziel-Schritt und `result.moveBlocked.params.contentPath` mit dem Pfad dieses Inhalts
- **AND** das Paket bleibt in seinem Schritt

## ADDED Requirements

### Requirement: Fehlschlag der Schritt-Aktion als Code
`workflow-package/move` und `workflow-package/create` SHALL einen Fehlschlag der Schritt-Aktion als `result.stepActionError` aus `code` und `params` melden, zusammen mit `reverted` und `workflowStepId`. Die Antwort MUST keinen Text vom Server zum Fehlschlag enthalten.

#### Scenario: Schritt-Aktion schlägt fehl
- **WHEN** ein Paket auf einen Schritt verschoben wird, dessen Aktion fehlschlägt
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.stepActionError.code` nennt den Grund, `result.reverted` und `result.workflowStepId` nennen den Stand danach
- **AND** die Antwort enthält keinen Text vom Server zum Fehlschlag

#### Scenario: Schritt-Aktion beim Anlegen schlägt fehl
- **WHEN** ein Paket auf einem Schritt angelegt wird, dessen Aktion fehlschlägt
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.stepActionError.code` nennt den Grund, `result.reverted` ist `false` und das Paket steht auf diesem Schritt
