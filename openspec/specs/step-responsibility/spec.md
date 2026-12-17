# step-responsibility Specification

## Purpose

Legt fest, wie Studio-Rollen einem Workflow-Schritt zugewiesen werden und damit für ihn zuständig sind, wer deshalb Pakete aus dem Schritt über die konfigurierten Übergänge weiterbewegen darf und wie das Board die eigene Zuständigkeit erkennbar macht und filtert.

## Requirements

### Requirement: Zuständige Rollen eines Schritts
Ein Workflow-Schritt SHALL eine Liste `responsibleRoles` mit Namen von Studio-Rollen tragen. Eine Rolle in dieser Liste ist für den Schritt zuständig. Eine leere Liste MUST bedeuten, dass der Schritt keine eigene Zuständigkeit hat. Beim Speichern MUST die Liste von Leerraum um die Namen, leeren Einträgen und Duplikaten bereinigt werden. Neue Workflows starten mit Schritten ohne zuständige Rollen.

#### Scenario: Rollen zuweisen
- **WHEN** ein Workflow mit einem Schritt gespeichert wird, dessen `responsibleRoles` `[" reviewer ", "", "reviewer", "publisher"]` ist
- **THEN** liefert `admin/workflow/get` für diesen Schritt `responsibleRoles` `["reviewer", "publisher"]`

#### Scenario: Neuer Workflow
- **WHEN** ein Workflow mit den Standardschritten angelegt wird
- **THEN** hat jeder seiner Schritte eine leere Liste `responsibleRoles`

### Requirement: Keine Rollenregel mehr
Ein Schritt SHALL keine Regel mehr tragen, die festlegt, wer Pakete in ihn verschieben darf. Ein Feld `roleRule` in einer gespeicherten Definition MUST ohne Wirkung bleiben, wird von keinem Endpunkt ausgeliefert und beim nächsten Speichern entfernt.

#### Scenario: Verschieben in einen Schritt mit zuständigen Rollen
- **WHEN** ein Benutzer ohne die Rolle `publisher` ein Paket aus einem Schritt ohne zuständige Rollen in einen erlaubten Schritt verschiebt, dessen `responsibleRoles` `["publisher"]` ist
- **THEN** steht das Paket im Ziel-Schritt

#### Scenario: Alte Definition
- **WHEN** eine Definition gelesen wird, deren Schritt `roleRule` mit Modus `include` trägt
- **THEN** enthält weder `workflow/board` noch `admin/workflow/get` ein Feld `roleRule`
- **AND** der Schritt hat keine zuständigen Rollen

### Requirement: Rollen eines Benutzers im Projekt
Die Rollen eines Benutzers SHALL so ermittelt werden, wie Studio sie für das Projekt auflöst: aus seinen Gruppen über das Role-Mapping des Projekts. Ein System-Admin MUST alle Rollen haben, die das Role-Mapping des Projekts nennt. Rollennamen MUST ohne Beachtung der Groß- und Kleinschreibung verglichen werden.

#### Scenario: Rolle über Gruppe
- **WHEN** ein Benutzer der Gruppe `site_reviewer` angehört und das Role-Mapping des Projekts `site_reviewer` auf `reviewer` abbildet
- **THEN** hat der Benutzer im Projekt die Rolle `reviewer`

#### Scenario: Gruppe ohne Mapping
- **WHEN** ein Benutzer nur einer Gruppe angehört, die das Role-Mapping des Projekts auf keine Rolle abbildet
- **THEN** hat der Benutzer im Projekt keine Rolle

#### Scenario: System-Admin
- **WHEN** ein Mitglied der Gruppe `system_admin` das Board eines Projekts öffnet
- **THEN** enthält `currentUser.roles` jede Rolle aus dem Role-Mapping des Projekts

### Requirement: Nur Zuständige bewegen Pakete weiter
Hat der Schritt, in dem ein Paket steht, zuständige Rollen, SHALL ein Weiterbewegen des Pakets in einen anderen Schritt nur Benutzern gelingen, die im Projekt mindestens eine dieser Rollen haben. Über die Rollen hinaus MUST keine Ausnahme gelten, auch nicht für die Rolle `admin`. Ohne Zuständigkeit MUST das Paket unverändert in seinem Schritt bleiben.

#### Scenario: Zuständiger bewegt weiter
- **WHEN** ein Benutzer mit der Rolle `reviewer` ein Paket aus einem Schritt mit `responsibleRoles` `["reviewer"]` in einen erlaubten Schritt verschiebt
- **THEN** steht das Paket im Ziel-Schritt

