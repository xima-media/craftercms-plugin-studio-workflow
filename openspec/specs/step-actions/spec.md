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

### Requirement: Kette von Schritt-Aktionen bricht bei Kreislauf ab
Führt eine Schritt-Aktion ein Paket zu ihrem Erfolgsschritt und hat dieser wieder eine Aktion, SHALL das Plugin die Aktionen nacheinander ausführen. Betritt das Paket innerhalb einer solchen Kette denselben Schritt zum dritten Mal, MUST das Plugin die Kette abbrechen, ohne die Aktion dieses Schritts auszuführen. Das Paket MUST danach auf dem Schritt stehen, von dem es zuletzt kam, und der Benutzer erhält die Fehlermeldung der Schritt-Aktion.

#### Scenario: Zwei Schritte verweisen aufeinander
- **GIVEN** Schritt A und Schritt B veröffentlichen, der Erfolgsschritt von A ist B und der von B ist A
- **WHEN** ein Benutzer ein Paket auf A verschiebt
- **THEN** laufen die Aktionen von A, B, A und B nacheinander
- **AND** beim dritten Betreten von A bricht die Kette ab, ohne die Aktion von A auszuführen
- **AND** das Paket steht auf B und der Benutzer erhält eine Fehlermeldung der Schritt-Aktion

#### Scenario: Ein Schritt wird zweimal betreten
- **GIVEN** eine Kette, in der ein Paket einen Schritt zweimal betritt und danach auf einem Schritt ohne Aktion endet
- **WHEN** ein Benutzer das Paket auf den ersten Schritt der Kette verschiebt
- **THEN** laufen alle Aktionen der Kette und das Paket steht auf dem letzten Schritt
