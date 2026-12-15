# Spec Delta

## MODIFIED Requirements

### Requirement: Guard greift nur bei Workflows mit Publish-Schritt
Der Guard SHALL einen Studio-Dialog nur dann abfangen, wenn mindestens ein Inhalt des Dialogs in einem Paket liegt, dessen Workflow mindestens einen Schritt mit `publish_staging` oder `publish_live` hat.

#### Scenario: Workflow ohne Publish-Schritt
- **WHEN** ein Inhalt in einem Paket eines Workflows ohne Publish-Schritt liegt und ein Nutzer ihn über Studio einreicht oder veröffentlicht
- **THEN** öffnet sich Studios Dialog ohne Eingriff des Guards

#### Scenario: Inhalt in keinem Paket
- **WHEN** ein Inhalt in keinem Paket liegt
- **THEN** öffnet sich Studios Dialog ohne Eingriff des Guards
