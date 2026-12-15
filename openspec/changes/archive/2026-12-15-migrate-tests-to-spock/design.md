# Design

## Context

Motivation und Umfang siehe `proposal.md`. Ausgangslage für das Wie:

- `build.gradle` kennt die Source-Sets `test` (`test/unit/`) und `integrationTest` (`test/integration/`). `integrationTest` erbt die Test-Abhängigkeiten, aber nicht die Klassen aus `authoring/scripts/classes`. Es lädt die `.env` des Plugins als Umgebung, `CRAFTER_BASE_URL`, `CRAFTER_SITE_ID` und `CRAFTER_API_TOKEN` stehen also bereit.
- Spock 2.5 ist eingerichtet, Byte Buddy und Objenesis liegen auf dem Test-Classpath. Klassen lassen sich damit mocken, ohne ihren Konstruktor aufzurufen.
- Die REST-Scripts antworten in `{ "response": …, "result": … }`. Mutationen laufen über `*.get.groovy` mit Query-Parametern, nur `admin/workflow/save` und `notification/preferences/save` haben ein `*.post.groovy` mit JSON-Body.
- Die Services bekommen ihre Abhängigkeiten über den Konstruktor (`WorkflowContext`). Der Zugriff auf Studio läuft über `applicationContext` und `WorkflowBeanLookup`.
- Die curl-Suite prüft einige Fälle nur indirekt über die API, deren Logik in einer Klasse ohne Crafter-Abhängigkeit sitzt: die Datumsformate in `RestParams.optionalDateTime`, die Guard-Regel in `WorkflowBypassService`, die Normalisierung von `actionType` in `StepActionType` und `WorkflowDefinitionSupport`.

## Goals / Non-Goals

**Goals:**

- Jeder Prüffall der curl-Suite hat nach dem Change ein Gegenstück in Spock, die Zuordnung steht unten.
- Logik, die ohne Crafter läuft, wird im Unit-Test über ihre Varianten geprüft, der Integrationstest prüft nur noch den Durchstich.
- Die Integration-Specs sind voneinander unabhängig und einzeln lauffähig (`--tests`).

**Non-Goals:**

- Keine Änderung am Produktivcode. Fällt beim Schreiben eines Tests ein Fehler auf, wird er gemeldet und nicht im Rahmen dieses Changes behoben. Der Test wird dann mit `@PendingFeature` markiert und der Fehler im Chat genannt.
- Keine Tests für den Recycle Bin, er gehört nicht zu Version 1.
- Kein Test, der Inhalt der Site verändert oder publiziert. Der echte Publish einer Schritt-Aktion wird nicht gegen Crafter geprüft.
- Unit-Tests mit Mocks nur für `WorkflowBypassService` und `WorkflowStepActionService`. Die Validierungen der übrigen Services prüft, soweit überhaupt, der Integrationstest über die API. Klassen, die im Kern Studio-Beans oder SQL ansprechen, bekommen keine Unit-Tests.
- Keine Überführung der tsx-Testskripte nach Vitest.
- Keine Coverage-Messung und kein Coverage-Ziel.

## Decisions

### Paketstruktur der Specs

Die Specs liegen im Paket der getesteten Klasse, also unter `test/unit/plugins/org/rd/plugin/crafterwf/<util|model|service>/` als `<Klasse>Spec.groovy`. Die Integration-Specs liegen unter `test/integration/plugins/org/rd/plugin/crafterwf/api/`, eine Spec je REST-Bereich (`SchemaApiSpec`, `AdminWorkflowApiSpec`, `WorkflowBoardApiSpec`, `WorkflowPackageApiSpec`, `CommentApiSpec`, `NotificationApiSpec`, `AuditApiSpec`, `WorkflowBypassApiSpec`). Gleiches Paket wie die Klasse erlaubt Groovy-Zugriff ohne Umwege und hält den Bezug sichtbar. Ein Spec je REST-Ordner folgt der Struktur unter `authoring/scripts/rest/`, wo man den Test zuerst sucht.

### HTTP-Client und Fixtures für die Integration

Ein kleiner Client `StudioApi` im Integration-Source-Set kapselt `java.net.http.HttpClient`, setzt den Bearer-Header, hängt `siteId` an, entpackt `result` aus der Antwort und liefert Status und Body als einfaches Objekt. Er bietet `get(endpoint, params)` und `postJson(endpoint, body)`. Mutationen über `*.get.groovy` laufen wie bisher als GET, der Name der Methode sagt nichts über die Semantik.

