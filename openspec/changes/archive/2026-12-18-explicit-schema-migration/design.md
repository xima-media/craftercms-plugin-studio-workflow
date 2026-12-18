## Context

`WorkflowContext.create` baut `WorkflowDb` und ruft `db.migrate()` auf, das `SchemaMigrator.migrateIfNeeded` startet.
`migrateIfNeeded` prüft mit `isSchemaReady` über `information_schema`, ob Schema, Tabellen und Spalten aller
Migrationen vorhanden sind und die Version `LATEST_SCHEMA_VERSION` (21) erreicht ist. Wenn nicht, holt es den Lock
`crafter_workflow_schema_migrate` mit bis zu fünf Versuchen à 10 Sekunden und migriert. Bekommt es den Lock nicht,
loggt es eine Warnung und kehrt ohne Fehler zurück.

`SchemaMigrator.getStatus` wiederholt dieselben Prüfungen einzeln, jede in eigenem `try`, und liefert
`[installed, schemaName, version]`, wobei `installed` „aktuell“ bedeutet. `WorkflowAdminService.installSchema` ruft
`db.installSchema()` auf (identisch mit `migrate()`) und macht aus einer Exception eine Ergebnis-Map mit `error`,
`remedialAction` und `detail`. Beide Schema-Endpunkte und `workflow-bypass/check` laufen nicht im `RestEndpoint`-Rahmen.

`RestEndpoint.handle` beantwortet jede `ApiException` mit deren Status und loggt sie als Warnung ohne Stacktrace.
Die Unterklassen setzen 400, 403, 404 und 409.

Im Frontend sperrt `ProjectToolsConfiguration` die Tabs Workflows und Audit, solange `installed` falsch ist.
`GeneralTab` zeigt „installiert“ oder einen Install-Button. Das Board zeigt Fehler aus `workflow/board` mit
`formatPluginApiError`. Der Bypass-Guard ruft `workflow-bypass/check` über `pluginGet` auf und öffnet bei jedem Fehler
Studios Dialog.

## Goals / Non-Goals

**Goals:**

- Kein Request außer `admin/schema/install` fasst Schema oder Migrations-Lock an.
- Ist das Schema nicht aktuell, scheitert jeder fachliche Request früh mit einem eindeutigen Code. Ist es aktuell,
  kostet die Prüfung nach dem ersten Request nichts mehr.
- Der Status unterscheidet fehlend, veraltet und aktuell, ohne etwas zu ändern.
- Der Entwicklungsablauf über `update.sh` bleibt ein Schritt.

**Non-Goals:**

- Berechtigungsprüfung für die Admin-Endpunkte.
- Ein Ablauf für Installation oder Update über den Marketplace.
- Reaktion von Toolbar-Badges und Panels auf `SCHEMA_NOT_READY`. Sie folgt mit dem Umbau ihrer Endpunkte auf den
  Vertrag.
- Lebensdauer der Fabrik und Auflösung der DataSource pro Request.

## Decisions

**Prüfen statt migrieren, mit Merker.** `SchemaMigrator` bekommt eine Methode `requireReady()` und einen statischen
Merker `schemaReady`. Ist er gesetzt, kehrt `requireReady` sofort zurück. Sonst prüft es einmal `isSchemaReady`, setzt
den Merker bei Erfolg und wirft andernfalls `ServiceUnavailableException(SCHEMA_NOT_READY)`. Nicht aktuell heißt: Schema
oder Versionstabelle fehlen, die Version liegt unter `LATEST_SCHEMA_VERSION` oder eine Struktur einer Migration fehlt.
Ein technischer Fehler der Datenbank zählt nicht dazu, `isSchemaReady` reicht ihn durch und der Rahmen antwortet mit
500 `INTERNAL_ERROR`. Gemerkt wird nur das
positive Ergebnis, damit eine Installation auf einem anderen Studio-Knoten beim nächsten Request greift. Eine
erfolgreiche Migration setzt den Merker ebenfalls. Der Merker liegt in derselben Klasse wie `LATEST_SCHEMA_VERSION`:
Lädt Studio die Klasse nach einem Update neu, beginnt er leer und die neue Version wird geprüft. Lädt Studio sie nicht
neu, gilt auch die alte erwartete Version weiter. Der Merker ist `volatile`, nicht `final` und für Specs zurücksetzbar,
nach dem Muster von `RestEndpoint.logger`.

**Wer prüft.** `WorkflowContext.create` ruft `db.requireReady()` auf, bevor es die Services baut. Für die beiden
Schema-Endpunkte gibt es eine zweite Fabrikmethode `WorkflowContext.createForSchemaSetup`, die nicht prüft. Sie ist
die einzige Ausnahme und im Doc so benannt. Die Content-Lifecycle-Bridge nutzt `create`. Bei nicht aktuellem Schema
fängt ein eigener `catch (ServiceUnavailableException)` den Fehler und loggt eine Warnung mit dem Code, ohne Stacktrace.
Jeder andere Fehler landet wie bisher im allgemeinen `catch`.

**503 als eigene Fehlerart.** Neue `rest/ServiceUnavailableException` mit Status 503, nach dem Muster von
`ConflictException`. 503 passt, weil der Aufruf an sich in Ordnung ist und erst nach einem Eingriff eines
Administrators gelingt. Der Vertrag in der Plugin-`CLAUDE.md`, `docs/API_CONTRACT.md` und der Spec bekommt die Zeile
dazu. Endpunkte außerhalb des Rahmens bekommen bis zu ihrem Umbau weiter Studios allgemeinen 500, aber ohne dass
fachliches SQL läuft.

