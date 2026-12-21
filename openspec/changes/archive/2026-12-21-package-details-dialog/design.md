# Design

## Context

Der Paket-Dialog sitzt in `BoardCard.tsx` als MUI-`Dialog` mit `maxWidth="sm"`, eigenem `DialogTitle` in der Farbe
des Schritts, Umbenennen im Kopf und einem Fuß mit „Schließen“. Den Inhalt rendert `CardDetails.tsx` als eine Spalte.
`BoardCard` hält dafür Laden, Speichern und Kommentar-Aktionen selbst, dazu die nie gesetzte Prop `dialogOnly`.

Der Klickdummy auf `CRAFTERCMS-268-Aufgaben-Dashboard-wip` (Commit `e50ca0c`, lesbar per `git show`) hat Aufbau und
Bedienung im Studio bewährt: `PackageDetailsDialog.tsx` auf `EnhancedDialog`, `hooks/usePackageDetails.ts`, Grid mit
`2fr 1fr`, Tabs für Kommentare und Verlauf, Karte „Details“ mit dem Ersteller, Avatar auf der Board-Karte. Er löst
Namen über `hooks/useStudioUser.ts` im Browser auf, das Studios Benutzerliste lädt und `read_users` braucht. Der Code
dient als Vorlage für Aufbau und Gestaltung, nicht als Grundlage für einen Merge.

Gespeichert sind nur Benutzernamen: `created_by_username` am Paket, `author_username` am Kommentar, `username` im
Audit-Log, im Papierkorb `original_created_by`, `original_last_modifier` und die `*_by_username`-Spalten. Studios v1
`SecurityService.getUserProfile(username)` liefert Vor- und Nachname ohne Rechteprüfung. Für einen unbekannten Namen
liefert es eine leere Map oder wirft `UserNotFoundException`, je nach Pfad in Studio.

Studio stellt `PersonAvatar` und `PersonFullName` aus dem Dashboard zur Laufzeit nicht bereit, wohl aber `getInitials`
und `toColor` unter `craftercms.utils.string`. `utils/userAvatarUtils.ts` ist eine Kopie davon.

## Goals / Non-Goals

**Goals:**
- Dialog auf Studio-Bausteine, mit dem Aufbau des Klickdummys und Bearbeiten von Titel und Beschreibung im Inhalt.
- Klarnamen an jeder Stelle, die einen Benutzer zeigt, aufgelöst im Backend ohne `read_users`.
- Avatare mit Studios Hilfsfunktionen, keine Kopie im Plugin.

**Non-Goals:**
- Die Vorschlagsliste für Erwähnungen und die Hervorhebung von `@username` in Kommentaren bleiben, wie sie sind.
- Kein Erstellzeitpunkt im Dialog, der steht im Verlauf.
- Paketmenü (`SHOW_PACKAGE_ACTIONS`) und Fälligkeit (`SHOW_PACKAGE_DUE_DATE`) bleiben ausgeblendet und werden nur
  mitgeführt.
- Keine Spalte und keine Migration für Namen, der Name kommt bei jeder Anfrage frisch aus Studio.

## Decisions

### Auflösung in `StudioUserSupport`

`StudioUserSupport` liest schon alles, was das Plugin über Studio-Benutzer wissen muss. Es bekommt zusätzlich
`SecurityService` aus `StudioBeans.legacySecurityService` über den Konstruktor und die Methode
`Map<String, Map> resolvePersons(Collection<String> usernames)`. Sie ruft `getUserProfile` für jeden verschiedenen,
nicht leeren Namen genau einmal und liefert je Name `[username, firstName, lastName]`. Eine leere Antwort oder eine
Exception ergibt `[username, firstName: null, lastName: null]`, damit ein gelöschter Benutzer die Antwort nicht
scheitern lässt. Die Methode hält keinen Cache über den Aufruf hinaus, weil `WorkflowContext` geteilt ist und Namen
sich ändern können.

Die Services sammeln zuerst alle Namen einer Antwort, rufen `resolvePersons` einmal und setzen die Objekte beim Bauen
der DTOs ein. So fragt ein Board mit fünfzig Paketen von drei Erstellern Studio dreimal. Nur
`workflow-package/packages-by-content` löst je Kommentarliste auf, weil das Script seine Antwort aus mehreren
Kommentarlisten zusammensetzt.

### Felder der Antworten