Eine Klasse `TestFixtures` legt die Daten an, die mehrere Specs brauchen, und räumt sie ab: temporärer Workflow mit festgelegten Schritten über `admin/workflow/create` und `admin/workflow/save`, Paket, Kommentar, Benachrichtigung. Jede Spec ruft sie in `setupSpec` auf und räumt in `cleanupSpec` ab. Alle Namen tragen das Präfix `cwf-it-<runId>`, damit Reste eines abgebrochenen Laufs erkennbar bleiben. Das Präfix ist kurz, weil Workflow- und Schritt-IDs daraus entstehen und in die `CHAR(36)`-Spalten des Schemas passen müssen. Der Zähler für eindeutige IDs gilt für den ganzen Lauf, weil Schritt-IDs siteweit eindeutig sein müssen.

JDK-Client und `groovy-json` statt einer HTTP-Bibliothek: beides ist schon auf dem Classpath, eine neue Abhängigkeit müsste aus dem Artifactory kommen und gepflegt werden.

Fehlt `CRAFTER_API_TOKEN` oder ist Crafter nicht erreichbar, scheitert jede Spec in `setupSpec` mit derselben klaren Meldung, statt dass jeder Fall einzeln mit einem unverständlichen HTTP-Fehler scheitert.

### Eigener Workflow statt Site-Workflow

Jede Spec, die einen Workflow braucht, legt einen an. Die Schrittfolge bestimmt die Spec selbst, etwa „zwei Schritte ohne Aktion“ für Move und Renumbering oder „ein Schritt mit `publish_live`“ für den Guard. Die curl-Suite hing an `editorial`, einem Workflow aus der Upstream-Umgebung, und an der Annahme, dass dessen zweiter Schritt ein normaler Schritt ist. Mit eigenem Workflow sind die Vorbedingungen Teil des Tests.

Schritt-IDs werden pro Lauf eindeutig gesetzt, weil `workflow-package/create` den Schritt über alle Workflows der Site hinweg sucht.

Der Guard-Workflow mit `publish_live`-Schritt löst beim Anlegen eines Pakets die Schritt-Aktion aus. Sie scheitert mangels Inhalt, das Paket bleibt stehen, publiziert wird nichts. Erst danach wird Inhalt angehängt. So hat es die curl-Suite schon gemacht.

### Inhalt nur als Referenz

Attach, Bypass-Check und Kommentar auf Inhalt brauchen einen Pfad, der in der Site existiert. Sie nutzen wie bisher `/site/website/index.xml`, als Konstante in `TestFixtures`. Keiner dieser Fälle verändert den Inhalt, sie schreiben nur in die Tabellen des Plugins.

### Reihenfolge innerhalb einer Spec

Die Fälle einer Spec sind voneinander unabhängig und bekommen ihre Daten aus `setupSpec` oder `setup`. `@Stepwise` wird nur eingesetzt, wenn eine Spec einen Ablauf prüft, dessen Schritte aufeinander aufbauen.

### Zuordnung der curl-Fälle

| curl-Suite | Fall | Ziel | Umgesetzt |
|---|---|---|---|
| `00-auth` | `schema/status` hat `installed`, `/users/me` liefert Identität | Integration `SchemaApiSpec`, Erreichbarkeit als Vorbedingung in `StudioApi` | ja |
| `10-read-admin` | `schema/status`, `workflow/list`, `workflow/get`, `publishing/targets` | Integration `AdminWorkflowApiSpec`, `SchemaApiSpec` | ja |
| `11-read-workflow` | Board mit und ohne `workflowId`, `packages-by-content`, `get`, `details`, `createdByUsername` | Integration `WorkflowBoardApiSpec`, `WorkflowPackageApiSpec` | ja |
| `12-read-…` | `comment/list` für Inhalt und Paket, `notification/list`, `unread-count` | Integration `CommentApiSpec`, `NotificationApiSpec` | ja |
| `12-read-…` | `audit/list` mit `from` als UTC, Offset und ohne Zone gleich | Unit `RestParamsSpec` (Formate), Integration `AuditApiSpec` (ein Offset-Fall gegen UTC, ferne Zukunft liefert 0, `tomorrow` abgelehnt) | ja |
| `20-mutations-…` | `update-title`, `update-description`, `attach-content`, `remove-attachment`, `move` | Integration `WorkflowPackageApiSpec` | ja |
| `20-mutations-…` | `update-due-on` mit vier Formaten, ungültiger Wert abgelehnt und ohne Wirkung | Unit `RestParamsSpec` (alle Formate), Integration `WorkflowPackageApiSpec` (Offset-Fall zurückgelesen als UTC, ungültiger Wert lässt `dueOn` unverändert) | ja |
| `20-mutations-…` | Renumbering auf lückenlose 1000er-Folge | Integration `WorkflowPackageApiSpec`, die Logik sitzt im SQL des DAO | ja |
| `20-mutations-…` | Guard: `request_publish` auf Publish-Schritt ist Verstoß, `publish` nicht | Unit `WorkflowBypassServiceSpec` (Regel mit Mocks), Integration `WorkflowBypassApiSpec` (Durchstich) | ja |
| `21-mutations-comments` | resolve, reopen, archive, restore, Kommentar auf Inhalt | Integration `CommentApiSpec` | ja |
| `23-mutations-notifications` | mark-read einzeln und alle, resolve, archive, Preferences lesen und speichern | Integration `NotificationApiSpec` | ja |
| `24-mutations-admin` | Workflow anlegen, speichern mit `actionType`, löschen, Schema-Install | Unit `StepActionTypeSpec`, `WorkflowDefinitionSupportSpec` (Normalisierung), Integration `AdminWorkflowApiSpec`, `SchemaApiSpec` | ja |
| `25-mutations-…` | `publishing/targets` hat `live` | Integration `AdminWorkflowApiSpec` | ja |
| `25-mutations-…` | Move in Aktionsschritt (opt-in, echter Publish) | Unit `WorkflowStepActionServiceSpec` | ja |
| `30-cleanup` | Archivieren, Workflow löschen | `cleanupSpec` in jeder Spec über `TestFixtures` | ja |
| `90-negative` | Board ohne `siteId`, `get` mit unbekannter ID | Integration `WorkflowBoardApiSpec`, `WorkflowPackageApiSpec` | ja |

