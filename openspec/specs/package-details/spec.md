# package-details Specification

## Purpose

Legt fest, was der Paket-Dialog zeigt, den das Board beim Klick auf ein Paket öffnet, wie er aufgebaut ist und wie
Titel und Beschreibung eines Pakets darin bearbeitet werden.

## Requirements

### Requirement: Dialog folgt dem Studio-Dialog
Der Paket-Dialog SHALL Kopf, Schließen-Button und Farben von Studios Standard-Dialog übernehmen. Der Kopf MUST in den
Farben des Studio-Themes stehen und den Schritt, in dem das Paket liegt, als Chip in der Farbe dieses Schritts zeigen.
Der Dialog MUST über das X im Kopf, Escape und einen Klick auf den Hintergrund schließen und hat keine Schaltfläche
„Schließen“ im Fuß.

#### Scenario: Paket in einem farbigen Schritt
- **WHEN** ein Benutzer ein Paket aus dem roten Schritt „Review“ öffnet
- **THEN** zeigt der Kopf einen roten Chip „Review“ und ist selbst nicht eingefärbt

#### Scenario: Schließen über das X
- **WHEN** ein Benutzer im Kopf auf das X klickt
- **THEN** schließt der Dialog und das Board bleibt offen

### Requirement: Aufbau in Haupt- und Seitenspalte
Der Paket-Dialog SHALL ab der Breite eines Laptops zwei Spalten zeigen, ohne dass der Dialog als Ganzes scrollt. Die
Hauptspalte MUST Titel, Beschreibung, verknüpfte Inhalte, Dokumente und darunter Kommentare und Verlauf als
umschaltbare Tabs enthalten. Die Seitenspalte MUST eine Karte „Details“ mit dem Ersteller des Pakets zeigen. Reicht
der Platz der Hauptspalte nicht, MUST nur sie scrollen. Auf schmalen Bildschirmen MUST die Seitenspalte unter der
Hauptspalte stehen.

#### Scenario: Wechsel zum Verlauf
- **WHEN** ein Benutzer den Tab „Verlauf“ wählt
- **THEN** zeigt die Hauptspalte den Verlauf des Pakets statt der Kommentare

#### Scenario: Angefangener Kommentar bleibt erhalten
- **WHEN** ein Benutzer einen Kommentar beginnt, zum Verlauf wechselt und zurück zu den Kommentaren
- **THEN** steht der angefangene Kommentar noch im Eingabefeld

#### Scenario: Viele Kommentare
- **WHEN** die Kommentare eines Pakets nicht in die Hauptspalte passen
- **THEN** scrollt nur die Hauptspalte, Kopf und Seitenspalte bleiben stehen

#### Scenario: Schmaler Bildschirm
- **WHEN** der Dialog schmaler ist, als zwei Spalten Platz brauchen
- **THEN** steht die Karte „Details“ unter der Hauptspalte und der Dialog darf als Ganzes scrollen

### Requirement: Ersteller im Dialog und auf der Karte
Der Paket-Dialog SHALL in der Karte „Details“ den Ersteller des Pakets mit Avatar und Namen zeigen. Die Board-Karte
SHALL den Avatar des Erstellers zeigen, mit dem Namen als Tooltip. Ist kein Ersteller gespeichert, MUST die Karte
„Details“ „Unbekannt“ zeigen und die Board-Karte keinen Avatar.

#### Scenario: Paket mit Ersteller
- **WHEN** ein Benutzer ein Paket öffnet, das Jane Doe angelegt hat
- **THEN** zeigt die Karte „Details“ ihren Avatar mit „Jane Doe“

#### Scenario: Paket ohne Ersteller
- **WHEN** ein Paket keinen gespeicherten Ersteller hat
- **THEN** zeigt die Board-Karte keinen Avatar und die Karte „Details“ „Unbekannt“

### Requirement: Titel und Beschreibung direkt bearbeiten
Titel und Beschreibung SHALL in der Hauptspalte als Text stehen, der beim Überfahren mit der Maus leicht grau
hinterlegt wird und sich per Klick in ein Eingabefeld mit Bestätigen und Abbrechen verwandelt. Bestätigen MUST den
neuen Wert speichern, Abbrechen und Escape MUST den bisherigen Wert wiederherstellen, ohne den Dialog zu schließen.

#### Scenario: Titel speichern mit Enter
- **WHEN** ein Benutzer auf den Titel klickt, ihn ändert und Enter drückt
- **THEN** zeigt der Dialog den neuen Titel und das Board zeigt ihn auf der Karte

#### Scenario: Abbrechen mit Escape
- **WHEN** ein Benutzer beim Bearbeiten der Beschreibung Escape drückt
- **THEN** zeigt der Dialog wieder die bisherige Beschreibung und bleibt offen

### Requirement: Leere Werte beim Bearbeiten
Im Titel SHALL Enter bestätigen, und ein leerer Titel MUST den bisherigen behalten. Eine leere Beschreibung MUST
gespeichert werden können und entfernt die Beschreibung.

#### Scenario: Leerer Titel
- **WHEN** ein Benutzer den Titel leert und bestätigt
- **THEN** behält das Paket seinen bisherigen Titel

#### Scenario: Beschreibung entfernen
- **WHEN** ein Benutzer die Beschreibung leert und bestätigt
- **THEN** hat das Paket keine Beschreibung mehr

### Requirement: Nachfrage beim Schließen mit offener Bearbeitung
Ist Titel oder Beschreibung im Bearbeitungsmodus und weicht vom gespeicherten Wert ab, SHALL Schließen über das X,
Escape außerhalb des Felds oder den Hintergrund erst nachfragen, ob die Änderung verworfen werden soll. Ohne
geänderten Wert MUST der Dialog ohne Nachfrage schließen.

#### Scenario: Geänderter Titel beim Schließen
- **WHEN** ein Benutzer den Titel ändert, ohne zu bestätigen, und auf das X klickt
- **THEN** fragt Studio, ob die Änderung verworfen werden soll, und der Dialog bleibt bis zur Antwort offen

#### Scenario: Offenes Feld ohne Änderung
- **WHEN** ein Benutzer die Beschreibung öffnet, nichts ändert und auf das X klickt
- **THEN** schließt der Dialog ohne Nachfrage
