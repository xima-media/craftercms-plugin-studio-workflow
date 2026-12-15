# Plugin: Crafter Workflow

Workflow-Erweiterung für CrafterCMS Studio. Sie bildet redaktionelle Prozesse mit definierten Schritten
wie Erstellung, Prüfung, Freigabe und Veröffentlichung im System ab, mit Rollen, Berechtigungen und
nachvollziehbarer Protokollierung. Inhalte durchlaufen die Schritte gebündelt in Paketen, die Daten
liegen in einem eigenen MariaDB-Schema. Die Oberfläche wird für Version 1.0.0 neu konzipiert, die
heutige Umsetzung ist dafür nicht maßgeblich. Der fachliche Stand steht in `docs/`, allen voran
`docs/README.md`, `docs/FUNCTIONAL_SPEC.md` und `docs/API_CONTRACT.md`.

Das Plugin ist ein Fork von `russdanner/plugin-studio-workflow`, wird aber eigenständig
weiterentwickelt. Kompatibilität zum Upstream ist kein Ziel. Upstream kann bei Bedarf einzelne
Änderungen übernehmen. Das Plugin wird trotzdem nicht neu gebaut: Bestehendes bleibt, solange es
keinen Anlass gibt, es umzubauen.

## Identität

| Wert             | Wert bzw. Ort                                                                                           |
|------------------|---------------------------------------------------------------------------------------------------------|
| Plugin-ID        | `de.xima.craftercms.plugin.crafterwf`, in `craftercms-plugin.yaml`                                      |
| Bundle-Pfad      | `apps/crafterwf`, Typ `apps`, Name `crafterwf`                                                          |
| Widget-Bundle    | `index.js`, alle `installation:`-Einträge des Descriptors zeigen darauf                                 |
| Preview-Link-App | `app.js`, nur über Deep-Links `…&file=app.js#/preview?…` erreichbar, gebaut in `WorkflowPackageService` |

## Wo Dateien hingehören

| Art                               | Pfad                                                                                                |
|-----------------------------------|-----------------------------------------------------------------------------------------------------|
| Groovy-Klassen                    | `authoring/scripts/classes/plugins/de/xima/craftercms/plugin/crafterwf/...`                         |
| Groovy-REST-Scripts               | `authoring/scripts/rest/plugins/de/xima/craftercms/plugin/crafterwf/<bereich>/<name>.<verb>.groovy` |
| SQL-Migrationen                   | als Groovy in `db/SchemaMigrator.groovy`                                                            |
| Frontend-Quellen Widget-Bundle    | `src/crafterwf-widget-bundle/`                                                                      |
| Frontend-Quellen Preview-Link-App | `src/crafterwf-preview-link/`                                                                       |
| Frontend-Bundle (Build-Output)    | `authoring/static-assets/plugins/de/xima/craftercms/plugin/crafterwf/apps/crafterwf/`               |
| Unit-Tests Frontend               | `src/test/`, Vitest, `*.test.ts` oder `*.test.tsx`, Pfad gespiegelt aus `src/`                      |
| Unit-Tests Groovy                 | `test/unit/`, Spock, ohne laufendes Crafter                                                         |
| Integrationstests                 | `test/integration/`, Spock gegen das laufende Crafter                                               |

Nur `index.js`, `app.js` und `react-flow.css` liegen im Bundle-Ordner, angelegt vom Build und nicht
von Hand gepflegt. `react-flow.css` ist das Stylesheet von `@xyflow/react`, das der Build mitkopiert.
Ein `delivery/`-Tier hat dieses Plugin nicht, es ist rein Authoring.

Studio verarbeitet aus dem Tier nur `content-types/`, `scripts/` und `static-assets/`, und genau die
transportiert `update.sh`. Der übrige Zweig von `authoring/` ist keine Studio-Konfiguration,
sondern eine Vorlage für die Installation, er bleibt beim Update liegen:

| Zweig                     | Ziel bei der Installation                                                            |
|---------------------------|--------------------------------------------------------------------------------------|
| `authoring/default-site/` | Lifecycle-Groovy nach Studios `default-site`, `.append` an Studios Groovy-Whitelist  |

Beide Ziele liegen im Container, nicht im Site-Repo. Das Whitelist-Ziel ist `WEB-INF/classes/crafter/studio/groovy/whitelist`.

