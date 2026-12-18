## Context

`WorkflowContext` hat drei statische Helfer für Request-Eingaben. `requireSiteId(params)` nutzen alle 39 Scripts mit
Site-Bezug, `requireJsonBody(request)` die 5 Scripts nach dem Antwort- und Fehlervertrag mit POST. `parseJsonBody` ist
deprecated und wird nur noch von `notification/preferences/save.post.groovy` aufgerufen, einem Endpunkt, der noch nicht
nach dem Vertrag läuft. `util/RestParams` liest die übrigen Parameter und wirft dabei `InvalidInputException` aus dem
Paket `rest`. Klassen unter `classes/` nutzen keinen der Helfer, nur Scripts und Tests.

## Goals / Non-Goals

**Goals:**

- Alle Helfer für Request-Eingaben liegen in einer Klasse im Paket `rest`.
- `WorkflowContext` verdrahtet nur noch.

**Non-Goals:**

- Umbau von Endpunkten auf den Antwort- und Fehlervertrag. Auch `notification/preferences/save` bleibt ein Endpunkt
  außerhalb des Vertrags, mit seinen beiden Scripts.
- Änderungen an `WorkflowContext.create` oder an der Migration.

## Decisions

**Eine Klasse `rest/RequestInput`.** Die Helfer lesen alle die Eingabe eines REST-Scripts und werfen Exceptions des
Vertrags. Eine eigene Klasse nur für den Body wäre für eine Methode zu klein. Der alte Name `RestParams` verschweigt
den Body. `RequestInput` nennt beides, das Paket `rest` ordnet die Klasse dem Vertrag zu. Die Methoden behalten ihre
Namen, in den Scripts ändern sich Import und Klassenname jedes Aufrufs. Die Datei wird mit `git mv` verschoben, damit die
Historie erhalten bleibt. `@author` und `@since` bleiben wie sie sind.

**`requireSiteId` delegiert an `requireString`.** Die Methode bleibt als eigener Name, weil jeder Endpunkt mit
Site-Bezug sie braucht und Code und Detailtext an einer Stelle stehen. Sie ruft `requireString(params, 'siteId',
'siteId is required')` auf. Dadurch gilt ein Wert aus Leerzeichen als fehlend und der Wert wird getrimmt. Heute würde ein
solcher Wert durchgereicht und erst beim Zugriff auf die Site scheitern. Code, Status und `params.name` des Fehlers
bleiben gleich.

**`parseJsonBody` entfällt.** `notification/preferences/save.post.groovy` liest den Body mit `requireJsonBody`. Ein Body,
der kein JSON-Objekt ist, wirft dann `InvalidInputException` statt `IllegalArgumentException`. Weil das Script nicht in
`RestEndpoint.handle` läuft, antwortet Studio in beiden Fällen gleich mit 500. Die übrige Logik des Scripts bleibt,
einschließlich `siteId` aus dem Body oder den Parametern.

**Tests ziehen mit.** `RestParamsSpec` zieht als `RequestInputSpec` ins Paket `rest`. Die Features zu `requireJsonBody`
aus `WorkflowContextSpec` ziehen in `RequestInputSpec`, dazu Features für `requireSiteId`. `WorkflowContextSpec` testet danach nichts mehr und
entfällt.

## Risks / Trade-offs

- [Ein vergessener Import bricht ein Script erst zur Laufzeit, weil Gradle die REST-Scripts nicht kompiliert] →
  Restsuche per `grep` als eigene Task und vollständiger Lauf von `./gradlew integrationTest`.
- [Studio hält nach dem Update die alte Klasse `util.RestParams` im Cache] → `update.sh` löscht die Datei in der Site
  und lädt die Groovy-Engine neu. Bleibt der Fehler, steht die Diagnose in `knowledge/INSTALLATION.md` der Site.
