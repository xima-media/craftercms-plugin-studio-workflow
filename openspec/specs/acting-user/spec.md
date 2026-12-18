# acting-user Specification

## Purpose

Legt fest, wie das Plugin den angemeldeten Benutzer erkennt, dessen ID und Namen es an Pakete, Kommentare, Anhänge, Audit-Einträge und Benachrichtigungen schreibt, ohne dass ein Benutzer dafür weitere globale Rechte braucht.

## Requirements

### Requirement: Angemeldeter Benutzer
Ein Endpunkt, der im Namen des angemeldeten Benutzers handelt oder dessen eigene Daten liest, SHALL dafür User-ID und Benutzernamen dieses Benutzers verwenden, für jeden Benutzer mit Zugang zum Projekt und ohne weitere globale Rechte. Ist der angemeldete Benutzer nicht bekannt, MUST ein solcher Endpunkt den Aufruf ablehnen.

#### Scenario: Redakteur legt ein Paket an
- **WHEN** ein Redakteur ohne globale Rechte ein Paket anlegt
- **THEN** trägt das Paket als Ersteller seine Studio-User-ID und seinen Benutzernamen

#### Scenario: Redakteur liest seine Benachrichtigungen
- **WHEN** ein Redakteur ohne globale Rechte seine Benachrichtigungen abruft
- **THEN** erhält er genau die Benachrichtigungen, die an seine Studio-User-ID gerichtet sind

#### Scenario: Benutzer nicht bekannt
- **WHEN** ein Endpunkt, der im Namen des Benutzers handelt, ohne bekannten angemeldeten Benutzer aufgerufen wird
- **THEN** lehnt er den Aufruf ab und ändert keine Daten

### Requirement: Benutzer bei Content-Events
Legt ein Content-Listener beim Speichern eines Inhalts ein Paket an, hängt Inhalte an oder verschiebt ein Paket, SHALL das Plugin User-ID und Benutzernamen des angemeldeten Benutzers eintragen, der gespeichert hat. Liefert Studio keinen angemeldeten Benutzer, MUST das Plugin für dieses Event nichts anlegen und eine Warnung loggen. Das Speichern des Inhalts MUST in jedem Fall gelingen.

#### Scenario: Redakteur speichert Inhalt
- **WHEN** ein Redakteur ohne globale Rechte einen Inhalt speichert und ein Content-Listener daraufhin ein Paket anlegt
- **THEN** tragen Paket, Anhang und Audit-Eintrag seine Studio-User-ID und seinen Benutzernamen

#### Scenario: Event ohne Benutzer
- **WHEN** ein Content-Event eintrifft, für das Studio keinen angemeldeten Benutzer liefert
- **THEN** wird kein Paket angelegt, kein Inhalt angehängt und kein Paket verschoben
- **AND** der Inhalt ist trotzdem gespeichert
