# user-display Specification

## Purpose

Legt fest, wie das Plugin Benutzer in seinen Antworten und seiner Oberfläche darstellt: mit Vor- und Nachnamen aus
Studio, ohne dass der Aufrufer dafür Rechte auf Benutzerdaten braucht.

## Requirements

### Requirement: Antworten liefern Personen statt Benutzernamen
Wo eine Antwort des Plugins einen Benutzer nennt, SHALL sie ein Personen-Objekt mit `username`, `firstName` und
`lastName` liefern: Ersteller eines Pakets im Board, Autor eines Kommentars, Benutzer eines Audit-Eintrags und im
Papierkorb ursprünglicher Ersteller, letzter Bearbeiter und wer einen Eintrag verschoben, wiederhergestellt oder
endgültig gelöscht hat. Ist kein Benutzer gespeichert, MUST das Feld `null` sein.

#### Scenario: Kommentar im Paket
- **WHEN** ein Benutzer die Kommentare eines Pakets lädt
- **THEN** trägt jeder Kommentar seinen Autor als Personen-Objekt unter `author`

#### Scenario: Paket ohne Ersteller
- **WHEN** für ein Paket kein Ersteller gespeichert ist
- **THEN** ist `createdBy` im Board `null`

### Requirement: Namen ohne Rechte auf Benutzerdaten
Vor- und Nachname SHALL zum Zeitpunkt der Anfrage aus Studio kommen, für jeden Benutzer mit Zugang zum Projekt und
ohne das globale Recht `read_users`. Eine E-Mail-Adresse MUST NOT in der Antwort stehen.

#### Scenario: Redakteur liest das Board
- **WHEN** ein Redakteur ohne `read_users` das Board lädt und ein Paket von `jdoe` (Jane Doe) dort liegt
- **THEN** trägt das Paket `createdBy` mit `username` `jdoe`, `firstName` `Jane` und `lastName` `Doe`

### Requirement: Unbekannte Benutzer bleiben beim Benutzernamen
Kennt Studio einen gespeicherten Benutzernamen nicht mehr, etwa weil der Benutzer gelöscht wurde, SHALL das
Personen-Objekt nur den `username` tragen, mit leerem Vor- und Nachnamen. Die Antwort MUST trotzdem gelingen.

#### Scenario: Gelöschter Autor
- **WHEN** ein Kommentar von einem inzwischen gelöschten Benutzer `olduser` stammt
- **THEN** liefert die Kommentarliste den Kommentar mit `author.username` `olduser` und ohne Vor- und Nachnamen

### Requirement: Oberfläche zeigt Klarnamen
Die Oberfläche SHALL einen Benutzer überall mit Avatar und „Vorname Nachname“ zeigen, und nur den Benutzernamen,
wenn kein Vor- und Nachname bekannt ist. Der Avatar MUST die Initialen und die Farbe zeigen, die Studio für denselben
Benutzer im Dashboard verwendet. Filter- und Suchfelder für Benutzer MUST weiter den Benutzernamen erwarten.

#### Scenario: Autor im Kommentar-Panel eines Inhalts
- **WHEN** ein Redakteur die Kommentare zu einem Inhalt öffnet, die Jane Doe geschrieben hat
- **THEN** steht über dem Kommentar ihr Avatar mit „Jane Doe“

#### Scenario: Audit-Log in den Project Tools
- **WHEN** ein Admin das Audit-Log öffnet
- **THEN** zeigt die Spalte Benutzer Avatar und Klarnamen, und der Filter nach Benutzer nimmt weiter den Benutzernamen

#### Scenario: Benutzer ohne Namen in Studio
- **WHEN** ein Benutzer in Studio keinen Vor- und Nachnamen hat
- **THEN** zeigt die Oberfläche seinen Benutzernamen

### Requirement: Kein gespeicherter Benutzer heißt überall „Unbekannt“
Ist zu einer Person nichts gespeichert, SHALL die Oberfläche an jeder Stelle, die einen Benutzer zeigt, denselben
Text „Unbekannt“ zeigen: Kommentare, Karte „Details“ des Paket-Dialogs, Verlauf des Pakets, Audit-Log der Project
Tools und Papierkorb.

#### Scenario: Audit-Eintrag ohne Benutzer
- **WHEN** ein Admin im Audit-Log einen Eintrag ohne gespeicherten Benutzer sieht
- **THEN** steht in der Spalte Benutzer „Unbekannt“

### Requirement: Sortieren nach Benutzer folgt dem Klarnamen
Wird eine Liste nach einer Benutzerspalte sortiert, SHALL das Backend nach „Vorname Nachname“ sortieren, ohne Namen
nach dem Benutzernamen, ohne Beachtung der Groß- und Kleinschreibung und bei gleichem Namen nach dem Benutzernamen.
Die Reihenfolge MUST über alle Seiten gelten, nicht nur innerhalb einer Seite. Das gilt für `audit/list` mit
`sortBy=username` und `recycle-bin/list` mit `sortBy` `originalLastModifier` und `binnedByUsername`. Die Werte von
`sortBy` MUST bleiben, wie sie sind.

#### Scenario: Verlauf nach Benutzer sortiert
- **WHEN** ein Benutzer den Verlauf eines Pakets aufsteigend nach Benutzer sortiert und `zz-admin` „Anna Berg“ heißt
  und `aa-editor` „Zoe Winter“
- **THEN** stehen die Einträge von „Anna Berg“ vor denen von „Zoe Winter“, auch wenn sie auf verschiedene Seiten fallen
