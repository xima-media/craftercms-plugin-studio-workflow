# Design

## Context

Studio führt ein REST-Script unter `/studio/api/2/plugin/script/...` aus und verpackt dessen Rückgabe als `{"response":{…},"result":…}`. Ein Test-Endpunkt gegen das laufende Studio hat gezeigt:

- Setzt das Script `response.setStatus(404)` und gibt danach eine Map zurück, antwortet Studio mit 404 und der Map unter `result`. In der Hülle steht dabei trotzdem `"code":0,"message":"OK"`.
- Wirft das Script eine Exception, antwortet Studio immer mit 500 und `"code":1000,"message":"Internal system failure"`, auch wenn vorher ein Status gesetzt wurde.

Die Scripts werfen heute `IllegalArgumentException`, `IllegalStateException` und `SecurityException`, die Services ebenso, etwa `WorkflowPackageService.requirePackage`. Eingaben prüfen `RestParams` und `WorkflowContext.requireSiteId`. Das Frontend ruft alle Endpunkte über `pluginGet`, `pluginPost` und `pluginDelete` aus `api/pluginHttp.ts` auf, die alle GET senden. Fehler werden dort uneinheitlich ausgewertet, teils mit `e.response?.response?.message`.

`update.sh` überträgt `content-types/`, `scripts/` und `static-assets/` per `rsync` ohne `--delete`. Unter `config/studio/scripts/rest/plugins/` der Site liegen auch Scripts anderer Plugins (etwa `de/`).

## Goals / Non-Goals

**Goals:**
- Ein Rahmen, den jedes Script mit einem Aufruf nutzt, sodass Status, Fehler-Body, Request-ID und Logging nicht pro Script entstehen.
- Exceptions, die Services und Helfer werfen können, ohne vom HTTP-Kontext zu wissen.
- Ein Frontend-Client, der Erfolg und Fehler eindeutig trennt.

**Non-Goals:**
- Umbau der bestehenden Endpunkte außer `workflow-package/get`.
- Umbau der Service-Exceptions, die kein umgebauter Endpunkt erreicht.
- Entfernen von `pluginHttp.ts`. Es bleibt, bis kein Endpunkt es mehr braucht.

## Decisions

**Eigenes Paket `rest` für Rahmen und Exceptions.** Unter `plugins.org.rd.plugin.crafterwf.rest` liegen `RestEndpoint` und die Exceptions. Sie gehören weder zu `util` noch zu einem Service, und die Regel in `CLAUDE.md` kann auf genau dieses Paket verweisen.

**Exceptions mit Status und Code.** `ApiException extends RuntimeException` trägt `status`, `code`, `params` und als Message das englische `detail`. Unterklassen legen den Status fest: `InvalidInputException` (400), `AccessDeniedException` (403), `NotFoundException` (404), `ConflictException` (409). Codes stehen als Konstanten in `ApiErrorCode`, damit Backend, Tests und Doku denselben Wert benutzen. Die Statuswerte folgen der üblichen Bedeutung nach RFC 9110: 400 für fehlerhafte Eingaben, 409 für einen Konflikt mit dem aktuellen Zustand. 422 wird nicht genutzt, weil seine Abgrenzung zu 400 hier keinen Nutzen bringt.

**`RestEndpoint.handle` fängt, statt Studio fangen zu lassen.** Das Script ruft `return RestEndpoint.handle(response, params, 'workflow-package/get') { … }` auf. `response` und `params` werden einzeln übergeben statt des ganzen Script-Bindings, damit der Rahmen nur sieht, was er braucht, und `params` nur für die Site liest. `handle` führt die Closure aus und gibt bei Erfolg deren Ergebnis zurück. Bei einer `ApiException` setzt es `response.setStatus(status)` und gibt `[error: [status, code, params, detail, requestId]]` zurück. Jede andere Exception wird zu 500 mit `INTERNAL_ERROR` und ohne `detail`. So bleibt die Studio-Hülle für alle Antworten gleich, und Status und Body kommen nachweislich an. Den Body selbst in `response.writer` zu schreiben, ginge auch, würde aber Studios Hülle umgehen und zwei Antwortformen erzeugen. Der Endpunktname wird übergeben statt aus dem Request-Pfad gelesen, damit das Log ihn stabil und ohne Präfix nennt.

**Request-ID je Aufruf.** `handle` erzeugt sie mit `UUID.randomUUID()`, wie es das Plugin schon für IDs tut. Sie steht nur in Fehlerantworten und im Log. Eine vom Client gesendete ID wird nicht übernommen, das Frontend braucht keine.

**Logging im Rahmen.** Ein SLF4J-Logger von `RestEndpoint` schreibt `[crafterwf] <endpoint> failed: status=<s> code=<c> site=<siteId> requestId=<id>`, bei 4xx als `warn` ohne Stacktrace, bei 500 als `error` mit der Exception. Weil nur der Rahmen loggt und nur diese Felder kennt, können weder Benutzerdaten noch Parameterwerte hineingeraten. Ein `detail` mit einer ID landet nicht im Log, es geht nur an den Client.

**Eingabeprüfung wirft `InvalidInputException`.** `RestParams` und `WorkflowContext.requireSiteId` werfen sie mit `MISSING_PARAMETER` bzw. `INVALID_PARAMETER` und `params.name`. Weil die Klasse eine `RuntimeException` ist, ändert sich für nicht umgebaute Endpunkte nichts: Studio macht weiter 500 daraus. Eine fehlende `siteId` erreicht das Script nie, Studio weist den Aufruf vorher selbst mit 400 ab. `requireSiteId` bleibt als Absicherung.

