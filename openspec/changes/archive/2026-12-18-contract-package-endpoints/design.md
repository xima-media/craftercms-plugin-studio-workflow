## Context

Die sechs Scripts laufen ohne Rahmen und lesen das Paket als `workflowPackageId` oder `cardId`. `WorkflowPackageService`
wirft für einen leeren oder zu langen Titel und eine zu lange Beschreibung `IllegalArgumentException`, für ein
unbekanntes Paket schon `NotFoundException(PACKAGE_NOT_FOUND)`. `getAttachmentsForUi` prüft das Paket nicht.
`removeAttachment` prüft nur das Paket, liest die Bezeichnung des Anhangs, löscht ihn über
`WorkflowPackageAttachmentDao.deleteContentRef(siteId, refId)` und protokolliert, auch wenn es ihn nicht gab.
Der Parameter `server` ist die Basis-URL von Studio, die das Frontend für die Vorschau-Links der Anhänge mitschickt.

## Goals / Non-Goals

**Goals:**

- Die sechs Endpunkte folgen dem Vertrag.
- Ein Anhang lässt sich nur über sein Paket entfernen, ohne Audit-Eintrag ins Leere.

**Non-Goals:**

- Wer ein Paket bearbeiten darf. Die zuständigen Rollen regeln nur das Verschieben.
- Wie die Vorschau-URL entsteht. `server` bleibt ein optionaler Parameter.

## Decisions

**Eingaben.** Die Scripts lesen `workflowPackageId`, `contentPath` und `attachmentId` mit `RequestInput.requireString`.
`title` ist Pflicht. Für `description` und `dueOn` muss der Schlüssel im Body stehen, geprüft mit dem neuen
`RequestInput.requireField`, sonst `MISSING_PARAMETER`, damit ein vergessenes Feld nicht still leert. Ein leerer Text
oder `null` leert das jeweilige Feld, so lassen sich Beschreibung und Fälligkeit auch wieder löschen. `dueOn` wird mit
`RequestInput.optionalDateTime` gelesen, ein ungültiger Wert ergibt `INVALID_PARAMETER`. `displayName` und `server`
sind optional.

**Textfelder nur als Text.** `RequestInput.requireString` und `optionalString` lehnen ein JSON-Objekt, eine Liste oder
einen Boolean mit 400 `INVALID_PARAMETER` und `params.name` ab, statt ihn still in Text umzuwandeln. Zahlen werden
weiter als Text gelesen. Das gilt für alle Endpunkte, die diese Helfer nutzen. Das Frontend sendet in Textfeldern nur
Texte oder `null`.

**Längen im Service.** `updatePackageTitle` und `updatePackageDescription` werfen `InvalidInputException` mit
`INVALID_PARAMETER` und `params.name` `title` bzw. `description`, statt `IllegalArgumentException`. Die Grenzen stehen
weiter im Service. Ein leerer Titel nach dem Trimmen ergibt `MISSING_PARAMETER`.

**Anhang nur innerhalb des Pakets.** `removeAttachment` sucht den Anhang über `siteId`, `workflowPackageId` und
`attachmentId`. Findet es ihn nicht, wirft es `NotFoundException(ATTACHMENT_NOT_FOUND, [attachmentId: …])`, bevor es
löscht oder protokolliert. Das DAO löscht mit allen drei Werten in der Bedingung. Die Bezeichnung für das Audit kommt
aus dem gefundenen Anhang, `resolveAttachmentLabel` entfällt, wenn es keinen weiteren Aufrufer hat.

**`details` prüft das Paket.** `getAttachmentsForUi` ruft zuerst `requirePackage` auf.

**Antworten bleiben gleich.** Die drei Änderungen liefern das Paket in der heutigen Form, `details` `{ attachments }`,
`attach-content` den Anhang, `remove-attachment` `{ removed: true, attachmentId }`.

**Frontend.** `updatePackageTitle`, `updatePackageDescription`, `updatePackageDueOn`, `loadPackageDetails`,
`attachContent` und `removeAttachment` in `workflowApi.ts` nutzen `pluginApiGet`/`pluginApiPost` und sind typisiert. Die
Aufrufer lesen das Ergebnis direkt und zeigen Fehler über `formatPluginApiError`.

## Risks / Trade-offs

- [Ein Aufrufer sendet beim Leeren der Fälligkeit heute keinen Parameter] → Das eigene Frontend sendet künftig
  `dueOn: null`, andere Clients gibt es nicht.
