# step-actions Specification

## Purpose

Legt fest, welche automatischen Aktionen ein Workflow-Schritt ausführen kann, wenn ein Paket ihn betritt, und wie die Definition eines Schritts mit unbekannten Aktionswerten gelesen wird.

## Requirements

### Requirement: Schritt-Aktionen ohne Einreichen
Ein Workflow-Schritt SHALL genau eine der Aktionen `none`, `publish_staging`, `publish_live` oder `archive_package` tragen. Das Plugin MUST beim Betreten eines Schritts keinen Inhalt in Studios Workflow einreichen.

#### Scenario: Editor bietet nur noch Veröffentlichen und Archivieren an
- **WHEN** ein Admin im Workflow-Editor die Aktion eines Schritts auswählt
- **THEN** stehen „Keine“, „Auf Staging veröffentlichen“, „Auf Live veröffentlichen“ und „Paket archivieren“ zur Wahl
- **AND** „Veröffentlichung anfordern“ wird für keine Umgebung angeboten

#### Scenario: Speichern einer Einreichen-Aktion über die API
- **WHEN** `admin/workflow/save` einen Schritt mit `actionType` `request_publish_live` erhält
- **THEN** ist der Schritt nach erneutem Laden ohne Aktion (`none`)

### Requirement: Unbekannte Aktionswerte wirken nicht
Eine Workflow-Definition, deren Schritt einen unbekannten `actionType` enthält, darunter `request_publish_staging` und `request_publish_live`, SHALL so gelesen werden, als hätte der Schritt keine Aktion.

#### Scenario: Paket betritt einen Schritt mit altem Aktionswert
- **WHEN** in der Definition eines Schritts `"actionType": "request_publish_live"` steht und ein Paket in diesen Schritt verschoben wird
- **THEN** bleibt das Paket ohne automatische Aktion auf dem Schritt
- **AND** kein Inhalt des Pakets wird in Studios Workflow eingereicht

#### Scenario: Board und Editor zeigen den alten Wert nicht
- **WHEN** eine Definition mit `"actionType": "request_publish_staging"` geladen wird
- **THEN** liefern Board und Workflow-Editor für diesen Schritt `actionType` `none`
