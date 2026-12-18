## 1. Backend

- [x] 1.1 `ApiErrorCode.COMMENT_NOT_FOUND`, Doc wie bei den bestehenden Konstanten
- [x] 1.2 `RequestInput.requireBoolean(Map params, String name)`, falls keine passende Methode existiert: `MISSING_PARAMETER` ohne Schlüssel, `INVALID_PARAMETER` für einen Wert, der kein Boolean ist. Doc und Features in `RequestInputSpec`
- [x] 1.3 `CommentService`: `targetType` gegen `CommentTargetType` prüfen (`INVALID_PARAMETER`), `COMMENT_NOT_FOUND` und `PACKAGE_NOT_FOUND` als `NotFoundException`, `IllegalArgumentException` für Eingaben, die das Script prüft, entfällt. `resolveTargetParams` entfällt. Docs mit `@throws`
- [x] 1.4 `RequestInput.optionalPositiveLongList(Map params, String name)` für `mentionedUserIds` nach design.md, Doc mit `@throws`
- [x] 1.5 `CommentTargetType.isKnown(String)` für die Prüfung des Zieltyps, Konstanten dokumentiert
- [x] 1.6 Restsuche: `CommentService` wirft keine `IllegalArgumentException` mehr außer für `currentUser == null`

## 2. REST-Endpunkte

Alle nach dem Muster der Plugin-`CLAUDE.md` in `RestEndpoint.handle`, `siteId` über `RequestInput.requireSiteId`.

- [x] 2.1 `comment/list.get.groovy`: `targetType`, `targetId` Pflicht, `includeResolved` (Vorgabe `true`) und `includeArchived` (Vorgabe `false`) optional, Rückgabe `[comments: …]`
- [x] 2.2 `comment/create.get.groovy` löschen, neu `comment/create.post.groovy`: Body mit `targetType`, `targetId`, `body`, optional `mentionedUserIds` nach design.md
- [x] 2.3 `comment/resolve.get.groovy` löschen, neu `comment/resolve.post.groovy`: Body mit `commentId` und `resolved`
- [x] 2.4 `comment/archive.get.groovy` löschen, neu `comment/archive.post.groovy`: Body mit `commentId` und `archived`
- [x] 2.5 `workflow-package/packages-by-content.get.groovy`: `contentPath` Pflicht, `includeResolved` und `includeArchived` optional, Antwort unverändert

## 3. Frontend

- [x] 3.1 `workflowApi.ts`: `listComments`, `listPackageComments`, `createComment`, `createPackageComment`, `resolveComment`, `archiveComment` und `findPackagesByContentPath` über `pluginApiGet`/`pluginApiPost`, typisierte Ergebnisse, TSDoc nennt die Fehlercodes. `mentionedUserIds` als Liste im Body
- [x] 3.2 `BoardCard.tsx` und `ContentCommentsPanel.tsx`: Ergebnis direkt lesen, Fehler über `formatPluginApiError`
- [x] 3.3 `ContentCommentsToolbarButton.tsx` und `ActiveWorkflowsToolbarButton.tsx`: Ergebnis direkt lesen, Polling bei `SCHEMA_NOT_READY` beenden, kein Zähler
- [x] 3.4 `pluginErrorMessages.ts`: Meldung für `COMMENT_NOT_FOUND`, deutscher Text in `de.json`
- [x] 3.5 Ungenutzte Imports von `pluginGet`/`pluginPost` in den geänderten Dateien entfernen

## 4. Tests

- [x] 4.1 `CommentApiSpec`: Erfolg je Endpunkt, dazu jeder Fehlerfall aus der Spec-Delta mit Status, Code und `params`. Bestehende Features auf POST und das Ergebnis nach dem Vertrag umstellen. Benachrichtigungen über Erwähnungen weiter prüfen wie bisher, Fixtures in `TestFixtures` mit POST
- [x] 4.2 `CommentServiceSpec`: unbekannter Zieltyp, unbekannter Kommentar, unbekanntes Paket
- [x] 4.3 Frontend: Test zu den Kommentar-Funktionen in `workflowApi.test.ts` (Methode, Pfad, Body), `pluginErrorMessages.test.ts` für `COMMENT_NOT_FOUND`
- [x] 4.4 `WorkflowPackageApiSpec`: Kommentar am entfernten Paket über `COMMENT_NOT_FOUND` von `comment/archive` prüfen statt über `comment/list`, Anlegen per POST
- [x] 4.5 `RequestInputSpec`: Features zu `optionalPositiveLongList` (leer ohne Feld, Ganzzahlen, `INVALID_PARAMETER` für Text, Nicht-Liste, Null, negative Zahl und Dezimalzahl)

## 5. Dokumentation

- [x] 5.1 `docs/API_CONTRACT.md`: Abschnitte der fünf Endpunkte mit Methode, Parametern bzw. Body, Antwort und Fehlercodes. Alle fünf in die Liste der Endpunkte nach dem Vertrag. Der Satz zu nicht umgebauten Endpunkten bleibt, bis alle umgebaut sind
- [x] 5.2 `docs/COMMENTS.md`: Abschnitt API ohne Aliase, mit POST
- [x] 5.3 Spec-Delta `package-removal`: Szenario zum gelöschten Paket-Kommentar auf `COMMENT_NOT_FOUND` umstellen

## 6. Gesamtprüfung

- [x] 6.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, Frontend nach „Frontend-Build“
- [x] 6.2 Frontend bauen und nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen
- [x] 6.3 `./gradlew integrationTest` vollständig grün, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`
