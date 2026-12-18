## Context

Die Scripts unter `recycle-bin/` laufen ohne Rahmen. `RecycleBinPermissionSupport` wirft bei fehlenden Rechten
`SecurityException`, `RecycleBinService` für unbekannte Einträge, belegte Pfade, fehlende Inhalte und falschen Status
`IllegalArgumentException` oder `IllegalStateException` mit englischem Text. `binPaths` sammelt Teilfehler als
`[path, message]` und wirft, wenn kein Pfad gelang, eine `IllegalStateException` mit dem Text des ersten.
`RecycleBinState.normalize` macht aus einem leeren Status `binned`, `RecycleBinDao.listPaged` ersetzt eine unbekannte
Sortierung still durch `binned_on` und `desc`. Fehler aus Studios Content-Services (Bean fehlt, Verschieben scheitert)
sind ebenfalls `IllegalStateException`.

Der Papierkorb ist nicht im `installation:`-Block des Descriptors eingetragen und damit in Studio nicht sichtbar. Seine
Widgets sind im Bundle registriert. Eine Integrations-Spec gibt es nicht. Die Integrationstests dürfen keine Inhalte der
Site ändern.

## Goals / Non-Goals

**Goals:**

- Die sechs Endpunkte folgen dem Vertrag, jeder erwartbare Fehler hat einen Code.
- Teilfehler beim Verschieben sind für das Frontend übersetzbar.

**Non-Goals:**

- Fachliche offene Punkte des Papierkorbs, etwa die Ermittlung der Gruppen per SQL.
- Den Papierkorb in Studio einblenden.

## Decisions

**Codes.** Kein Zugang zum Papierkorb: `AccessDeniedException(RECYCLE_BIN_ACCESS_DENIED)`. Kein Recht auf einen Inhalt:
`AccessDeniedException(RECYCLE_BIN_CONTENT_DENIED, [path: …])`. Unbekannter Eintrag:
`NotFoundException(RECYCLE_BIN_ITEM_NOT_FOUND, [id: …])`. Inhalt fehlt am Pfad:
`NotFoundException(CONTENT_NOT_FOUND, [path: …])`. Eintrag nicht im Status `binned`:
`ConflictException(RECYCLE_BIN_ITEM_NOT_BINNED, [id: …, state: …])`. Pfad liegt schon im Papierkorb oder hat einen
aktiven Eintrag: `ConflictException(RECYCLE_BIN_ALREADY_BINNED, [path: …])`. Originalpfad belegt ohne Bestätigung:
`ConflictException(RESTORE_PATH_TAKEN, [originalPath: …])`. Inhalt im Papierkorb fehlt:
`ConflictException(BINNED_CONTENT_MISSING, [id: …])`. Fehler aus Studios Content-Services bleiben
`IllegalStateException` und damit 500, sie sind nicht erwartbar.

**Teilfehler.** `binPaths` fängt je Pfad: eine `ApiException` wird zu `[path, code, params]`, jede andere zu
`[path, code: INTERNAL_ERROR, params: [:]]` und wird wie heute als Warnung ohne Pfad geloggt. Gelingt kein Pfad, wirft
`binPaths` die Exception des ersten Fehlers erneut, eine andere als `ApiException` unverändert. Der englische Text
entfällt aus der Antwort. `normalizePaths` filtert Pfade im Papierkorb nicht mehr still heraus, sie scheitern einzeln
mit `RECYCLE_BIN_ALREADY_BINNED`, auch `/recyclebin` selbst. Den Ordner `/recyclebin` legt erst das Verschieben eines
Pfads an, ein Aufruf, dessen Pfade alle vorher scheitern, ändert die Site nicht.

