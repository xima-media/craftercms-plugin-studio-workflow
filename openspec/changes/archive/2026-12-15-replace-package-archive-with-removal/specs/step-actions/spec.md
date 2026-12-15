# Spec Delta

## REMOVED Requirements

### Requirement: Schritt-Aktionen ohne Einreichen
**Reason**: Die Aktion `archive_package` entfällt, ihr Szenario lässt sich nicht umbenennen. Die Regel lebt mit `remove_package` in „Erlaubte Schritt-Aktionen“ weiter.
**Migration**: Ein gespeichertes `archive_package` wird nicht abgebildet und wirkt wie ein unbekannter Wert. Der Schritt wird im Editor neu auf „Paket entfernen“ gesetzt.

## ADDED Requirements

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
