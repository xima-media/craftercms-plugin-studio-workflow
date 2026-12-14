# Spec Delta

## MODIFIED Requirements

### Requirement: Einreichen wird auf jedem Schritt abgefangen
Der Guard SHALL das Einreichen über Studio für einen Inhalt in einem betroffenen Paket abfangen, unabhängig vom Schritt, auf dem das Paket steht. Das abgefangene Einreichen MUST blockiert werden.

#### Scenario: Einreichen auf einem Publish-Schritt
- **WHEN** das Paket auf einem Schritt mit `publish_live` steht und ein Nutzer ohne Publish-Recht den Inhalt über Studio einreichen will
- **THEN** fängt der Guard den Dialog ab
- **AND** das Einreichen wird nicht ausgeführt

#### Scenario: Einreichen auf einem anderen Schritt
- **WHEN** das Paket auf einem Schritt ohne Aktion steht und ein Nutzer ohne Publish-Recht den Inhalt über Studio einreichen will
- **THEN** fängt der Guard den Dialog ab