## Frontend-Build

Das Frontend ist ein eigenes Projekt unter `src/`. Dort liegen eine `package.json` mit `package-lock.json`,
`vite.config.ts`, `tsconfig.json` und `prettier.config.js` für beide Bundles. Vite baut sie in zwei Läufen:
Mode `widget-bundle` baut `index.js` und `react-flow.css`, Mode `preview-link` baut `app.js`. Beide schreiben direkt in den
Bundle-Ordner. React, MUI, studio-ui und die übrigen Bibliotheken, die Studio zur Laufzeit liefert, werden
nicht gebündelt, sondern auf die Globals unter `craftercms.*` umgeschrieben. Die Zuordnung steht in `vite.config.ts`.

Node und npm laufen nie auf dem Host, sondern im Container aus der `docker-compose.yml`. Dessen
`working_dir` ist `src/`. `run --rm` startet den Container dafür einmalig und entsorgt ihn
danach, ein laufender Container ist also nicht nötig.

```bash
docker compose run --rm webtools npm <befehl>
```

| `<befehl>`             | Zweck                                                             |
|------------------------|-------------------------------------------------------------------|
| `ci`                   | Abhängigkeiten nach `package-lock.json`, einmalig und nach jedem Pull |
| `install`              | Abhängigkeiten nach einer Änderung an `package.json`               |
| `run build`            | beide Bundles in den Bundle-Ordner bauen                           |
| `run typecheck`        | reiner Typecheck über `tsc`                                        |
| `test`                 | Vitest über `src/test/`                                            |
| `run format:check`     | Formatierung mit Prettier prüfen, ohne Dateien zu ändern            |
| `run format`           | mit Prettier formatieren                                           |

React, MUI, react-intl, react-redux und `@craftercms/studio-ui` folgen der Linie, die das laufende
Studio mitbringt, weil das Bundle sie zur Laufzeit von dort bezieht. Sie werden mit Studio gehoben,
nicht unabhängig davon.

## Groovy-Build

Gradle kompiliert `authoring/scripts/classes` gegen Studio und führt die Spock-Specs aus. Es läuft auf
dem Host über den Wrapper. Studio-Klassen und Bibliotheken kommen aus dem XIMA-Artifactory, das
`~/.gradle/init.gradle` einträgt. Die Versionen stehen oben in `build.gradle` und folgen Studios
`WEB-INF/lib`. Fehlt beim Kompilieren eine Klasse, wird die Bibliothek in Studios Version ergänzt.
Die REST-Scripts werden nicht kompiliert, sie prüft der Integrationstest über ihre URL.

| Befehl                     | Zweck                                                              |
|----------------------------|--------------------------------------------------------------------|
| `./gradlew compileGroovy`  | Groovy-Klassen kompilieren                                         |
| `./gradlew test`           | Unit-Specs aus `test/unit/`                                        |
| `./gradlew integrationTest`| Specs aus `test/integration/` gegen das laufende Crafter, mit der `.env` des Plugins als Umgebung |

## REST-Endpunkte

Jeder Endpunkt folgt einem Vertrag für Antwort und Fehler. Die Einzelheiten für Aufrufer stehen in
`docs/API_CONTRACT.md` unter „Response and error contract“, dort ist auch aufgeführt, welche Endpunkte
schon umgebaut sind.

**Script:** liest die Eingabe, ruft einen Service auf und gibt dessen Ergebnis zurück. Es läuft immer in
`RestEndpoint.handle` aus dem Paket `rest`, Fehler fängt es nie selbst:

```groovy
return RestEndpoint.handle(response, params, 'workflow-package/get') {
    def siteId = WorkflowContext.requireSiteId(params)
    def workflowPackageId = RestParams.requireString(params, 'workflowPackageId')
    def ctx = WorkflowContext.create(applicationContext, pluginConfig, false)
    return ctx.packageService.getPackage(siteId, workflowPackageId, '')
}
```

GET nur zum Lesen, alles, was etwas ändert, als `<name>.post.groovy` mit JSON-Body. Eingaben prüfen
`RestParams` und `WorkflowContext.requireSiteId`, den Body liest `WorkflowContext.requireJsonBody`.

