## Why

`WorkflowContext` ist der Composition Root des Plugins, trägt aber zusätzlich statische Helfer, die Eingaben eines
REST-Requests lesen: `requireSiteId`, `requireJsonBody` und das deprecated `parseJsonBody`. Für dieselbe Aufgabe gibt es
`util/RestParams`, das wiederum von den Exceptions im Paket `rest` abhängt. Request-Eingaben sind Code der HTTP-Grenze
und gehören zum Antwort- und Fehlervertrag, der im Paket `rest` liegt. Heute sind sie auf zwei Klassen in zwei Paketen
verteilt, von denen keines dafür zuständig ist.

## What Changes

- `util/RestParams` zieht als `rest/RequestInput` ins Paket `rest`. Der neue Name sagt, dass die Klasse die ganze
  Eingabe eines Requests liest, Parameter und Body. Die Methoden behalten Namen und Verhalten.
- `requireSiteId` und `requireJsonBody` ziehen aus `WorkflowContext` nach `rest/RequestInput`.
- `parseJsonBody` entfällt. Sein einziger Aufrufer `notification/preferences/save.post.groovy` liest den Body mit
  `requireJsonBody`.
- `WorkflowContext` enthält danach nur noch die Verdrahtung der Services.
- Alle REST-Scripts, Klassen und Tests ziehen ihre Imports und Aufrufe nach.

Antworten, Statuscodes und Fehlerverhalten der Endpunkte ändern sich bis auf eine beabsichtigte Ausnahme nicht:
`requireSiteId` trimmt den Wert und behandelt eine `siteId` aus Leerzeichen als fehlend, mit 400 `MISSING_PARAMETER`.

## Capabilities

### New Capabilities

### Modified Capabilities

## Impact

- `WorkflowContext.groovy`: verliert `requireSiteId`, `requireJsonBody` und `parseJsonBody`.
- `util/RestParams.groovy` wird zu `rest/RequestInput.groovy` und bekommt `requireSiteId` und `requireJsonBody`.
- Alle 39 REST-Scripts mit `WorkflowContext.requireSiteId`, die 14 Dateien mit `RestParams` und die 5 Scripts mit
  `WorkflowContext.requireJsonBody`. Jeder Aufruf von `RestParams.<methode>` wird zu `RequestInput.<methode>`.
- `notification/preferences/save.post.groovy`: `requireJsonBody` statt `parseJsonBody`.
- Unit-Tests: `util/RestParamsSpec` wird zu `rest/RequestInputSpec`, die Features aus `WorkflowContextSpec` ziehen dorthin,
  `WorkflowContextSpec` entfällt.
- Plugin-`CLAUDE.md`, Abschnitt „REST-Endpunkte“: Beispiel und Text nennen `RequestInput` für Parameter, Site
  und Body.