### Zusätzliche Abdeckung

Unit, ohne Crafter:

- `RestParams`: alle Lese- und Parse-Methoden samt Fehlermeldung mit Parametername.
- `PathPatternMatcher`, `PathRegexMatcher`: `*`, `**`, `/*`, Präfix, ungültige Regex.
- `MentionParser`: Mentions, E-Mail-Adressen, Duplikate, Längengrenze.
- `AttachmentDisplayName`, `StepActionType`, `AuditTargetType`, `StepRuleJson`, `EventListenerJson`, `WorkflowDefinitionSupport`, `ContentTypeSupport.isUnknownPlaceholder` und die Pfad-Ableitung, soweit statisch erreichbar.
- `WorkflowBypassService` (Guard, Deduplizierung je Paket, unbekannte Aktion) und `WorkflowStepActionService` (Aktionsauswahl, Zurücksetzen bei Fehler, Archiv-Aktion), beide mit gemockten Abhängigkeiten und nur auf die Entscheidungen, die der Service selbst trifft.

Integration, bisher ungetestet:

- `notification/preferences/save` als POST mit JSON-Body.
- Workflow löschen mit aktivem Paket wird abgelehnt.
- Move in einen Schritt, dessen Regel ihn blockiert, liefert `moveBlocked` und lässt das Paket stehen.

## Risks / Trade-offs

- [Abgebrochener Lauf hinterlässt Daten in der Site] → Präfix `cwf-it-<runId>` an allen Namen. `cleanupSpec` räumt auch nach fehlgeschlagenen Fällen ab.
- [Audit-Einträge der Tests bleiben im Log] → Hingenommen, das Audit-Log ist append-only und lokal. Die Audit-Specs prüfen relativ zum Stand vor dem Fall, nicht absolute Zahlen.
- [Der `from`-Filter im Audit-Log braucht mehr Einträge als eine Seite] → Die Spec erzeugt die nötigen Einträge selbst über Paket-Mutationen, statt wie die curl-Suite bei zu wenigen Einträgen zu überspringen.
- [Mocks spiegeln die Implementierung] → Die zwei Service-Specs prüfen nur Entscheidungen, die der Service selbst trifft, nicht die Reihenfolge seiner DAO-Aufrufe.
- [Der echte Publish einer Schritt-Aktion ist nicht mehr gegen Crafter geprüft] → Hingenommen. Er war schon in der curl-Suite opt-in. Die Entscheidungslogik deckt `WorkflowStepActionServiceSpec` ab, den Aufruf an Studio prüft der Entwickler im Studio.
- [Die Inhaltsfälle hängen an `/site/website/index.xml`] → Den Pfad hat jede Crafter-Site. Fehlt er, scheitert `attach-content` mit klarer Meldung.
- [Wegfall der curl-Suite nimmt einen Weg ohne Gradle] → Hingenommen. Gradle läuft per Wrapper auf dem Host, eine weitere Voraussetzung entsteht nicht. `jq` und `python3` entfallen als Voraussetzung.

## Migration Plan

Die curl-Suite wird erst gelöscht, wenn alle Integration-Specs gegen das laufende Crafter grün sind und die Zuordnungstabelle abgehakt ist. Ein Rollback ist das Zurückholen von `scripts/tests/` aus der Git-Historie.
