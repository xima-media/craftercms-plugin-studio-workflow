# Tasks

## 1. update.sh entfernt gelöschte Dateien

- [x] 1.1 In `update.sh` für jeden übertragenen Ordner die Teilbäume mit dem Pfad der Plugin-ID ermitteln und für sie `rsync --delete` aufrufen, Kommentar nachziehen; prüfen, indem eine temporäre Datei unter `authoring/scripts/rest/plugins/org/rd/plugin/crafterwf/crafterwf/` angelegt, mit `./update.sh` übertragen, im Plugin gelöscht und erneut übertragen wird: danach fehlt sie in der Site, der Commit von `update.sh` enthält das Löschen und `config/studio/scripts/rest/plugins/de/` ist unverändert
- [x] 1.2 Abschnitt „Änderung ins laufende Crafter bringen“ der `CLAUDE.md` ergänzen, dass `update.sh` gelöschte Dateien in den Plugin-Pfaden der Site mitlöscht

## 2. Rahmen und Exceptions im Backend

- [x] 2.1 Im Paket `plugins.org.rd.plugin.crafterwf.rest` `ApiException` mit `InvalidInputException`, `AccessDeniedException`, `NotFoundException`, `ConflictException` und die Code-Konstanten `ApiErrorCode` (`MISSING_PARAMETER`, `INVALID_PARAMETER`, `PACKAGE_NOT_FOUND`, `INTERNAL_ERROR`) anlegen, mit Docs nach `CLAUDE.md`; prüfen mit `./gradlew compileGroovy`
- [x] 2.2 `RestEndpoint.handle(response, params, endpoint, closure)` mit Status, Fehler-Body, Request-ID und Logging laut Design anlegen; prüfen mit neuer Unit-Spec `RestEndpointSpec`: Erfolg reicht das Ergebnis durch und setzt keinen Status, je Exception-Art stimmen Status, Code, `params` und `requestId`, eine fremde Exception ergibt 500 `INTERNAL_ERROR` ohne `detail`, die Logzeile enthält keine Parameterwerte außer der Site (`./gradlew test`)
- [x] 2.3 `RestParams` und `WorkflowContext.requireSiteId` auf `InvalidInputException` mit `MISSING_PARAMETER`/`INVALID_PARAMETER` und `params.name` umstellen, Docs nachziehen; `RestParamsSpec` auf die neue Exception, Code und `params.name` anpassen (`./gradlew test`)
- [x] 2.4 `WorkflowPackageService.requirePackage` wirft `NotFoundException` mit `PACKAGE_NOT_FOUND` und `params.workflowPackageId`; prüfen mit `./gradlew compileGroovy`

## 3. Fehlerbehandlung im Frontend

- [x] 3.1 `api/pluginApi.ts` mit `pluginApiGet`, `pluginApiPost` und dem Typ `PluginApiError` laut Design anlegen; prüfen mit `src/test/crafterwf-widget-bundle/api/pluginApi.test.ts`: Erfolg liefert `result`, ein Fehler mit `result.error` wird zu `PluginApiError` mit allen Feldern, Studios 500 ohne `result.error` wird zu `INTERNAL_ERROR` (`npm test`)
- [x] 3.2 `api/pluginErrorMessages.ts` mit Meldungen für `MISSING_PARAMETER`, `INVALID_PARAMETER`, `PACKAGE_NOT_FOUND`, `INTERNAL_ERROR`, `unknown` und `formatPluginApiError` anlegen, deutsche Texte in `de.json`; prüfen mit `pluginErrorMessages.test.ts` (bekannter Code, Parameter eingesetzt, unbekannter Code mit Request-ID) und `translations.test.ts` (`npm test`)

## 4. Referenzendpunkt workflow-package/get

- [x] 4.1 `workflow-package/get.get.groovy` auf `RestEndpoint.handle` und `RestParams.requireString` umbauen, Alias `cardId` entfernen; prüfen mit `./gradlew compileGroovy` und 4.3
- [x] 4.2 `getWorkflowPackage` in `workflowApi.ts` auf `pluginApiGet` umstellen und in `notificationNavigation.ts` Fehler über `formatPluginApiError` anzeigen; Tests in `workflowApi.test.ts` bzw. `notificationNavigation.test.ts` anpassen (`npm test`, `npm run typecheck`)
- [x] 4.3 `ApiResponse` der Integrationstests um einen Zugriff auf `result.error` ergänzen und in `WorkflowPackageApiSpec` den Fall „unbekannte ID“ auf 404 mit `PACKAGE_NOT_FOUND`, `params.workflowPackageId` und gesetzter `requestId` umstellen, Fall für fehlende `workflowPackageId` mit 400 `MISSING_PARAMETER` ergänzen (eine fehlende `siteId` weist Studio vor dem Script ab); laufen in Abschnitt 6
- [x] 4.4 In `docs/API_CONTRACT.md` einen Abschnitt zum Antwort- und Fehlervertrag (Hülle, `result.error`, Status-Tabelle, Codes) ergänzen, `workflow-package/get` als erstes Endpunkt nach dem Vertrag mit seinen Fehlercodes kennzeichnen und den Absatz zu den HTTP-Methoden auf „Lesen per GET, Ändern per POST mit JSON-Body für Endpunkte nach dem Vertrag“ anpassen

## 5. Regel in CLAUDE.md

- [x] 5.1 Abschnitt „REST-Endpunkte“ in `CLAUDE.md` ergänzen: Script-Aufbau mit `RestEndpoint.handle`, Exceptions und Status-Tabelle, Fehler-Body, Logging ohne personenbezogene Daten, Frontend-Client und Fehlermeldungen, neue Endpunkte immer nach dem Muster samt Integrationstest für Erfolg und jeden Fehlercode, GET nur zum Lesen und POST mit JSON-Body zum Ändern; dazu eine als vorübergehend gekennzeichnete Übergangsregel: berührt ein Change einen noch nicht umgebauten Endpunkt (Script, Antwort oder Service dahinter), schlägt Claude dem Entwickler vor, ihn bei einfacher Anpassung im selben Change umzubauen oder bei umfangreichem Umbau einen eigenen Change anzulegen, und entscheidet nicht selbst; die Übergangsregel entfällt, sobald `docs/API_CONTRACT.md` alle Endpunkte als umgebaut führt
- [x] 5.2 In `CLAUDE.md`, Abschnitt „Änderung prüfen“, den Satz „Jeden Fehler … mit HTTP 500“ auf den neuen Vertrag umstellen und den Hinweis auf Fehler im Log um die Suche per `requestId` ergänzen

## 6. Abschlussprüfung

- [x] 6.1 Prüfungen ohne Crafter laut `CLAUDE.md`, Abschnitte „Frontend-Build“ und „Änderung prüfen“: Typecheck, Vitest, Formatierungsprüfung und Groovy-Unit-Specs laufen fehlerfrei
- [x] 6.2 Build und Update laut Abschnitt „Änderung ins laufende Crafter bringen“ laufen fehlerfrei durch
- [x] 6.3 `./gradlew integrationTest` laut Abschnitt „Änderung prüfen“ läuft fehlerfrei
- [x] 6.4 `workflow-package/get` mit unbekannter ID per `curl` aufrufen und mit der `requestId` aus der Antwort in den Container-Logs genau einen Eintrag mit Endpunkt, Code und Status finden, der weder Benutzernamen noch Paket-ID enthält
