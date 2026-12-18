## Why

Die sechs Endpunkte unter `recycle-bin/` folgen noch nicht dem Antwort- und Fehlervertrag. Fehlende Rechte,
unbekannte Einträge, belegte Pfade und fehlende Parameter enden als Studios allgemeiner HTTP 500. Teilfehler beim
Verschieben in den Papierkorb liefert der Server als englischen Text, den das Frontend dem Benutzer zeigen müsste.
Verschieben, Wiederherstellen und endgültiges Löschen ändern Inhalte per GET.

Der Papierkorb ist in Version 1.0.0 ausgeblendet, bleibt aber voraussichtlich. Die Endpunkte werden deshalb wie alle
anderen umgebaut. Seine fachlichen offenen Punkte gehören nicht zu diesem Change.

## What Changes

- `recycle-bin/can-access`, `list`, `check-restore`, `bin`, `restore` und `purge` laufen im Rahmen
  `RestEndpoint.handle` nach dem Vertrag.
- **BREAKING** `bin`, `restore` und `purge` werden zu POST mit JSON-Body. Die `*.get.groovy` entfallen.
- **BREAKING** Die Aliase `path` (für `paths`), `itemId` (für `id`) und `keyword` (für `q`) entfallen.
- Neue Fehlercodes: `RECYCLE_BIN_ACCESS_DENIED` und `RECYCLE_BIN_CONTENT_DENIED` (403),
  `RECYCLE_BIN_ITEM_NOT_FOUND` und `CONTENT_NOT_FOUND` (404), `RECYCLE_BIN_ITEM_NOT_BINNED`,
  `RECYCLE_BIN_ALREADY_BINNED`, `RESTORE_PATH_TAKEN` und `BINNED_CONTENT_MISSING` (409).
- **BREAKING** `bin` liefert Teilfehler je Pfad mit `code` und `params` statt mit einem Text. Scheitern alle Pfade,
  antwortet der Endpunkt mit dem Fehler des ersten.
- **BREAKING** `list` prüft `state`, `sortBy`, `sortOrder`, `page` und `pageSize` (1 bis 100) und antwortet bei
  ungültigen Werten mit 400 statt sie still zu ersetzen.
- Das Frontend des Papierkorbs ruft die Endpunkte über `pluginApiGet` und `pluginApiPost` auf.

## Capabilities

### New Capabilities

### Modified Capabilities

- `rest-endpoints`: Die Papierkorb-Endpunkte folgen dem Vertrag, mit acht neuen Fehlercodes.

## Impact

- REST: alle Scripts unter `recycle-bin/`, `bin`, `restore` und `purge` als `*.post.groovy`.
- Groovy: `RecycleBinService`, `RecycleBinPermissionSupport` (Exceptions des Vertrags statt `SecurityException`),
  `RecycleBinDao` bzw. `RecycleBinState` (keine stille Umdeutung von Status und Sortierung), `ApiErrorCode`,
  `RequestInput` (neues `optionalBoolean`).
- Frontend: `recycleBinApi.ts`, `RecycleBinDialog.tsx`, `RecycleBinToolbarButton.tsx`, `pluginErrorMessages.ts`
  (neues `formatPluginErrorCode`), `pluginHttp.ts` (`pluginGet` entfällt), `de.json`.
- Tests: neue `RecycleBinApiSpec`, neue Unit-Spec zu `RecycleBinService`, Frontend-Tests.
- Docs: `docs/API_CONTRACT.md`, `docs/RECYCLE_BIN.md`.