#### Scenario: Nicht Zuständiger bewegt weiter
- **WHEN** ein Benutzer, der nur die Rolle `author` hat, ein Paket aus einem Schritt mit `responsibleRoles` `["reviewer"]` in einen anderen Schritt verschiebt
- **THEN** wird das Verschieben abgelehnt und das Paket bleibt in seinem Schritt an seiner Position

#### Scenario: Site-Admin ohne zuständige Rolle
- **WHEN** ein Benutzer, der im Projekt nur die Rolle `admin` hat, ein Paket aus einem Schritt mit `responsibleRoles` `["reviewer"]` in einen anderen Schritt verschiebt
- **THEN** wird das Verschieben abgelehnt

#### Scenario: Schritt ohne zuständige Rollen
- **WHEN** ein beliebiges Mitglied des Projekts ein Paket aus einem Schritt mit leerer `responsibleRoles` in einen erlaubten Ziel-Schritt verschiebt
- **THEN** steht das Paket im Ziel-Schritt

### Requirement: Weiterbewegen nur über konfigurierte Übergänge
Auch ein zuständiger Benutzer SHALL ein Paket nur in die Schritte weiterbewegen können, die die Übergänge des Quell-Schritts erlauben, und nur, wenn die Inhaltsregel des Ziel-Schritts das Paket annimmt. Die Zuständigkeit MUST vor Übergängen und Inhaltsregel geprüft werden.

#### Scenario: Zuständiger auf nicht erlaubten Schritt
- **WHEN** ein Benutzer mit der Rolle `reviewer` ein Paket aus einem Schritt mit `responsibleRoles` `["reviewer"]` und `transitionStepIds` `["freigabe"]` in den Schritt `entwurf` verschiebt
- **THEN** wird das Verschieben mit `moveBlocked` abgelehnt und das Paket bleibt in seinem Schritt

#### Scenario: Nicht Zuständiger auf nicht erlaubten Schritt
- **WHEN** ein Benutzer ohne zuständige Rolle dasselbe Paket in den Schritt `entwurf` verschiebt
- **THEN** wird das Verschieben wegen fehlender Zuständigkeit abgelehnt

### Requirement: Freie Bewegungen ohne Schrittwechsel
Die Zuständigkeit SHALL nur das Weiterbewegen in einen anderen Schritt durch einen Benutzer betreffen. Das Umsortieren innerhalb eines Schritts, die Folgeverschiebung, die eine Schritt-Aktion selbst auslöst, das Zurücksetzen nach einer gescheiterten Schritt-Aktion und die Verschiebung durch einen Content-Listener MUST unabhängig von der Zuständigkeit gelingen.

#### Scenario: Umsortieren im Schritt
- **WHEN** ein Benutzer ohne zuständige Rolle ein Paket innerhalb seines Schritts an eine andere Position verschiebt
- **THEN** steht das Paket an der neuen Position

#### Scenario: Erfolgsschritt einer Veröffentlichung
- **WHEN** ein Paket einen Schritt mit Veröffentlichungs-Aktion und Erfolgsschritt betritt, für den der auslösende Benutzer keine zuständige Rolle hat, und die Veröffentlichung gelingt
- **THEN** steht das Paket danach im Erfolgsschritt

#### Scenario: Zurücksetzen nach gescheiterter Aktion
- **WHEN** ein Paket einen Schritt mit Veröffentlichungs-Aktion betritt, für den der auslösende Benutzer keine zuständige Rolle hat, und die Veröffentlichung scheitert
- **THEN** steht das Paket danach wieder in seinem vorherigen Schritt

#### Scenario: Content-Listener
- **WHEN** ein Benutzer ohne zuständige Rolle für den Schritt eines Pakets einen Inhalt des Pakets speichert, ein Edit-Listener mit einem anderen Ziel-Schritt darauf passt und die Übergänge des Schritts diesen Ziel-Schritt nicht nennen
- **THEN** steht das Paket danach im Ziel-Schritt des Listeners

### Requirement: Board verhindert Ablegen ohne Zuständigkeit
Das Board SHALL beim Ziehen eines Pakets aus einem Schritt, für den der angemeldete Benutzer nicht zuständig ist, das Ablegen in jedem anderen Schritt verweigern und als Grund die fehlende Zuständigkeit für den Quell-Schritt nennen. Lehnt der Server das Verschieben dennoch ab, MUST das Board das Paket an seinen Ausgangsplatz zurücksetzen und die übersetzte Meldung zum Fehlercode zeigen.

#### Scenario: Ziehen ohne Zuständigkeit
- **WHEN** ein Benutzer ohne zuständige Rolle ein Paket aus dem Schritt über einen anderen Schritt zieht
- **THEN** zeigt das Board diesen Schritt als nicht ablegbar mit dem Grund an
- **AND** nach dem Loslassen steht das Paket wieder im Quell-Schritt

