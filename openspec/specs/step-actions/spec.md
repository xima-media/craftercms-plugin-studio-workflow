# step-actions Specification

## Purpose

Legt fest, welche automatischen Aktionen ein Workflow-Schritt ausführen kann, wenn ein Paket ihn betritt, und wie die Definition eines Schritts mit unbekannten Aktionswerten gelesen wird.

## Requirements

### Requirement: Unbekannte Aktionswerte wirken nicht
Eine Workflow-Definition, deren Schritt einen unbekannten `actionType` enthält, darunter `request_publish_staging` und `request_publish_live`, SHALL so gelesen werden, als hätte der Schritt keine Aktion.

#### Scenario: Paket betritt einen Schritt mit altem Aktionswert
- **WHEN** in der Definition eines Schritts `"actionType": "request_publish_live"` steht und ein Paket in diesen Schritt verschoben wird
- **THEN** bleibt das Paket ohne automatische Aktion auf dem Schritt
- **AND** kein Inhalt des Pakets wird in Studios Workflow eingereicht

#### Scenario: Board und Editor zeigen den alten Wert nicht
- **WHEN** eine Definition mit `"actionType": "request_publish_staging"` geladen wird
- **THEN** liefern Board und Workflow-Editor für diesen Schritt `actionType` `none`

### Requirement: Erlaubte Schritt-Aktionen
Ein Workflow-Schritt SHALL genau eine der Aktionen `none`, `publish_staging`, `publish_live` oder `remove_package` tragen. Das Plugin MUST beim Betreten eines Schritts keinen Inhalt in Studios Workflow einreichen.

#### Scenario: Editor bietet nur noch Veröffentlichen und Entfernen an
- **WHEN** ein Admin im Workflow-Editor die Aktion eines Schritts auswählt
- **THEN** stehen „Keine“, „Auf Staging veröffentlichen“, „Auf Live veröffentlichen“ und „Paket entfernen“ zur Wahl
- **AND** „Veröffentlichung anfordern“ wird für keine Umgebung angeboten

#### Scenario: Speichern einer Einreichen-Aktion über die API
- **WHEN** `admin/workflow/save` einen Schritt mit `actionType` `request_publish_live` erhält
- **THEN** ist der Schritt nach erneutem Laden ohne Aktion (`none`)

### Requirement: Entfernen-Schritt entfernt das Paket
Betritt ein Paket einen Schritt mit der Aktion `remove_package`, SHALL das Plugin das Paket nach den Regeln von `package-removal` entfernen. Ein solcher Schritt MUST keinen Erfolgsschritt tragen, ein gesendeter `actionSuccessStepId` wird beim Speichern verworfen.

#### Scenario: Paket auf Entfernen-Schritt verschieben
- **WHEN** ein Benutzer auf dem Board ein Paket auf einen Schritt mit `remove_package` zieht
- **THEN** fragt ein Bestätigungsdialog nach, der nennt, dass das Paket endgültig aus dem Workflow entfernt wird
- **AND** nach Bestätigung verschwindet das Paket vom Board und ist nicht mehr in der Datenbank

#### Scenario: Erfolgsschritt am Entfernen-Schritt
- **WHEN** `admin/workflow/save` einen Schritt mit `actionType` `remove_package` und gesetztem `actionSuccessStepId` erhält
- **THEN** ist der Schritt nach erneutem Laden ohne Erfolgsschritt

#### Scenario: Entfernen schlägt fehl
- **WHEN** das Entfernen beim Betreten eines Schritts mit `remove_package` fehlschlägt
- **THEN** steht das Paket mit allen Daten wieder auf dem vorherigen Schritt
- **AND** der Benutzer erhält die Fehlermeldung der Schritt-Aktion