**`WorkflowDb` hat eine Methode `migrate`.** `WorkflowDb.installSchema` entfällt, `migrate` wird nur von
`WorkflowAdminService.installSchema` aufgerufen. Dazu kommt `requireReady`, das an `SchemaMigrator` delegiert.

**Statusfelder.** `installed`: Schema und `wf_schema_version` existieren. `version`: höchste eingetragene Version, `0`
ohne Schema. `latestVersion`: `LATEST_SCHEMA_VERSION`. `upToDate`: `isSchemaReady`. `schemaName` bleibt. `getStatus`
nutzt `isSchemaReady`, statt die Prüfungen ein zweites Mal aufzuzählen. Eine Exception beim Lesen geht an den Rahmen.

**Fehler der Installation als Codes.** `migrateIfNeeded` wirft `ConflictException(SCHEMA_MIGRATION_LOCKED)`, wenn es
den Lock nach allen Versuchen nicht bekommt und das Schema dann noch nicht aktuell ist. `WorkflowAdminService` übersetzt
einen fehlenden Grant in `ConflictException(SCHEMA_PRIVILEGES_MISSING)`. Erkannt wird er wie heute an MariaDB-Fehler
1044 oder „access denied“, geprüft über die ganze Kette der Ursachen. `schemaInstallFailure` entfällt. Die Meldung im
Frontend nennt keine Dateien, sondern dass der Datenbankbenutzer von Studio Rechte auf das Schema braucht und ein
Systemadministrator sie einrichten muss.

**Drei Endpunkte im Rahmen.** `admin/schema/status.get.groovy`, neu `admin/schema/install.post.groovy` und
`workflow-bypass/check.get.groovy` laufen in `RestEndpoint.handle` und lesen `siteId` mit `RequestInput.requireSiteId`.
Studio verlangt `siteId` für jeden Plugin-Aufruf, und der Rahmen schreibt die Site ins Log. `install.get.groovy` wird
gelöscht. `workflow-bypass/check` liest `contentPaths` mit `RequestInput.optionalStringList` und wirft
`MISSING_PARAMETER`, wenn die Liste leer ist. Eine unbekannte `action` meldet `WorkflowBypassService` als
`InvalidInputException(INVALID_PARAMETER)` mit `params.name` `action`. Die Aliase `contentPath` und `paths`
entfallen, das Frontend sendet nur `contentPaths`. `action` bleibt optional mit `publish` als Vorgabe. Alle drei kommen
in die Liste „Endpoints following the contract“ in `docs/API_CONTRACT.md`.

**Frontend.** `getSchemaStatus` nutzt `pluginApiGet`, `installSchema` `pluginApiPost` mit leerem Body,
`checkWorkflowBypass` `pluginApiGet`. `SchemaStatus` bekommt `upToDate` und `latestVersion`, `error`,
`remedialAction` und `detail` entfallen. `GeneralTab` zeigt drei Zustände: nicht installiert mit „Installieren“, Update
nötig mit installierter und erwarteter Version und „Aktualisieren“, aktuell mit Version. `SchemaInstallDialog` bleibt
der eine Dialog für beide Aktionen. `ProjectToolsConfiguration` und `onSchemaReady` richten sich nach `upToDate`.
Die Meldung zu `SCHEMA_NOT_READY` in `pluginErrorMessages.ts` ist der Hinweis selbst, das Board zeigt sie über seinen
bestehenden Fehlerweg ohne eigene Statusabfrage. Der Guard prüft im Fehlerfall `isPluginApiError(e) && e.code ===
'SCHEMA_NOT_READY'`. Dann bleibt sein Dialog offen und zeigt den Hinweis statt der Verstöße, Studios Dialog wird nicht
wiederhergestellt. Jeder andere Fehler läuft wie heute.

**`update.sh` migriert nach dem Reload.** Ist `CRAFTER_API_TOKEN` gesetzt, ruft es nach dem Reload
`admin/schema/install` per POST mit Bearer-Token und leerem JSON-Body auf. Fehlt der Token, überspringt es den Schritt
mit einem Hinweis, der die Variable nennt, und endet erfolgreich. Antwortet der Endpunkt nicht mit 200, bricht es mit
Status und, falls vorhanden, `result.error.code` ab. Eine Antwort 200 ohne `upToDate: true` lässt es ebenfalls
scheitern, mit installierter und erwarteter Version. Der Token erscheint weder in Ausgaben noch in Fehlermeldungen.

## Risks / Trade-offs

- [Mit neuer Plugin-Version und altem Schema antwortet das Plugin mit 503, bis ein Administrator aktualisiert] → Das
  ist der gewünschte händische Ablauf. Board, Guard und Project Tools zeigen den Weg.
- [Solange das Schema nicht aktuell ist, prüft jeder Request erneut] → Das ist eine Abfragereihe pro Request nur in
  diesem Übergangszustand. Aktuell gemeldet wird einmal pro Laden der Klasse.
- [Der Guard blockiert bei veraltetem Schema auch den regulären Weg] → Gewollt, Veröffentlichen ohne gültige
  Workflow-Daten wäre ein Weg am Workflow vorbei.
- [Ohne `CRAFTER_API_TOKEN` bleibt das Schema nach `update.sh` veraltet] → Der Hinweis von `update.sh` nennt das.
