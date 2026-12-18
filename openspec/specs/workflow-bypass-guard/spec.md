# workflow-bypass-guard Specification

## Purpose

Legt fest, wann der Bypass Guard Studios Dialoge zum Veröffentlichen, Einreichen und Ablehnen für Inhalte in einem Workflow-Paket abfängt, damit Freigabe und Veröffentlichung über das Board laufen.

## Requirements

### Requirement: Guard greift nur bei Workflows mit Publish-Schritt
Der Guard SHALL einen Studio-Dialog nur dann abfangen, wenn mindestens ein Inhalt des Dialogs in einem Paket liegt, dessen Workflow mindestens einen Schritt mit `publish_staging` oder `publish_live` hat. Einzige Ausnahme ist ein nicht aktuelles Schema: Antwortet die Bypass-Prüfung mit `SCHEMA_NOT_READY`, MUST der Guard den Dialog unabhängig von Paket und Workflow abfangen, wie unter „Guard blockiert bei nicht aktuellem Schema“ beschrieben.

#### Scenario: Workflow ohne Publish-Schritt
- **WHEN** ein Inhalt in einem Paket eines Workflows ohne Publish-Schritt liegt und ein Nutzer ihn über Studio einreicht oder veröffentlicht
- **THEN** öffnet sich Studios Dialog ohne Eingriff des Guards

#### Scenario: Inhalt in keinem Paket
- **WHEN** ein Inhalt in keinem Paket liegt
- **THEN** öffnet sich Studios Dialog ohne Eingriff des Guards

#### Scenario: Inhalt in keinem Paket bei nicht aktuellem Schema
- **GIVEN** das Schema ist nicht aktuell
- **WHEN** ein Nutzer einen Inhalt, der in keinem Paket liegt, über Studio veröffentlichen will
- **THEN** fängt der Guard den Dialog ab und zeigt den Hinweis auf Project Tools

### Requirement: Einreichen wird auf jedem Schritt abgefangen
Der Guard SHALL das Einreichen über Studio für einen Inhalt in einem betroffenen Paket abfangen, unabhängig vom Schritt, auf dem das Paket steht. Das abgefangene Einreichen MUST blockiert werden.

#### Scenario: Einreichen auf einem Publish-Schritt
- **WHEN** das Paket auf einem Schritt mit `publish_live` steht und ein Nutzer ohne Publish-Recht den Inhalt über Studio einreichen will
- **THEN** fängt der Guard den Dialog ab
- **AND** das Einreichen wird nicht ausgeführt

#### Scenario: Einreichen auf einem anderen Schritt
- **WHEN** das Paket auf einem Schritt ohne Aktion steht und ein Nutzer ohne Publish-Recht den Inhalt über Studio einreichen will
- **THEN** fängt der Guard den Dialog ab

### Requirement: Einreichen eines Nutzers ohne Publish-Recht wird erkannt
Der Guard SHALL einen Studio-Publish-Dialog als Einreichen einstufen, sobald für mindestens einen Inhalt des Dialogs die Aktion Veröffentlichen nicht verfügbar ist.

#### Scenario: Redakteur ohne Publish-Recht
- **WHEN** ein Nutzer ohne Publish-Recht auf einem Inhalt Studios Publish-Dialog öffnet
- **THEN** prüft der Guard den Dialog als Einreichen und nicht als Veröffentlichen

### Requirement: Veröffentlichen auf dem Publish-Schritt bleibt möglich
Der Guard SHALL das Veröffentlichen über Studio nicht abfangen, solange das Paket auf einem Schritt mit `publish_staging` oder `publish_live` steht. Auf jedem anderen Schritt MUST er es abfangen.

#### Scenario: Erneutes Veröffentlichen auf dem Publish-Schritt
- **WHEN** ein Paket nach seiner Schritt-Aktion auf einem Schritt mit `publish_live` ohne Erfolgsschritt stehen bleibt und ein Publisher den Inhalt über Studio erneut veröffentlicht
- **THEN** öffnet sich Studios Dialog ohne Eingriff des Guards

#### Scenario: Veröffentlichen auf einem anderen Schritt
- **WHEN** das Paket auf einem Schritt ohne Aktion steht und ein Publisher den Inhalt über Studio veröffentlichen will
- **THEN** fängt der Guard den Dialog ab

### Requirement: Guard blockiert bei nicht aktuellem Schema
Antwortet die Bypass-Prüfung mit `SCHEMA_NOT_READY`, SHALL der Guard die abgefangene Studio-Aktion blockieren und einen Hinweis zeigen, dass ein Administrator das Schema unter Project Tools → Crafter Workflow installieren oder aktualisieren muss. Bei jedem anderen Fehler der Prüfung MUST er Studios Dialog ohne Eingriff öffnen.

#### Scenario: Veröffentlichen bei veraltetem Schema
- **GIVEN** das Schema ist nicht aktuell
- **WHEN** ein Nutzer einen Inhalt über Studio veröffentlichen oder einreichen will
- **THEN** zeigt der Guard den Hinweis auf Project Tools
- **AND** Studios Dialog öffnet sich nicht

#### Scenario: Andere Störung der Prüfung
- **WHEN** die Bypass-Prüfung mit einem anderen Fehler als `SCHEMA_NOT_READY` scheitert
- **THEN** öffnet sich Studios Dialog ohne Eingriff des Guards