**Fehler:** Services und Helfer werfen eine Exception aus dem Paket `rest` mit einem Code aus `ApiErrorCode`,
den nötigen Werten in `params` und einem englischen `detail` für Entwickler. Der Rahmen setzt daraus Status
und Fehler-Body `result.error` zusammen.

| Exception               | HTTP | Wann                                                  |
|-------------------------|------|-------------------------------------------------------|
| `InvalidInputException` | 400  | Parameter fehlt oder hat ein ungültiges Format         |
| `AccessDeniedException` | 403  | Berechtigung fehlt                                     |
| `NotFoundException`     | 404  | die genannte Ressource existiert nicht                 |
| `ConflictException`     | 409  | die Änderung scheitert am aktuellen Zustand            |
| jede andere             | 500  | Unerwartetes, Code `INTERNAL_ERROR`, ohne `detail`     |

Codes sind flach und in Großbuchstaben, etwa `PACKAGE_NOT_FOUND`. Ein veröffentlichter Code ändert sich nicht.

**Logging:** nur der Rahmen loggt einen Fehler, mit Request-ID, Endpunkt, Site, Code und Status. Benutzername,
User-ID und Werte aus Parametern oder Body gehören aus Datenschutzgründen nie ins Log, auch nicht in
eigene Logzeilen eines Services.

**Frontend:** Endpunkte nach dem Vertrag werden über `pluginApiGet` und `pluginApiPost` aus `api/pluginApi.ts`
aufgerufen, ein Fehler kommt dort als `PluginApiError` an. Benutzer sehen nur den Text aus
`formatPluginApiError` in `api/pluginErrorMessages.ts`, nie `detail` oder einen anderen Text vom Server.
Jeder neue Code bekommt dort seine Meldung, mit deutschem Text in `de.json`.

**Neue Endpunkte** werden immer nach diesem Muster gebaut, mit einem Integrationstest für den Erfolg und
jeden Fehlercode samt Status.

**Übergangsregel, solange nicht alle Endpunkte umgebaut sind:** berührt ein Change einen noch nicht
umgebauten Endpunkt, sein Script, seine Antwort oder den Service dahinter, schlägt Claude dem Entwickler
vor, ihn bei einfacher Anpassung im selben Change umzubauen oder bei umfangreichem Umbau einen eigenen
Change dafür anzulegen. Claude entscheidet das nicht selbst. Ein umgebauter Endpunkt wird in
`docs/API_CONTRACT.md` eingetragen. Führt die Liste dort alle Endpunkte, wird diese Regel gestrichen.

## Änderung ins laufende Crafter bringen

```bash
docker compose run --rm webtools npm run build
./update.sh
```

Wurde am Frontend nichts geändert, genügt `./update.sh` allein. Es transportiert nur: es kopiert die
von Studio verarbeiteten Ordner des Tiers nach `config/studio` der Site, commitet sie im Site-Repo,
weil Studio sie aus dem letzten Commit liest, und lädt Studios Groovy-Engine neu. Damit sind Groovy-Klassen, REST-Scripts und das Bundle abgedeckt, mehr nicht.
Unterhalb der Ordner, die nach der Plugin-ID benannt sind (etwa `scripts/rest/plugins/de/xima/craftercms/plugin/crafterwf`),
löscht es in der Site auch, was im Plugin gelöscht wurde, samt Commit. Die Ordner darüber teilen sich
mehrere Plugins, dort wird nichts gelöscht.

Nicht abgedeckt und jeweils ein eigener Schritt:

- Änderungen am `installation:`-Block des Descriptors. Das Plugin muss dann über den Extended Plugin
  Manager oder die Crafter-CLI neu installiert werden.
- Die Lifecycle-Groovy und ihre Whitelist aus `default-site`, siehe Tabelle oben.
- Das MariaDB-Schema. Installiert wird es aus Studio heraus über Project Tools → Crafter Workflow.
  Der dafür nötige Grant für den Studio-Datenbankbenutzer steht in `docs/DATABASE_SCHEMA.md`.

Schlägt das Update fehl oder kommt eine Änderung nicht an, steht die Diagnose in
`knowledge/INSTALLATION.md` der Site.

## Lokale Umgebung und Tokens

