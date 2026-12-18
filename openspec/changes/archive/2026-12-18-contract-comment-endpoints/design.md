## Context

Die vier Scripts unter `comment/` und `workflow-package/packages-by-content.get.groovy` laufen ohne Rahmen. Ändernde
Aufrufe gehen per GET über das deprecated `pluginPost`. `CommentService.resolveTargetParams` liest das Ziel aus
`targetType`/`targetId` oder einem von mehreren Aliasen. `CommentService` wirft `IllegalArgumentException` für
fehlende Eingaben, unbekannte Kommentare und unbekannte Pakete. Den Zieltyp prüft es nicht gegen die beiden bekannten
Werte. `createComment` parst Erwähnte im Script mit `Long.parseLong` aus einer Komma-Liste.

Das Frontend nutzt die Funktionen in `workflowApi.ts` aus `BoardCard`, `ContentCommentsPanel`,
`ContentCommentsToolbarButton` und `ActiveWorkflowsToolbarButton` und liest dort `response.response.result`. Die beiden
Toolbar-Buttons pollen alle 30 Sekunden.

## Goals / Non-Goals

**Goals:**

- Die fünf Endpunkte folgen dem Vertrag mit eindeutigen Codes für jeden erwartbaren Fehler.
- Ändernde Endpunkte per POST mit JSON-Body, ohne Aliase.
- Die Badges verursachen bei veraltetem Schema keine Fehlerflut.

**Non-Goals:**

- Fachliche Änderungen an Kommentaren, Erwähnungen oder Benachrichtigungen.
- Berechtigungen für das Erledigen oder Archivieren fremder Kommentare.

## Decisions

**Eingaben im Script, Fachprüfung im Service.** Die Scripts lesen mit `RequestInput`: `requireString` für
`targetType`, `targetId`, `commentId` und `contentPath`, `requireJsonBody` für POST. Der Text `body` wird mit
`requireString` gelesen, ein Text nur aus Leerzeichen gilt damit als fehlend. Die Wahrheitswerte `resolved` und
`archived` sind Pflicht im Body: fehlt der Schlüssel, `MISSING_PARAMETER`, ist er kein Boolean, `INVALID_PARAMETER`.
Dafür bekommt `RequestInput` eine Methode `requireBoolean(Map, String)`, sofern es keine passende gibt.
`includeResolved` und `includeArchived` bleiben optionale Query-Parameter mit den heutigen Vorgaben über
`RequestInput.parseBoolean`. `mentionedUserIds` ist im Body eine Liste. Jeder Eintrag muss eine positive Ganzzahl sein,
sonst `INVALID_PARAMETER` mit `params.name` `mentionedUserIds`. Fehlt die Liste, gilt sie als leer. Das liest die neue
Methode `RequestInput.optionalPositiveLongList(Map, String)`. Sie nimmt nur JSON-Ganzzahlen an, keine Zahlen als Text
und keine Komma-Liste.

**Zieltyp wird geprüft.** `CommentService` prüft `targetType` gegen `CommentTargetType` und wirft `InvalidInputException`
mit `INVALID_PARAMETER` und `params.name` `targetType`. Die Prüfung steht im Service, weil er die erlaubten Werte kennt.
`resolveTargetParams` entfällt mit den Aliasen. Die erlaubten Werte prüft `CommentTargetType.isKnown`.

**Exceptions des Vertrags im Service.** Unbekannter Kommentar: `NotFoundException(COMMENT_NOT_FOUND, [commentId: …])`.
Unbekanntes Paket als Ziel: `NotFoundException(PACKAGE_NOT_FOUND, [workflowPackageId: …])`, wie in
`WorkflowPackageService`. Fehlende Werte, die das Script schon prüft, prüft der Service nicht noch einmal, außer der
Prüfung auf `currentUser` aus Change `current-user-in-services`. Der Kommentar wird über `siteId` und `commentId`
gesucht, ein Kommentar einer anderen Site ist damit unbekannt.

**Antworten bleiben gleich.** `comment/list` liefert `{ comments }`, `create`, `resolve` und `archive` den Kommentar,
`packages-by-content` `{ contentPath, contentComments, packages }`. Nur der Fehlerfall ändert sich.

**Gelöschte Paket-Kommentare.** Für ein entferntes Paket antwortet `comment/list` mit `PACKAGE_NOT_FOUND` und kann
nicht mehr zeigen, dass seine Kommentare gelöscht sind. Das zeigt `comment/archive` mit der ID des Kommentars, das
dann mit `COMMENT_NOT_FOUND` antwortet. Die Spec `package-removal` wird entsprechend angepasst.

**Frontend.** Die Funktionen in `workflowApi.ts` nutzen `pluginApiGet` bzw. `pluginApiPost` und sind typisiert. Die
Komponenten lesen das Ergebnis direkt und zeigen Fehler über `formatPluginApiError`: Fehler beim Anlegen, Erledigen,
Archivieren und Nachladen als Studio-Snackbar, den Ladefehler im Kommentar-Panel an Stelle der Kommentare. Die bisherige
Meldung „Kommentare konnten nicht geladen werden“ entfällt damit. Die Toolbar-Buttons beenden ihr
Polling, wenn ein Aufruf mit `SCHEMA_NOT_READY` scheitert, und zeigen keinen Zähler. Ein Neuladen von Studio startet es
wieder. Das Kommentar-Panel zeigt den Hinweis aus der Meldung zu `SCHEMA_NOT_READY` wie jeden anderen Ladefehler.

## Risks / Trade-offs

- [Ein Client außerhalb des Plugins nutzt die GET-Variante oder einen Alias] → Vor 1.0.0 gibt es keine Kompatibilität,
  einziger Client ist das eigene Frontend.