**Eingaben.** `bin` liest `paths` als Liste nicht leerer Texte aus dem Body. `restore` und `purge` lesen `id` mit
`requireString`, `confirmCollision` ist ein optionaler JSON-Wahrheitswert mit Vorgabe `false`, gelesen mit dem neuen
`RequestInput.optionalBoolean`, das einen anderen Wert mit `INVALID_PARAMETER` ablehnt. `check-restore` liest `id`
als Query-Parameter. `list` liest `state` (Vorgabe `binned`), `page` (Vorgabe 1, mindestens 1), `pageSize` (Vorgabe 10,
1 bis 100), `sortBy` (Vorgabe `binnedOn`, erlaubt die Schlüssel von `RecycleBinDao.SORT_COLUMNS`), `sortOrder` (`asc`
oder `desc`, Vorgabe `desc`) und `q`. Der Service prüft die Werte, weil er sie kennt, und wirft
`INVALID_PARAMETER` mit dem Namen. Verglichen wird exakt, `BINNED` ist kein gültiger Status. Die erlaubten Status stehen
in `RecycleBinState.VALUES`, die Obergrenze in `RecycleBinService.MAX_PAGE_SIZE`. `RecycleBinState.normalize` und die
Ersetzung in `listPaged` entfallen, ebenso das ungenutzte `RecycleBinDao.listBySite`.
Die Obergrenze für `pageSize` verhindert Abfragen ohne Grenze. Das Frontend nutzt heute höchstens die Werte seiner
Auswahl.

**`can-access` bleibt ein Ergebnis.** Es antwortet mit `{ allowed }` statt mit 403, weil das Frontend damit entscheidet,
ob es den Papierkorb anbietet.

**Tests ohne Änderung der Site.** Die neue `RecycleBinApiSpec` prüft alle Fälle, die keinen Inhalt bewegen: `can-access`,
`list` samt ungültiger Werte, `check-restore`, `restore` und `purge` mit unbekannter `id`, fehlende Parameter, `bin`
mit nur unbekannten Pfaden. Erfolgreiches Verschieben, Wiederherstellen und Löschen sowie `RESTORE_PATH_TAKEN`,
`RECYCLE_BIN_ITEM_NOT_BINNED`, `BINNED_CONTENT_MISSING` und Teilfehler mit Erfolg prüfen Unit-Specs gegen
`RecycleBinService` mit gemockten Studio-Services, ebenso beide 403-Fälle. Die Integrations-Spec prüft
`RECYCLE_BIN_ACCESS_DENIED` zusätzlich mit dem Redakteurs-Token, wenn er gesetzt ist und keinen Zugang hat, sonst
überspringt sie den Fall.

**Frontend.** `recycleBinApi.ts` über `pluginApiGet`/`pluginApiPost`, typisiert. `RecycleBinDialog` zeigt Fehler und
Teilfehler über `formatPluginApiError` bzw. `formatPluginErrorCode`, das die Meldung eines Codes ohne fehlgeschlagene
Anfrage liefert. Meldet `restore` `RESTORE_PATH_TAKEN`, weil nach der Prüfung Inhalt am Originalpfad entstanden ist,
öffnet der Dialog die Rückfrage zur Kollision statt einer Fehlermeldung. Ein Teilfehler zeigt nur die Meldung seines
Codes, wenn sie den Pfad schon nennt (`params.path`), sonst steht der Pfad davor (`formatRecycleBinFailure`). Die
allgemeinen Fehlermeldungen des Papierkorbs entfallen. `pluginGet` aus `pluginHttp.ts` entfällt, weil es keinen Aufrufer
mehr hat. Jeder neue Code bekommt seine Meldung mit `de.json`.

## Risks / Trade-offs

- [Ohne sichtbaren Papierkorb fällt ein Fehler im Frontend nicht auf] → Typecheck, Unit-Tests und Build prüfen es. Die
  Prüfung im Browser folgt, wenn der Papierkorb eingeblendet wird.
- [Die Erfolgsfälle laufen nicht gegen das echte Studio] → Sie bewegen Inhalte der Site, was die Integrationstests nicht
  dürfen. Die Unit-Specs prüfen die Logik, die Integrationstests den Vertrag.
