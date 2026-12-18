## Why

Sechs Endpunkte unter `workflow-package/` folgen noch nicht dem Antwort- und Fehlervertrag: Titel, Beschreibung und
Fälligkeit ändern, Anhänge lesen, Inhalt anhängen und Anhang entfernen. Jeder Fehler endet als Studios allgemeiner
HTTP 500, alle ändernden Aufrufe laufen per GET. Dazu kommen zwei Fehler im Verhalten:

- `workflow-package/details` liefert für ein unbekanntes Paket eine leere Liste statt eines Fehlers.
- `workflow-package/remove-attachment` löscht einen Anhang allein über seine ID, ohne zu prüfen, dass er zum genannten
  Paket gehört, und schreibt auch für eine unbekannte ID einen Audit-Eintrag. Ein Aufruf mit falscher Paket-ID entfernt
  so den Anhang eines anderen Pakets und protokolliert ihn am falschen.

## What Changes

- Die sechs Endpunkte laufen im Rahmen `RestEndpoint.handle` nach dem Vertrag.
- **BREAKING** `update-title`, `update-description`, `update-due-on`, `attach-content` und `remove-attachment` werden zu
  POST mit JSON-Body. Die `*.get.groovy` entfallen.
- **BREAKING** Die Aliase `cardId`, `contentId` und `name` entfallen. Es gelten `workflowPackageId`, `contentPath` und
  `displayName`.
- Neuer Fehlercode `ATTACHMENT_NOT_FOUND` (404): Der Anhang existiert nicht oder gehört nicht zum genannten Paket. Dann
  wird nichts gelöscht und nichts protokolliert.
- `workflow-package/details` antwortet für ein unbekanntes Paket mit `PACKAGE_NOT_FOUND`.
- Ein zu langer Titel oder eine zu lange Beschreibung antwortet mit 400 `INVALID_PARAMETER`.
- `update-description` und `update-due-on` verlangen den Schlüssel `description` bzw. `dueOn` im Body. Ein leerer Text
  oder `null` leert das Feld.
- Das Frontend ruft die Endpunkte über `pluginApiGet` und `pluginApiPost` auf.

## Capabilities

### New Capabilities

### Modified Capabilities

- `rest-endpoints`: Die sechs Paket-Endpunkte folgen dem Vertrag, mit dem neuen Code `ATTACHMENT_NOT_FOUND`.

## Impact

- REST: `workflow-package/update-title`, `update-description`, `update-due-on`, `attach-content`,
  `remove-attachment` als `*.post.groovy`, `workflow-package/details.get.groovy` im Rahmen.
- Groovy: `WorkflowPackageService` (`updatePackageTitle`, `updatePackageDescription`, `getAttachmentsForUi`,
  `removeAttachment`), `WorkflowPackageAttachmentDao` (Löschen nur innerhalb des Pakets), `ApiErrorCode`.
- Frontend: `workflowApi.ts` (sechs Funktionen) und ihre Aufrufer, `pluginErrorMessages.ts`, `de.json`.
- Tests: `WorkflowPackageApiSpec`, `WorkflowPackageServiceSpec`, `TestFixtures`, andere Specs mit `attach-content`,
  Frontend-Tests.
- Docs: `docs/API_CONTRACT.md`.
