# Proposal

## Why

Jeder Fehler eines Endpunkts endet heute als HTTP 500 mit Studios „Internal system failure“, die eigentliche Ursache erreicht das Frontend nie. Fachliche Ablehnungen kommen dagegen als HTTP 200 mit englischen Freitexten, die das Frontend ungefiltert anzeigt und dafür die Antwort tief durchsuchen muss. Fehler sind so weder für das Frontend unterscheidbar noch für Benutzer verständlich oder im Log einem Aufruf zuzuordnen. Ein einheitlicher Vertrag für alle Endpunkte behebt das. Er wird zuerst eingeführt, damit der folgende Change `replace-package-archive-with-removal` seinen neuen Endpunkt schon danach baut.

## What Changes

- Ein zentraler Rahmen für REST-Scripts: das Script liest die Eingabe und ruft einen Service auf, Fehlerbehandlung, HTTP-Status, Fehler-Body, Request-ID und Logging übernimmt der Rahmen.
- Fehler werden als eigene Exceptions mit festem HTTP-Status und flachem Fehlercode geworfen (400, 403, 404, 409), alles Unerwartete wird zu 500 mit `INTERNAL_ERROR`.
- Ein einheitlicher Fehler-Body unter `result.error` mit `status`, `code`, `params`, `detail` und `requestId`.
- Benutzertexte entstehen nur im Frontend aus Code und Parametern. `detail` ist englisch und nur für Entwickler.
- Logging je Fehler mit Request-ID, Endpunkt, Site, Code und Status, ohne Benutzername, User-ID oder Inhalte der Anfrage.
- Ein Frontend-Client für Plugin-Endpunkte, der bei Fehlern ein typisiertes `PluginApiError` liefert, und eine zentrale Zuordnung von Fehlercode zu übersetzter Meldung.
- `RestParams` und `WorkflowContext.requireSiteId` werfen die neue Eingabe-Exception.
- `workflow-package/get` wird als Referenz auf das Muster umgebaut: 400 bei fehlender ID, 404 bei unbekanntem Paket, der Alias `cardId` entfällt.
- **BREAKING** für `workflow-package/get`: Fehler kommen mit 400 bzw. 404 statt 500.
- `update.sh` entfernt in der Site auch Dateien, die im Plugin gelöscht wurden. Als reines Entwicklungswerkzeug bekommt das keine Spec.
- `CLAUDE.md` bekommt einen Abschnitt „REST-Endpunkte“ mit dem Muster. Neue Endpunkte folgen ihm immer. Für bestehende gilt eine Übergangsregel: berührt ein Change einen noch nicht umgebauten Endpunkt, schlägt Claude vor, ihn mit umzubauen (einfache Anpassung) oder dafür einen eigenen Change anzulegen (umfangreich). Die Regel entfällt, sobald alle Endpunkte umgebaut sind. Darüber hinaus werden bestehende Endpunkte in diesem Change nicht umgebaut.

## Capabilities

### New Capabilities

- `rest-endpoints`: Vertrag der REST-Endpunkte des Plugins: Antwortform bei Erfolg und Fehler, HTTP-Status und Fehlercodes, Request-ID, Logging ohne personenbezogene Daten und Darstellung von Fehlern im Frontend.

### Modified Capabilities

## Impact

- Groovy: neue Klassen für Rahmen und Exceptions unter `authoring/scripts/classes/plugins/org/rd/plugin/crafterwf/rest/`, Änderungen an `RestParams`, `WorkflowContext`, `WorkflowPackageService.requirePackage`.
- REST: `workflow-package/get.get.groovy`.
- Frontend: neuer Client und Fehlermeldungen unter `src/crafterwf-widget-bundle/api/`, `getPackage` in `workflowApi.ts` und seine Aufrufer, `i18n/translations/de.json`.
- Tests: neue Unit-Spec für den Rahmen, angepasste `RestParamsSpec`, Vitest für Client und Fehlermeldungen, `WorkflowPackageApiSpec`, `ApiResponse` der Integrationstests.
- Werkzeug: `update.sh`.
- Doku: `CLAUDE.md`, `docs/API_CONTRACT.md`.