**`requirePackage` wirft `NotFoundException`.** Mit `PACKAGE_NOT_FOUND` und `params.workflowPackageId`. Damit ist der Weg für alle Paket-Endpunkte vorbereitet, nicht umgebaute antworten weiter mit 500.

**Frontend-Client `api/pluginApi.ts`.** `pluginApiGet(siteId, path, query)` und `pluginApiPost(siteId, path, body)` bauen die URL unter `PLUGIN_SERVICE_BASE`, immer mit `siteId` als Query-Parameter, weil Studio einen Plugin-Aufruf ohne ihn selbst mit 400 abweist, bevor das Script läuft. Sie nutzen `get`/`post` aus `@craftercms/studio-ui/utils/ajax` und liefern ein Observable auf `result`. Bei einem Fehlerstatus liefern sie ein `PluginApiError` mit `status`, `code`, `params`, `requestId`. Fehlt `result.error` (etwa bei Studios eigener 500 oder einem Netzwerkfehler), wird es zu `INTERNAL_ERROR` ohne Request-ID. Ausgewertet werden nur HTTP-Status und `result.error`, nicht `response.code` der Studio-Hülle, weil die auch bei Fehlern `0` meldet.

**Fehlermeldungen `api/pluginErrorMessages.ts`.** Eine Zuordnung `code → MessageDescriptor` mit IDs `org.rd.plugin.crafterwf.apiError.<code>` und `formatPluginApiError(error, formatMessage)`, die bei unbekanntem Code `apiError.unknown` mit `{requestId}` nutzt. Neue Codes bekommen dort ihre Meldung, wenn ihr Endpunkt umgebaut wird.

**Referenz `workflow-package/get`.** Das Script nutzt `RestEndpoint.handle`, `RestParams.requireString` für `workflowPackageId` und verliert den Alias `cardId`. `getWorkflowPackage` im Frontend nutzt `pluginApiGet`, sein einziger Aufrufer `notificationNavigation.ts` zeigt Fehler über `formatPluginApiError`. Gewählt, weil der Endpunkt nur liest, 400 und 404 auslösen kann und nur einen Aufrufer im Frontend hat.

**`update.sh` mit `--delete` auf Plugin-Pfaden.** Für jeden übertragenen Ordner sucht `update.sh` im Tier die Verzeichnisse, die auf den Pfad der Plugin-ID enden (`plugins/org/rd/plugin/crafterwf`), und ruft `rsync --delete` nur für diese Teilbäume auf. Ein `--delete` auf dem ganzen Ordner würde die Scripts anderer Plugins in der Site löschen. Der Pfad wird aus der Plugin-ID im Descriptor gebildet, die `update.sh` schon liest. Das bestehende `git add` auf die Ordner erfasst Löschungen bereits.

**Regel in `CLAUDE.md`.** Ein Abschnitt „REST-Endpunkte“ beschreibt Script-Aufbau, Status-Tabelle, Fehler-Body, Logging-Regel, Frontend-Client und die Pflicht, neue Endpunkte samt Integrationstest für Erfolg und jeden Fehlercode nach dem Muster zu bauen. Für bestehende Endpunkte gilt eine Übergangsregel: berührt ein Change einen noch nicht umgebauten Endpunkt, schlägt Claude vor, ihn im selben Change umzubauen oder einen eigenen Change anzulegen, je nach Umfang, und entscheidet nicht selbst. Eine starre Regel wie „nur wenn das Script bearbeitet wird“ würde einfache Fälle ausschließen, „jeder berührte Endpunkt“ würde aufwendige Umbauten in fremde Changes ziehen. Welche Endpunkte umgebaut sind, führt `docs/API_CONTRACT.md`, und sobald es alle sind, wird die Übergangsregel gestrichen. Der Satz „Jeden Fehler … quittiert das Plugin mit HTTP 500“ im Abschnitt „Änderung prüfen“ wird darauf angepasst.

## Risks / Trade-offs

- [Die Groovy-Sandbox lässt `response.setStatus` aus einer kompilierten Klasse nicht zu] → Im Script hat der Aufruf funktioniert, die Klasse läuft in derselben Sandbox. Der Integrationstest für `workflow-package/get` deckt es ab. Schlägt er fehl, setzt das Script den Status selbst aus dem Ergebnis von `handle`.
- [Zwei Antwortformen nebeneinander, bis alle Endpunkte umgebaut sind] → `CLAUDE.md` und `docs/API_CONTRACT.md` kennzeichnen, welche Endpunkte dem Muster folgen. Der Frontend-Client wird nur für umgebaute Endpunkte genutzt.
- [Studios Hülle meldet bei Fehlern `code: 0`] → Client und Integrationstests werten nur HTTP-Status und `result.error` aus.
- [`--delete` löscht Dateien, die jemand von Hand in einen Plugin-Pfad der Site gelegt hat] → Gewollt, diese Pfade gehören dem Plugin. Dateien außerhalb bleiben unberührt.

## Migration Plan

Keine Datenmigration. Nach Build und `./update.sh` antworten nur `workflow-package/get` und künftig umgebaute Endpunkte nach dem neuen Vertrag.
