## Why

Die Endpunkte für Kommentare folgen noch nicht dem Antwort- und Fehlervertrag. Jeder Fehler, ob fehlender Parameter,
unbekannter Kommentar oder unbekanntes Paket, endet als Studios allgemeiner HTTP 500 mit der Ursache nur im Log. Das
Frontend kann dem Benutzer deshalb nicht sagen, was schiefging. Anlegen, Erledigen und Archivieren ändern Daten per GET.
Dazu kommen Parameter-Aliase aus der Zeit vor dem Fork. Nach Change `explicit-schema-migration` antworten diese
Endpunkte bei veraltetem Schema außerdem nicht mit `SCHEMA_NOT_READY`, sodass Kommentar-Badge und Aktive-Workflows-Badge
weiter alle 30 Sekunden einen Fehler erzeugen.

## What Changes

- `comment/list`, `comment/create`, `comment/resolve`, `comment/archive` und `workflow-package/packages-by-content`
  laufen im Rahmen `RestEndpoint.handle` nach dem Vertrag.
- **BREAKING** `comment/create`, `comment/resolve` und `comment/archive` werden zu POST mit JSON-Body. Die
  `*.get.groovy` entfallen.
- **BREAKING** Die Aliase `target_type`, `target_id`, `workflowPackageId`, `cardId`, `contentPath` und `path` für das
  Ziel eines Kommentars entfallen, ebenso `comment` für `body` und `path` für `contentPath`. Es gelten `targetType`,
  `targetId`, `body` und `contentPath`.
- Neuer Fehlercode `COMMENT_NOT_FOUND` (404). Ein unbekanntes Paket als Ziel antwortet mit `PACKAGE_NOT_FOUND`.
  Fehlende oder ungültige Eingaben antworten mit 400.
- Das Frontend ruft die Endpunkte über `pluginApiGet` und `pluginApiPost` auf und zeigt Fehler über
  `formatPluginApiError`.
- Kommentar-Badge und Aktive-Workflows-Badge hören bei `SCHEMA_NOT_READY` auf zu pollen. Das Kommentar-Panel zeigt den
  Hinweis aus der Meldung.

## Capabilities

### New Capabilities

### Modified Capabilities

- `rest-endpoints`: Die fünf Endpunkte folgen dem Vertrag, mit dem neuen Code `COMMENT_NOT_FOUND`.
- `package-removal`: Dass die Kommentare eines entfernten Pakets gelöscht sind, zeigt `COMMENT_NOT_FOUND` für den
  Kommentar, weil `comment/list` für ein entferntes Paket mit `PACKAGE_NOT_FOUND` antwortet.

## Impact

- REST: `comment/list.get.groovy`, `comment/create.get.groovy` → `create.post.groovy`, `comment/resolve.get.groovy` →
  `resolve.post.groovy`, `comment/archive.get.groovy` → `archive.post.groovy`,
  `workflow-package/packages-by-content.get.groovy`.
- Groovy: `CommentService` (`resolveTargetParams` entfällt, Fehler als Exceptions des Vertrags), `ApiErrorCode`,
  `CommentTargetType` (`isKnown`), `RequestInput` (`requireBoolean`, `optionalPositiveLongList`).
- Frontend: `workflowApi.ts` (Kommentar-Funktionen und `findPackagesByContentPath`), `BoardCard.tsx`,
  `ContentCommentsPanel.tsx`, `ContentCommentsToolbarButton.tsx`, `ActiveWorkflowsToolbarButton.tsx`,
  `pluginErrorMessages.ts`, `de.json`.
- Tests: `CommentApiSpec`, `TestFixtures`, `WorkflowPackageApiSpec`, `CommentServiceSpec`, `RequestInputSpec`,
  Frontend-Tests zu `workflowApi.ts` und `pluginErrorMessages.ts`.
- Docs: `docs/API_CONTRACT.md`, `docs/COMMENTS.md`.
