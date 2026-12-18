## 1. Helfer nach `rest`

- [x] 1.1 `util/RestParams.groovy` mit `git mv` nach `rest/RequestInput.groovy` verschieben, Klasse umbenennen, Package anpassen, Import von `InvalidInputException` und `ApiErrorCode` entfällt im selben Paket. Klassen-Doc nennt Parameter und JSON-Body eines REST-Scripts. Interne Verweise und Logik bleiben
- [x] 1.2 `requireSiteId(Map params)` nach `RequestInput`, delegiert an `requireString(params, 'siteId', 'siteId is required')`, Doc nach der Plugin-`CLAUDE.md`
- [x] 1.3 `requireJsonBody(def request)` unverändert nach `RequestInput`, samt Doc
- [x] 1.4 Aus `WorkflowContext` entfernen: `requireSiteId`, `requireJsonBody`, `parseJsonBody` und die dadurch ungenutzten Imports (`JsonSlurper`, `ApiErrorCode`, `InvalidInputException`)

## 2. Aufrufer

- [x] 2.1 Alle REST-Scripts: `WorkflowContext.requireSiteId` → `RequestInput.requireSiteId`, `WorkflowContext.requireJsonBody` → `RequestInput.requireJsonBody`, Import `plugins.de.xima.craftercms.plugin.crafterwf.rest.RequestInput`. Scripts, die `WorkflowContext` danach nur noch für `create` brauchen, behalten dessen Import, Scripts ohne `create` verlieren ihn
- [x] 2.2 Alle Imports von `plugins.de.xima.craftercms.plugin.crafterwf.util.RestParams` in Scripts und Tests durch `rest.RequestInput` ersetzen und jeden Aufruf `RestParams.<methode>` in `RequestInput.<methode>` umbenennen
- [x] 2.3 `notification/preferences/save.post.groovy`: Body über `RequestInput.requireJsonBody(request)`, die Prüfung auf `__invalidJson` entfällt, sonst keine Änderung
- [x] 2.4 Restsuche: `grep -rnE "RestParams|WorkflowContext\.(requireSiteId|requireJsonBody)|parseJsonBody" authoring test src CLAUDE.md docs` findet nichts mehr

## 3. Tests

- [x] 3.1 `test/unit/.../util/RestParamsSpec.groovy` mit `git mv` nach `test/unit/.../rest/RequestInputSpec.groovy`, Klasse umbenennen, Package anpassen
- [x] 3.2 Features zu `requireJsonBody` aus `WorkflowContextSpec` in `RequestInputSpec` übernehmen, neue Features für `requireSiteId`: liefert den getrimmten Wert, wirft `InvalidInputException` mit 400 `MISSING_PARAMETER` und `params.name = siteId` für fehlenden, leeren und nur aus Leerzeichen bestehenden Wert
- [x] 3.3 `WorkflowContextSpec.groovy` löschen

## 4. Dokumentation

- [x] 4.1 Plugin-`CLAUDE.md`, Abschnitt „REST-Endpunkte“: Beispiel-Script mit `RequestInput.requireSiteId` und `RequestInput.requireString` samt Import aus `rest`. Der Text nennt `RequestInput` für Parameter, Site und Body statt `RestParams`, `WorkflowContext.requireSiteId` und `WorkflowContext.requireJsonBody`

## 5. Gesamtprüfung

- [x] 5.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, mit `./gradlew compileGroovy` und `./gradlew test`
- [x] 5.2 Änderung nach Abschnitt „Änderung ins laufende Crafter bringen“ der Plugin-`CLAUDE.md` übertragen, ohne Frontend-Build
- [x] 5.3 `./gradlew integrationTest` vollständig grün, die Liste der übersprungenen Features ist dieselbe wie vor dem Change
