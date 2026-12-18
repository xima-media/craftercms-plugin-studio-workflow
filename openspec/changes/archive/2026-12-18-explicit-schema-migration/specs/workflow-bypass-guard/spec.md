## MODIFIED Requirements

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

## ADDED Requirements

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