CrafterCMS läuft lokal in Docker. Die Zugangsdaten stehen in der `.env` im Plugin-Root, die Vorlage
ist `.env.example`. Sie ist gitignored. `update.sh` und `./gradlew integrationTest` lesen sie selbst,
eine Variable aus der Umgebung gewinnt dabei. Hier ist die `.env` ein lokaler Symlink auf die `.env`
der Site zwei Ebenen höher, damit die Secrets nur an einer Stelle stehen. Für eigene Aufrufe einmal in
die Shell holen:

```bash
set -a && . ./.env && set +a
```

`update.sh` braucht nur `CRAFTER_BASE_URL` und `CRAFTER_SITE_ID`, die Integrationstests zusätzlich
`CRAFTER_API_TOKEN`. Die übrigen Variablen kommen über den Symlink aus der `.env` der Site.

| Variable                 | Wofür                                                        |
|--------------------------|--------------------------------------------------------------|
| `CRAFTER_BASE_URL`       | Basis von Studio und Engine                                  |
| `CRAFTER_SITE_ID`        | Projekt-ID, die site-bezogene Aufrufe als Parameter erwarten  |
| `CRAFTER_API_TOKEN`      | Studio-API, Header `Authorization: Bearer <token>`            |
| `CRAFTER_PREVIEW_TOKEN`  | Engine, gerenderte Seiten, Header `X-Crafter-Preview: <token>` |
| `CRAFTER_CONTAINER_NAME` | Container für `docker logs`                                   |

Die `.env` braucht LF-Zeilenenden. Bei CRLF hängt ein `\r` am Token, der HTTP-Header wird damit
ungültig und Tomcat antwortet mit 400.

Beide Tokens sind Secrets. Sie werden nur aus der Variablen verwendet und nie in eine Datei, eine
Ausgabe oder einen Commit geschrieben.

## Änderung prüfen

Vor dem Update laufen die Prüfungen ohne Crafter: `npm run typecheck` und `npm test` im Container
(siehe „Frontend-Build“), dazu `./gradlew test` auf dem Host.
Nach `./update.sh` selbst nachsehen, ob die Änderung wirkt, bei Groovy-Änderungen zusätzlich mit
`./gradlew integrationTest`.

**Einzelnes REST-Script**, die Antwort ist in `{ "response": …, "result": … }` gewrappt:

```bash
curl -s -H "Authorization: Bearer $CRAFTER_API_TOKEN" \
  "$CRAFTER_BASE_URL/studio/api/2/plugin/script/plugins/de/xima/craftercms/plugin/crafterwf/admin/schema/status?siteId=$CRAFTER_SITE_ID"
```

Ein Endpunkt nach dem Vertrag (siehe „REST-Endpunkte“) antwortet auf einen Fehler mit dem passenden Status
und `result.error`, etwa 404 mit `PACKAGE_NOT_FOUND` für eine unbekannte Paket-ID. Alle anderen quittieren
jeden Fehler noch mit HTTP 500 und der Ursache im Log.

**Alle Endpunkte**, über die Spock-Specs unter `test/integration/`, eine Spec je REST-Bereich. Sie lesen
die `.env` selbst und legen sich einen eigenen Workflow samt Paketen, Kommentaren und Benachrichtigungen
in der Site an, alle mit dem Präfix `cwf-it-<Zeitstempel>`, und räumen sie am Ende wieder ab. Inhalte
der Site ändern sie nicht. Die Benachrichtigungen des Token-Users markieren sie dabei alle als gelesen,
seine Benachrichtigungs-Einstellungen stellen sie wieder her. Eine einzelne Spec läuft mit `--tests`:

```bash
./gradlew integrationTest --tests '*WorkflowPackageApiSpec'
```

**Fehler und Stacktraces:**

```bash
docker logs --tail 200 "$CRAFTER_CONTAINER_NAME" | grep -i -A 20 "exception"
```

Den Logeintrag zu einem Fehler nach dem Vertrag findet die `requestId` aus `result.error`:

```bash
docker logs "$CRAFTER_CONTAINER_NAME" 2>&1 | grep -A 20 "requestId=<requestId>"
```

Das Frontend lässt sich so nicht prüfen, es braucht den Browser. Dafür ist der Entwickler zuständig:
er öffnet `$CRAFTER_BASE_URL/studio` im Projekt `$CRAFTER_SITE_ID` und sieht sich das Widget an.
Claude prüft in diesem Fall bis zu Typecheck, Unit-Tests, Build und erfolgreichem Update und meldet,
wo nachzusehen ist.

