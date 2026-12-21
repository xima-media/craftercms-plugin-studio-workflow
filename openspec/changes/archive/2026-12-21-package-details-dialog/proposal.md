# Proposal

## Why

Der Paket-Dialog des Boards ist ein schmaler, selbstgebauter MUI-Dialog mit einer langen Scroll-Liste. Er zeigt
nicht, wer ein Paket angelegt hat, und beim Umbenennen steht die Schrift im eingefärbten Kopf weiß auf weißem Feld.
Überall, wo das Plugin Benutzer zeigt, steht nur der Benutzername, weil das Frontend Klarnamen nur mit dem globalen
Recht `read_users` laden könnte, das Redakteure nicht haben.

## What Changes

- Der Paket-Dialog wird neu gebaut, angelehnt an den Klickdummy auf dem Branch `CRAFTERCMS-268-Aufgaben-Dashboard-wip`:
  Studios `EnhancedDialog` mit `DialogBody`, breiter Dialog mit fester Höhe. Die Hauptspalte (zwei Drittel) enthält
  Titel, Beschreibung, verknüpfte Inhalte, Dokumente und darunter Kommentare und Verlauf als Tabs. Die Seitenspalte
  (ein Drittel) zeigt eine Karte „Details“ mit dem Ersteller. Auf schmalen Bildschirmen stehen die Spalten
  untereinander.
- Titel und Beschreibung werden in der Hauptspalte bearbeitet wie bei Jira: beim Überfahren leicht grau hinterlegt,
  ein Klick macht daraus ein Eingabefeld mit Bestätigen und Abbrechen. Im Kopf wird nicht mehr umbenannt.
- Der Kopf zeigt den Schritt, in dem das Paket liegt, als Chip in der Farbe des Schritts. Er wird nicht mehr
  eingefärbt. Der Chip ist ein Versuch und kann nach der Sichtprüfung wieder entfallen.
- Die Schaltfläche „Schließen“ im Fuß entfällt, geschlossen wird über das X, Escape oder den Hintergrund.
- Der Dialog wird aus `BoardCard` in eine eigene Komponente mit eigenem Hook gezogen, die ungenutzte Prop
  `dialogOnly` entfällt.
- Die Board-Karte zeigt den Avatar des Erstellers mit dessen Namen als Tooltip.
- Benutzer werden überall mit Vor- und Nachnamen gezeigt: Ersteller in Dialog und Board-Karte, Autor eines Kommentars
  (im Paket wie im Kommentar-Panel eines Inhalts), Benutzer im Verlauf des Pakets und im Audit-Log der Project
  Tools, Ersteller, letzter Bearbeiter und Verschieber im Papierkorb. Das Backend löst die gespeicherten
  Benutzernamen über Studio auf, ohne dass der Aufrufer `read_users` braucht.
- **BREAKING** Die Antworten liefern statt einzelner Benutzernamen ein Personen-Objekt
  `{ username, firstName, lastName }`: `createdByUsername` wird zu `createdBy` (Board), `authorUsername` zu `author`
  (Kommentare), `username` zu `user` (Audit-Log), im Papierkorb `originalCreatedBy`, `originalLastModifier`,
  `binnedByUsername`, `restoredByUsername` und `purgedByUsername` zu `originalCreatedBy`, `originalLastModifier`,
  `binnedBy`, `restoredBy` und `purgedBy` als Objekte. Filter nehmen weiter den Benutzernamen.
- Wo nach einem Benutzer sortiert wird, sortiert das Backend nach „Vorname Nachname“ statt nach dem Benutzernamen,
  über alle Seiten hinweg: Verlauf des Pakets (`audit/list` mit `sortBy=username`) und Papierkorb (`sortBy`
  `originalLastModifier` und `binnedByUsername`). Die Werte von `sortBy` bleiben.
- Ist zu einer Person nichts gespeichert, zeigt jede Stelle denselben Text „Unbekannt“ statt eines Strichs oder
  eigener Texte.
- Wird der Dialog geschlossen, während Titel oder Beschreibung mit geändertem Wert offen sind, fragt Studios
  Bestätigung für ungespeicherte Änderungen nach.
- Avatare nutzen Studios `getInitials` und `toColor`, die Kopie `utils/userAvatarUtils.ts` entfällt.

## Capabilities

### New Capabilities
- `package-details`: Inhalt, Aufbau und Bearbeitung des Paket-Dialogs, den das Board beim Klick auf ein Paket öffnet.
- `user-display`: Wie das Plugin Benutzer in seinen Antworten und seiner Oberfläche darstellt, mit Klarnamen und
  ohne zusätzliche Rechte des Aufrufers.

### Modified Capabilities

Keine. Die Fälligkeit bleibt nach `package-due-date` ausgeblendet, das Paketmenü bleibt hinter
`SHOW_PACKAGE_ACTIONS` verborgen.

## Impact

- Groovy: neuer Dienst zur Auflösung von Benutzernamen über `cstudioSecurityService.getUserProfile`, verdrahtet in
  `WorkflowContext`. Angepasst werden `WorkflowBoardService`, `CommentService`, `AuditLogService` und
  `RecycleBinService`.
- REST: Sortierung nach Benutzer in `audit/list` und `recycle-bin/list` folgt dem Klarnamen. Antworten von
  `workflow/board`, `workflow-package/get` und `details`, `comment/list`, `audit/list` und `recycle-bin/list` ändern
  ihre Benutzerfelder, kein Endpunkt kommt hinzu oder entfällt.
- Frontend `crafterwf-widget-bundle`: `BoardCard.tsx`, `CardDetails.tsx`, neue `PackageDetailsDialog.tsx` und
  `hooks/usePackageDetails.ts`, `PackageAuditTrailSection.tsx`, `CommentsSection.tsx`, `AuditLogTab.tsx`,
  `RecycleBinDialog.tsx`, `components/users/studioUserDisplay.tsx`, API-Typen, `boardFilters.ts`, `de.json`.
- Die Vorschlagsliste für Erwähnungen in Kommentaren bleibt unverändert und braucht weiter `read_users`.
- Docs: `API_CONTRACT.md`, `AUDIT_LOG.md`, `COMMENTS.md`, `RECYCLE_BIN.md`, `FUNCTIONAL_SPEC.md`.
