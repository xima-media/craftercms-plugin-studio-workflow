## 1. Backend

- [x] 1.1 `ApiErrorCode`: `RECYCLE_BIN_ACCESS_DENIED`, `RECYCLE_BIN_CONTENT_DENIED`, `RECYCLE_BIN_ITEM_NOT_FOUND`,
      `CONTENT_NOT_FOUND`, `RECYCLE_BIN_ITEM_NOT_BINNED`, `RECYCLE_BIN_ALREADY_BINNED`, `RESTORE_PATH_TAKEN`,
      `BINNED_CONTENT_MISSING`, Doc je Konstante
- [x] 1.2 `RecycleBinPermissionSupport`: `requireRecycleBinAccess` und `requireBinContent` werfen `AccessDeniedException` nach
      design.md statt `SecurityException`. Docs
- [x] 1.3 `RecycleBinService`: Exceptions nach design.md in `binSinglePath`, `requireBinnedItem`, `restoreItem`. Teilfehler in
      `binPaths` mit `code` und `params`, erneutes Werfen des ersten Fehlers, `normalizePaths` ohne stilles Herausfiltern von
      Pfaden im Papierkorb, kein Anlegen von `/recyclebin` vor dem ersten Verschieben. Prüfung der Listen-Parameter. Docs mit
      `@throws`
- [x] 1.4 `RecycleBinState.normalize` und `RecycleBinDao.listPaged`: keine stille Umdeutung mehr, ungültige Werte erreichen das
      DAO nicht. `normalize` entfällt, wenn ohne Aufrufer, ebenso das ungenutzte `listBySite`
- [x] 1.5 Restsuche: `RecycleBinService` und `RecycleBinPermissionSupport` werfen für erwartbare Fälle weder
      `IllegalArgumentException` noch `SecurityException`
- [x] 1.6 `RequestInput.optionalBoolean` für `confirmCollision`, mit Fällen in `RequestInputSpec`

## 2. REST-Endpunkte

Alle nach dem Muster der Plugin-`CLAUDE.md` in `RestEndpoint.handle`, `siteId` über `RequestInput.requireSiteId`.

- [x] 2.1 `can-access.get.groovy`, `list.get.groovy`, `check-restore.get.groovy` im Rahmen, Parameter nach design.md, Aliase
      entfallen
- [x] 2.2 `bin.get.groovy`, `restore.get.groovy`, `purge.get.groovy` löschen, neu als `*.post.groovy` mit Body nach design.md

## 3. Frontend

- [x] 3.1 `recycleBinApi.ts`: alle Funktionen über `pluginApiGet`/`pluginApiPost`, typisiert, TSDoc mit Fehlercodes. `bin` sendet
      `paths` als Liste, Teilfehler typisiert mit `code` und `params`
- [x] 3.2 `RecycleBinDialog.tsx` und `RecycleBinToolbarButton.tsx`: Ergebnis direkt lesen, Fehler und Teilfehler über
      `formatPluginApiError` bzw. das neue `formatPluginErrorCode` und `formatRecycleBinFailure` (Pfad nur vorangestellt, wenn die
      Meldung ihn nicht nennt), `RESTORE_PATH_TAKEN` öffnet die Rückfrage zur Kollision, die allgemeinen Fehlermeldungen entfallen
      samt `de.json`
- [x] 3.3 `pluginErrorMessages.ts`: Meldungen für die acht neuen Codes, deutsche Texte in `de.json`
- [x] 3.4 Ungenutzte Imports von `pluginGet`/`pluginPost` entfernen, `pluginGet` selbst entfällt ohne Aufrufer

## 4. Tests

- [x] 4.1 Neue `RecycleBinApiSpec` nach design.md, nur Fälle ohne Änderung der Site, Status, Code und `params` je Fall
- [x] 4.2 Neue `RecycleBinServiceSpec` mit gemockten Studio-Services: erfolgreiches Verschieben, Wiederherstellen und Löschen,
      Teilfehler mit Code, erneutes Werfen bei vollständigem Scheitern, `RESTORE_PATH_TAKEN`, `RECYCLE_BIN_ITEM_NOT_BINNED`,
      `BINNED_CONTENT_MISSING`, `RECYCLE_BIN_ALREADY_BINNED`, ungültige Listen-Parameter
- [x] 4.3 Frontend: Tests zu `recycleBinApi.ts` (Methode, Pfad, Body), `pluginErrorMessages.test.ts` für die neuen Codes und
      `formatPluginErrorCode`, `recycleBinDisplay.test.ts` für `formatRecycleBinFailure`

## 5. Dokumentation

- [x] 5.1 `docs/API_CONTRACT.md`: Abschnitte der sechs Endpunkte mit Methode, Parametern bzw. Body, Antwort und Fehlercodes, alle
      in die Liste der Endpunkte nach dem Vertrag
- [x] 5.2 `docs/RECYCLE_BIN.md`: API-Teil nach dem neuen Stand

## 6. Gesamtprüfung

- [x] 6.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, Frontend nach „Frontend-Build“
- [x] 6.2 Frontend bauen und nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen
- [x] 6.3 `./gradlew integrationTest` vollständig grün, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`
