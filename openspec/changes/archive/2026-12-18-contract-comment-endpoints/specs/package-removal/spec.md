## MODIFIED Requirements

### Requirement: Abhängige Daten werden mitgelöscht
Beim Entfernen eines Pakets SHALL das Plugin in einem Zug auch seine Content-Referenzen, die Kommentare am Paket und die Benachrichtigungen löschen, deren Ziel das Paket ist. Inhalte der Site MUST unverändert bleiben. Schlägt einer der Löschschritte fehl, MUST das Paket mit allen Daten erhalten bleiben.

#### Scenario: Paket mit Inhalten, Kommentar und Benachrichtigung
- **WHEN** ein Paket mit einem angehängten Inhalt, einem Kommentar am Paket und einer Benachrichtigung auf das Paket entfernt wird
- **THEN** antwortet `comment/archive` mit der ID des Kommentars mit HTTP 404 und `result.error.code` `COMMENT_NOT_FOUND`
- **AND** `notification/list` mit `includeArchived=true` enthält keine Benachrichtigung mit dem Paket als Ziel
- **AND** der angehängte Inhalt existiert in der Site unverändert weiter

#### Scenario: Kommentar am Inhalt bleibt
- **WHEN** ein Paket entfernt wird, dessen angehängter Inhalt selbst einen Kommentar trägt
- **THEN** bleibt der Kommentar am Inhalt erhalten