#### Scenario: Server lehnt ab
- **WHEN** das Board ein Verschieben sendet und `workflow-package/move` mit 403 `NOT_RESPONSIBLE_FOR_STEP` antwortet
- **THEN** steht das Paket wieder im Quell-Schritt und das Board zeigt die Meldung zu `NOT_RESPONSIBLE_FOR_STEP`

### Requirement: Eigene Zuständigkeit am Board erkennbar
Das Board SHALL jeden Schritt, dessen `responsibleRoles` eine Rolle des angemeldeten Benutzers enthält, am Spaltenkopf als eigene Zuständigkeit markieren. Ein Schritt ohne zuständige Rollen MUST NOT als eigene Zuständigkeit gelten.

#### Scenario: Zuständiger Schritt
- **WHEN** der angemeldete Benutzer die Rolle `reviewer` hat und ein Schritt `responsibleRoles` `["reviewer"]` trägt
- **THEN** trägt der Kopf dieses Schritts die Markierung „Sie sind zuständig für“ mit dem Schrittnamen

#### Scenario: Schritt ohne zuständige Rollen
- **WHEN** ein Schritt eine leere `responsibleRoles` trägt
- **THEN** trägt sein Kopf keine Zuständigkeitsmarkierung

### Requirement: Filter Meine Zuständigkeit
Der Board-Filter „Meine Zuständigkeit“ SHALL genau die Pakete zeigen, die in einem als eigene Zuständigkeit markierten Schritt stehen. Ob der Benutzer Pakete in einen Schritt verschieben darf, MUST für den Filter ohne Bedeutung sein.

#### Scenario: Filter aktiv
- **WHEN** der Filter „Meine Zuständigkeit“ aktiv ist und der Benutzer nur für den Schritt `Prüfung` zuständig ist
- **THEN** zeigt das Board die Pakete in `Prüfung` und keine Pakete anderer Schritte
- **AND** alle Schritte bleiben als Spalten sichtbar

### Requirement: Zuständige Rollen zuweisen
Der Regeldialog eines Schritts SHALL eine Auswahl „Zuständige Rollen“ anbieten, deren Optionen genau die Rollen aus dem Role-Mapping des Projekts sind, keine Gruppen. Sein Hinweistext MUST sagen, dass nur Benutzer mit einer der gewählten Rollen Pakete aus dem Schritt über die konfigurierten Übergänge weiterbewegen und ohne Auswahl jeder Benutzer weiterbewegt. Gespeicherte Rollen, die das Role-Mapping nicht mehr nennt, MUST sichtbar und entfernbar bleiben.

#### Scenario: Auswahl aus dem Projekt
- **WHEN** ein Administrator den Regeldialog in einem Projekt mit dem Standard-Role-Mapping öffnet
- **THEN** bietet die Auswahl „Zuständige Rollen“ `admin`, `author`, `developer`, `publisher` und `reviewer` an und keine Gruppe

#### Scenario: Rollen zuweisen im Dialog
- **WHEN** ein Administrator `reviewer` und `publisher` auswählt, übernimmt und den Workflow speichert
- **THEN** trägt der Schritt `responsibleRoles` `["reviewer", "publisher"]`

#### Scenario: Auswahl leeren
- **WHEN** ein Administrator alle Rollen aus der Auswahl eines Schritts entfernt und speichert
- **THEN** trägt der Schritt eine leere `responsibleRoles`

#### Scenario: Rolle nicht mehr im Mapping
- **WHEN** ein Schritt die zuständige Rolle `lektorat` trägt, die das Role-Mapping des Projekts nicht mehr nennt, und der Administrator den Regeldialog öffnet
- **THEN** zeigt der Dialog `lektorat` als ausgewählte Rolle, die er entfernen kann

### Requirement: Zuständigkeit im Flow-Editor erkennbar
Der Flow-Editor SHALL einen Schritt mit zuständigen Rollen mit dem Hinweis „Zuständige Rollen“ kennzeichnen. Ein Schritt ohne zuständige Rollen MUST ohne diesen Hinweis bleiben.

#### Scenario: Schritt mit zuständigen Rollen
- **WHEN** ein Schritt `responsibleRoles` `["reviewer"]` trägt
- **THEN** zeigt sein Knoten im Flow-Editor den Hinweis „Zuständige Rollen“

#### Scenario: Schritt ohne zuständige Rollen
- **WHEN** ein Schritt eine leere `responsibleRoles` trägt
- **THEN** zeigt sein Knoten im Flow-Editor keinen Hinweis auf zuständige Rollen