| Antwort                                      | bisher                                      | neu                                      |
|----------------------------------------------|---------------------------------------------|------------------------------------------|
| `workflow/board`, Paket                      | `createdByUsername`                         | `createdBy`                              |
| Kommentar in `comment/*` und Paket-Details   | `authorUsername`                            | `author`, `authorId` bleibt              |
| `audit/list`                                 | `username`                                  | `user`, `userId` bleibt                  |
| `recycle-bin/list`                           | `originalCreatedBy`, `originalLastModifier` | dieselben Namen als Personen-Objekt      |
| `recycle-bin/list`                           | `binnedByUsername` und Geschwister          | `binnedBy`, `restoredBy`, `purgedBy`     |

Die `*UserId`-Felder bleiben, sie sind keine Anzeige. Filter `username` im Audit-Log und Sortierwert
`binnedByUsername` im Papierkorb bleiben, sie benennen Spalten, nicht Antwortfelder. Ohne Altlasten vor 1.0.0 gibt es
keine alten Felder daneben.

`CommentService` braucht `StudioUserSupport` bereits. `WorkflowBoardService`, `AuditLogService` und
`RecycleBinService` bekommen es in `WorkflowContext` zusätzlich über den Konstruktor.

### Frontend: Person-Typ und Anzeige

Ein Typ `Person` mit `username`, `firstName`, `lastName` (die beiden letzten optional, `null` erlaubt) ersetzt
`StudioUserLike` in `components/users/studioUserDisplay.tsx`. Die Datei behält `UserInitialsAvatar`,
`UserAvatarLabel`, `userLabel` und `userDisplayName`, nutzt aber `getInitials` und `toColor` aus
`@craftercms/studio-ui/utils/string` und für die Schriftfarbe `theme.palette.getContrastText` wie Studios
`PersonAvatar`. `utils/userAvatarUtils.ts` entfällt. `UserAvatarFromUsername` entfällt, alle Stellen bekommen eine
`Person` aus der Antwort. Die Erwähnungs-Komponenten bauen ihre `Person` weiter aus Studios Benutzerliste.

`boardFilters.ts` prüft „Meine Pakete“ über `createdBy?.username`.

### Dialog

`hooks/usePackageDetails.ts` übernimmt Laden und Speichern aus `BoardCard`: Details und Kommentare, Titel,
Beschreibung und Fälligkeit, Anhänge, Kommentar-Aktionen, Board-Refresh, `auditRefreshKey` und den Schutz vor
Schließen bei offenem Unterdialog. `BoardCard` hält den Hook, weil das ausgeblendete Paketmenü auf Karte und Dialog
denselben Stand braucht, und rendert Karte und `components/PackageDetailsDialog.tsx`.

`PackageDetailsDialog` nutzt `EnhancedDialog` mit `maxWidth="lg"`, Paper-Höhe `min(85vh, 760px)` ab `md`. Der Titel
des Kopfs ist der Schritt-Chip, gebaut mit MUI `Chip` in der Farbe `color` des Schritts aus dem Board, aufgelöst wie
die Spaltenfarbe, und `getContrastText`. Name und Farbe kommen aus der Spalte, in der die Karte liegt. Der Chip steht
hinter der Konstanten `SHOW_STEP_CHIP`, damit er sich nach der Sichtprüfung mit einer Zeile entfernen lässt.

`CardDetails` rendert das Grid `minmax(0, 2fr) minmax(0, 1fr)` ab `md`, darunter eine Spalte. Die Hauptspalte scrollt
mit `overflowY: auto` und `minHeight: 0`. Reihenfolge: Titel, Beschreibung, verknüpfte Inhalte, Dokumente, Tabs
„Kommentare (n)“ und „Verlauf“. Die Kommentare bleiben beim Wechsel versteckt gemountet, damit ein Entwurf erhalten
bleibt. Der Verlauf mountet erst bei Auswahl und lädt dann. `PackageAuditTrailSection` verliert dafür sein Accordion.

### Bearbeiten wie bei Jira

Eine kleine Komponente `components/InlineEditableText.tsx` trägt Titel und Beschreibung: im Lesemodus ein Text mit
`borderRadius` und `action.hover` als Hintergrund beim Überfahren, Cursor als Text, per Klick und per Tastatur
(Enter, Leertaste) aktivierbar. Im Bearbeitungsmodus ein `TextField` mit Fokus, darunter Bestätigen und Abbrechen.
Escape bricht ab und stoppt die Weitergabe, damit der Dialog offen bleibt. Für den Titel einzeilig, Enter bestätigt,
leerer Wert wird verworfen. Für die Beschreibung mehrzeilig mit `PACKAGE_DESCRIPTION_MAX_LENGTH`, leerer Wert wird
gespeichert. Vorher wird in `@craftercms/studio-ui` nach einem passenden Baustein gesucht. Gibt es einen, der zur
Laufzeit bereitsteht, wird er statt der eigenen Komponente genutzt.

