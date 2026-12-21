# Tasks

## 1. Personen im Backend auflösen

- [x] 1.1 `StudioUserSupport` bekommt `SecurityService` aus `StudioBeans.legacySecurityService` über den Konstruktor und `resolvePersons(Collection<String>)` nach design.md: je verschiedenem, nicht leerem Namen ein Aufruf von `getUserProfile`, Ergebnis `[username, firstName, lastName]`, leere Antwort oder Exception ergibt nur den Benutzernamen, keine E-Mail, kein Cache über den Aufruf hinaus. Verdrahtung in `WorkflowContext`. Unit-Spec in `test/unit/` für bekannte, unbekannte, doppelte und leere Namen und für eine Exception aus Studio
- [x] 1.2 `WorkflowBoardService`: `createdByUsername` wird zu `createdBy` als Personen-Objekt oder `null`, ein Aufruf von `resolvePersons` je Board. Unit-Spec, soweit der Service schon eine hat
- [x] 1.3 `CommentService`: `authorUsername` wird zu `author` in jeder Antwort mit Kommentaren (`comment/list`, `create`, `resolve`, `archive`, Kommentare in `workflow-package/get` und `details`), Namen je Antwort gesammelt aufgelöst, `authorId` bleibt
- [x] 1.4 `AuditLogService.search`: `username` wird zu `user`, `userId` bleibt, Filter `username` und Sortierung `username` unverändert
- [x] 1.5 `RecycleBinService`: `originalCreatedBy` und `originalLastModifier` werden Personen-Objekte, `binnedByUsername`, `restoredByUsername` und `purgedByUsername` werden zu `binnedBy`, `restoredBy` und `purgedBy`, die `*UserId`-Felder und der Sortierwert `binnedByUsername` bleiben
- [x] 1.6 Integrationstests in `WorkflowBoardApiSpec`, `CommentApiSpec`, `AuditApiSpec`, `RecycleBinApiSpec` und `WorkflowPackageApiSpec` auf die neuen Felder umstellen. Je ein Feature prüft, dass der Redakteur aus `CRAFTER_API_TOKEN_AUTHOR` (ohne `read_users`) Vor- und Nachnamen des Admins im Board und in der Kommentarliste bekommt und keine E-Mail in der Antwort steht
- [x] 1.7 Docs: `API_CONTRACT.md` (Beispiele und Feldlisten von Board, Kommentaren, Audit-Log, Papierkorb, Abschnitt zum Personen-Objekt), `AUDIT_LOG.md`, `COMMENTS.md`, `RECYCLE_BIN.md`, und in `FUNCTIONAL_SPEC.md` die Zeile zu den Studio-Diensten um `cstudioSecurityService.getUserProfile` ergänzen

## 2. Personen im Frontend

- [x] 2.1 API-Typen in `api/workflowApi.ts`, `api/auditApi.ts` und `api/recycleBinApi.ts` auf die neuen Felder umstellen, `CardRecord.createdBy` statt `createdByUsername`, `boardFilters.ts` prüft `createdBy?.username`. Bestehende Tests in `test/` angepasst, `vp test` grün
- [x] 2.2 `components/users/studioUserDisplay.tsx` nach design.md: Typ `Person` statt `StudioUserLike`, `getInitials` und `toColor` aus `@craftercms/studio-ui/utils/string`, Schriftfarbe über `theme.palette.getContrastText`, `UserAvatarFromUsername` entfällt. `utils/userAvatarUtils.ts` gelöscht, Restsuche nach `userAvatarUtils` und `UserAvatarFromUsername` in `src/` findet nichts
- [x] 2.3 `CommentsSection.tsx` zeigt den Autor aus `comment.author`, ohne Rückgriff auf die Erwähnungsliste. `PackageAuditTrailSection.tsx`, `AuditLogTab.tsx` und `RecycleBinDialog.tsx` zeigen Avatar und Klarnamen aus den Personen-Objekten, Filterfelder nehmen weiter den Benutzernamen. Nicht mehr genutzte Messages samt `de.json`-Einträgen entfernt, `translations.test.ts` grün

## 3. Paket-Dialog