## Doc- und Inline-Kommentare

Diese Regeln gelten für jedes Doc-Format, das eine Sprache mitbringt, JavaDoc, GroovyDoc, JSDoc und TSDoc eingeschlossen. Doc-Blöcke und Kommentare sind englisch, auch in einer Datei, die deutsche enthält.

### Zweck

Ein Doc-Block beantwortet zwei Fragen: wie benutze ich diese Einheit, ohne ihren Code zu lesen, und warum ist sie so gebaut, wie sie ist. Was keine der beiden Fragen beantwortet, gehört weder in ein Doc noch in einen Kommentar.

Zur ersten Frage gehört die Abgrenzung: erfüllt die Einheit eine naheliegende Erwartung nicht, wird das genannt, an der Stelle, die sie betrifft. Nur dann, nicht als pauschale Aufzählung dessen, was sie ohnehin nicht tut.

Zur zweiten Frage gehört ihre Grenze: erklärt wird der Grund, nicht die Herleitung. Keine verworfenen Alternativen, keine Vorgeschichte eines Fehlers, keine Beispielrechnungen.

### Einheiten

Die Regeln unterscheiden drei Arten von Einheiten, unabhängig davon, wie die jeweilige Sprache sie nennt:

- **Typ**: bündelt Struktur oder Verhalten unter einem Namen. Klasse, Interface, Enum, Record, Typalias, Trait.
- **Aufrufbare Einheit**: wird aufgerufen und liefert oder bewirkt etwas. Methode, Funktion, Konstruktor, Komponente, Hook. Ob eine Sprache von Methode oder Funktion spricht, ist ohne Belang.
- **Wertträger**: hält einen Wert. Feld, Property, Konstante.

### Was einen Doc-Block bekommt

Typen und aufrufbare Einheiten bekommen einen Doc-Block, unabhängig von ihrer Sichtbarkeit.

Wertträger bleiben undokumentiert, solange ihr Name genügt. Die Konstanten eines Aufzählungstyps werden dokumentiert, weil ihre fachliche Bedeutung nicht aus dem Namen hervorgeht.

Bündelt eine Datei mehrere Einheiten, ohne dass ein Typ sie umschließt, bekommt die Datei selbst einen Header. Er nennt Zweck und Einordnung der Datei: wofür sie da ist und wie sie zum Rest steht. Anders als das Doc einer Einheit darf er dafür mehrere Sätze brauchen, Aufzählungen und Codebeispiele bleiben auch dort weg. Was nur für eine einzelne Einheit gilt, steht an dieser Einheit, auch wenn es dort zwei Sätze braucht.

### Ausnahmen von der Doc-Pflicht

- Eine aufrufbare Einheit, deren Rumpf nur einen Wert liest, schreibt oder unverändert weiterdelegiert, braucht kein Doc.
- Ein Typ, der nur Werte bündelt und keine Bedeutung über die Summe seiner Felder hinaus trägt, braucht kein eigenes Doc. Seine Felder tragen die Beschreibung.
- Implementiert eine Einheit eine geerbte oder vertraglich vorgegebene Signatur, gilt das Doc der Definition. Ein eigenes Doc steht nur dort, wo die Implementierung etwas hinzufügt, das die Definition nicht nennt, etwa ein eigenes Fehlerverhalten.
- Anonyme Einheiten und solche, die nur innerhalb einer anderen Einheit existieren, bekommen kein Doc.
- Testcode ist ausgenommen, Name und Aufbau eines Tests sind seine Beschreibung. Ein Doc steht dort nur, wenn die Absicht daraus nicht hervorgeht. Parametrisierte Tests und Test-Utilities werden wie normaler Code dokumentiert, weil sie wie normaler Code benutzt werden.

Die Ausnahmen entscheiden, ob ein Doc-Block existiert, nicht wie viel darin steht: ist er vorhanden, ist er vollständig.

### Aufbau

Ein Doc-Block beginnt mit dem Summary-Satz zu Zweck und Verhalten der Einheit, der mit einem Punkt endet. Er ist ein Satz, in Ausnahmen zwei. Danach folgen, durch eine Leerzeile getrennt, `@param` für jeden Parameter in Signaturreihenfolge, `@return`, sofern die Einheit etwas zurückgibt, und `@throws`. Absätze, Aufzählungen und Codebeispiele enthält ein Doc-Block nicht.