### Sortieren nach Klarnamen

Der Name liegt nicht in der Datenbank, MariaDB kann also nicht selbst danach sortieren. Ist `sortBy` eine
Benutzerspalte (`username` im Audit-Log, `originalLastModifier` und `binnedByUsername` im Papierkorb), liest der DAO
mit denselben Filtern zuerst `SELECT DISTINCT` dieser Spalte. Der Service löst die Werte einmal über
`resolvePersons` auf und ordnet sie über `StudioUserSupport.sortByDisplayName` nach „Vorname Nachname“, ohne Namen
nach dem Benutzernamen, ohne Beachtung der Groß- und Kleinschreibung und bei gleichem Namen nach dem Benutzernamen.
Dieselben Personen dienen danach den Einträgen der Seite, aufgelöst wird nur, was noch fehlt, im Papierkorb etwa der
Ersteller. So fragt eine Antwort Studio auch beim Sortieren je Benutzer nur einmal.

Die Seitenabfrage sortiert dann mit `ORDER BY FIELD(<spalte>, ?, ?, …)` in dieser Reihenfolge, die Werte als
gebundene Parameter. Den Ausdruck baut `SqlOrder.byValueOrder` im Paket `dao`. Die Einträge eines Benutzers folgen
nach Zeitpunkt, neueste zuerst, und nach `id`, damit die Seiten stabil bleiben. Einträge ohne Benutzer ergeben in
`FIELD` 0 und stehen wie bei den anderen Spalten aufsteigend vorn und absteigend hinten. So stimmt die Reihenfolge
über alle Seiten, nicht nur innerhalb einer Seite. Das Audit-Log der Project Tools bietet die Spalte Benutzer weiter
nicht zum Sortieren an.

### Einheitlich „Unbekannt“

Ist zu einer Person nichts gespeichert, zeigen Kommentare, Karte „Details“, Verlauf, Audit-Log und Papierkorb die
gemeinsame Message `commonMessages.unknownUser` („Unbekannt“). Die eigenen Messages der Komponenten und die Striche an
diesen Stellen entfallen. Die Board-Karte zeigt ohne Ersteller weiter keinen Avatar.

### Schließen bei offener Bearbeitung

`InlineEditableText` meldet über `onDirtyChange`, ob das Feld offen ist und vom gespeicherten Wert abweicht.
`CardDetails` reicht den Stand von Titel und Beschreibung nach oben, `PackageDetailsDialog` setzt daraus
`hasPendingChanges` von `EnhancedDialog`. Der fragt nicht selbst nach, sondern ruft beim Schließen über X, Escape
oder Hintergrund `onWithPendingChangesCloseRequest`. Darauf öffnet `PackageDetailsDialog` Studios `ConfirmDialog` mit
der Message `packageDetailsDialog.discardChanges` und schließt erst nach Bestätigung. Escape im Feld bricht weiter nur die
Bearbeitung ab. Einen Zeichenzähler für die Beschreibung gibt es nicht.

## Risks / Trade-offs

- [Eine Studio-Abfrage je Benutzer und Antwort] → je Name nur einmal pro Antwort. Für große Audit-Seiten bleibt die
  Anzahl durch die Seitengröße begrenzt.
- [Studio liefert bei unbekanntem Namen je nach Pfad leere Map oder Exception] → beides ergibt nur den Benutzernamen.
- [Antwortfelder ändern sich] → Frontend und Integrationstests ziehen im selben Change mit, externe Aufrufer gibt es
  vor 1.0.0 nicht.
- [Sortieren nach Klarnamen fragt Studio je verschiedenem Benutzer der gefilterten Einträge] → nur bei Sortierung nach
  einer Benutzerspalte, die Anzahl ist durch die Zahl der Benutzer begrenzt, nicht durch die der Einträge.
- [Schritt-Chip ist ein Versuch] → hinter einer Konstanten, Entfernen ist eine Zeile und ein Spec-Satz.
- [Layout nur im Browser prüfbar] → Prüfung bis Typecheck, Tests, Build und Update. Die Sichtprüfung macht der
  Entwickler.