- [x] 3.1 Vor dem Bauen in `src/node_modules/@craftercms/studio-ui` nach Bausteinen für Inline-Bearbeitung und Chip suchen, die Studio zur Laufzeit bereitstellt, und sie nutzen, wo sie passen
- [x] 3.2 `hooks/usePackageDetails.ts` und `components/PackageDetailsDialog.tsx` nach design.md, Vorlage ist der Klickdummy in `e50ca0c`. `BoardCard.tsx` hält den Hook, rendert nur Karte und Dialog, `dialogOnly` und alle verschobenen States, Handler und Imports entfallen. `SHOW_PACKAGE_ACTIONS` und `SHOW_PACKAGE_DUE_DATE` bleiben `false` und werden mitgeführt
- [x] 3.3 Dialog auf `EnhancedDialog` mit `DialogBody`, `maxWidth="lg"`, Paper-Höhe `min(85vh, 760px)` ab `md`, kein `DialogTitle`, kein `DialogActions`, keine Einfärbung des Kopfs. Kopf mit Schritt-Chip hinter `SHOW_STEP_CHIP`. Der Dialog hat bis auf die Nachfrage aus 5.4 keinen eigenen Text, neue Messages unter `cardDetails.*` und `boardCard.createdBy` mit deutschem Text in `de.json`, alte Dialog-Messages unter `boardCard` entfernt
- [x] 3.4 `components/InlineEditableText.tsx` (oder der Studio-Baustein aus 3.1) nach design.md: Hover grau, Klick und Tastatur öffnen das Feld, Bestätigen und Abbrechen, Escape bricht ab und schließt den Dialog nicht, Titel einzeilig mit Enter und ohne leeren Wert, Beschreibung mehrzeilig mit erlaubtem leeren Wert. Unit-Tests in `test/components/` für Bestätigen, Abbrechen, Escape und leeren Titel
- [x] 3.5 `CardDetails.tsx` auf das Grid `2fr 1fr` nach design.md: Hauptspalte mit Titel, Beschreibung, Inhalten, Dokumenten und den Tabs „Kommentare (n)“ und „Verlauf“, Kommentare versteckt gemountet, Verlauf mountet bei Auswahl. Seitenspalte mit Karte „Details“ und Ersteller, „Unbekannt“ ohne Ersteller. `PackageAuditTrailSection` ohne Accordion, lädt beim Mounten und bei geändertem `refreshKey`
- [x] 3.6 Board-Karte zeigt den Avatar des Erstellers mit Namen als Tooltip, nichts ohne Ersteller
- [x] 3.7 Docs: `FUNCTIONAL_SPEC.md` Abschnitt C1 beschreibt Paketdetails mit Schritt-Chip, Haupt- und Seitenspalte, Tabs, Bearbeiten von Titel und Beschreibung im Inhalt und Ersteller

## 5. Nacharbeiten nach der Sichtprüfung

- [x] 5.1 Sortieren nach Klarnamen nach design.md: `StudioUserSupport.sortByDisplayName`, `AuditLogDao` und
  `RecycleBinDao` lesen bei Sortierung nach einer Benutzerspalte die verschiedenen Werte mit denselben Filtern und
  sortieren die Seite mit `ORDER BY FIELD`, `AuditLogService` und `RecycleBinService` reichen die Reihenfolge durch
  und nutzen die dafür aufgelösten Personen auch für die Seite.
  Unit-Specs für die Reihenfolge, Integrationstest für `audit/list` mit `sortBy=username`
- [x] 5.2 Docs: `API_CONTRACT.md`, `AUDIT_LOG.md` und `RECYCLE_BIN.md` beschreiben die Sortierung nach Benutzer als
  Sortierung nach Klarnamen
- [x] 5.3 Gemeinsame Message `commonMessages.unknownUser` „Unbekannt“ in Kommentaren, Karte „Details“, Verlauf,
  Audit-Log und Papierkorb, die eigenen Messages samt `de.json`-Einträgen und die Striche für Personen entfernt
- [x] 5.4 Nachfrage beim Schließen nach design.md: `InlineEditableText` meldet `onDirtyChange`, `PackageDetailsDialog`
  setzt `hasPendingChanges` und öffnet auf `onWithPendingChangesCloseRequest` Studios `ConfirmDialog` mit der Message
  `packageDetailsDialog.discardChanges` samt deutschem Text in `de.json`. Unit-Tests für `onDirtyChange`

## 6. Gesamtprüfung

- [x] 6.1 Prüfungen ohne Crafter nach CLAUDE.md „Frontend-Build“ und „Änderung prüfen“: `vp check`, `vp test`, Build beider Bundles und `./gradlew compileGroovy test` grün
- [x] 6.2 Änderung nach CLAUDE.md „Änderung ins laufende Crafter bringen“ ausgerollt, `update.sh` erfolgreich
- [x] 6.3 `./gradlew integrationTest` mit Redakteurs-Token grün
- [x] 6.4 Restsuche in `src/`, `authoring/`, `test/` und `docs/` nach `createdByUsername`, `authorUsername`, `binnedByUsername` als Antwortfeld, `useStudioUser` und `dialogOnly` findet nichts mehr