`@throws` nennt, was zum Vertrag der Einheit gehört: jede deklarierte Ausnahme und jede, die die Einheit selbst absichtlich wirft. Was sie nur durchreicht, ohne es zuzusagen, bleibt weg.

Nimmt eine Einheit ein einzelnes Objekt, dessen Felder die eigentlichen Parameter sind, werden diese Felder am Typ dokumentiert wie jeder Wertträger. Das `@param` nennt in einer Zeile, worum es beim Aufruf geht, und verweist in der Verweis-Syntax des Formats auf den Typ. Die Felder zählt es nicht auf.

Jedes Tag wird in der Schreibweise gesetzt, die das Doc-Format der Sprache vorsieht. Eine hausweit einheitliche Schreibweise gibt es nicht.

### Inhalt der Tags

Ein Tag-Text nennt, was die Signatur nicht zeigt: Nullability, erlaubte Werte, Grenzwerte, Einheiten, Invarianten, Seiteneffekte, beim Rückgabewert auch das Verhalten im Fehlerfall.

Ein Tag-Text ist ein Satz und bleibt in einer Zeile. Gibt es nichts zu nennen, was die Signatur nicht schon zeigt, benennt das Tag den Wert knapp und hört auf. Reicht eine Zeile nicht, gehört die Erklärung nicht in das Tag, sondern in den Summary-Satz oder an die betroffene Codezeile.

Gibt die Signatur den Typ nicht her, nennt das Tag ihn.

### Herkunft

`@author` und `@since <version>` stehen genau einmal pro Datei, an deren oberster Einheit: im Datei-Header, wenn es einen gibt, sonst am Doc-Block der namensgebenden Top-Level-Einheit. Weitere Einheiten derselben Datei tragen sie nicht.

Jede Datei, die bearbeitet oder neu angelegt wird, bekommt beide Tags, sofern sie noch keine hat. Ist die Datei in diesem Repo neu, lautet der Autor `@author XIMA MEDIA GmbH`. Stammt sie aus dem Upstream von Russ Danner, stehen `@author Russ Danner` und `@author XIMA MEDIA GmbH` untereinander. Wer eine Datei angelegt hat, zeigt der erste Commit (`git log --diff-filter=A`).

Der Wert von `@since` ist die aktuelle Entwicklungsversion aus der Versionsangabe des Projekts, etwa `pom.xml` oder `package.json`, ohne Suffix wie `-SNAPSHOT`. Ist sie nicht zu ermitteln, bleibt das Tag weg und die Lücke wird gemeldet, statt einen Wert zu schätzen.

### Inline-Kommentare

Ein Inline-Kommentar nennt den Grund für eine Zeile, die ohne ihn falsch verstanden wird. Er ist eine Zeile lang, in Ausnahmen zwei. Ein Umsetzungsschritt, den man beim Lesen nicht selbst sieht, steht hier und nicht im Doc-Block.

### Redundanzfreiheit

Eine Information steht an der Stelle, die sie besitzt. Die Definition dokumentiert, was sie selbst entscheidet, samt konkreter Werte, erlaubter Mengen und Algorithmen. Der Aufrufer nennt nur, dass er delegiert, und verweist.

Eine Erklärung wird nicht ausgelagert, sondern gekürzt. Sie steht dort, wo man sie beim Lesen braucht, notfalls auf ihren Kern reduziert. Verwiesen wird nur auf Verantwortung, die tatsächlich eine andere Einheit trägt.

### Pflege

Ein Doc gilt zusammen mit dem Code, den es beschreibt. Ändert sich der Code, wird das Doc mitgeändert.

Bearbeitet werden dabei nur die Docs und Kommentare der Einheiten, an denen gearbeitet wird. Ein bestehendes Doc, das gegen diese Regeln verstößt, wird umgestellt, sobald seine Einheit ohnehin bearbeitet wird oder die Umstellung beauftragt ist.

Wird eine Einheit umbenannt oder verschoben, werden die Verweise darauf im ganzen Projekt nachgezogen, auch in Dateien, die sonst unberührt bleiben. Ein Verweis, der ins Leere zeigt, ist ein Fehler. Verschobene Logik nimmt ihr Doc mit, es wird nicht kopiert.
