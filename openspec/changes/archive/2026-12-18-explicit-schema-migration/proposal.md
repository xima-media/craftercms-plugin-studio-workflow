## Why

`WorkflowContext.create` migriert das Schema vor jedem Request. Jeder Aufruf eines Endpunkts kostet damit eine Reihe
von Abfragen auf `information_schema`, obwohl sich das Schema nur ändert, wenn eine neue Plugin-Version eine Migration
mitbringt. Daraus folgen drei Fehler:

- `admin/schema/status` migriert, bevor es den Status meldet, und kann ein fehlendes oder veraltetes Schema deshalb nie
  anzeigen.
- Jeder beliebige Endpunkt legt das Schema still an, auch ein Widget, das ein Redakteur öffnet. Der Schritt „Schema
  installieren“ in Project Tools wird damit ausgehebelt.
- Fehlt der Grant für den Datenbankbenutzer, versucht jeder Request die Migration erneut und wartet bis zu 50 Sekunden
  auf den Migrations-Lock. Die README warnt davor, statt es zu verhindern.

Wann migriert wird, entscheidet künftig ein Administrator in Project Tools, in der Entwicklung erledigt das `update.sh`.
Wie eine Installation über den Marketplace abläuft, ist noch offen. Der händische Weg funktioniert unabhängig davon.
Bis migriert ist, verweigert das Plugin den Dienst mit einem eindeutigen Fehler, statt an beliebigen SQL-Stellen zu
scheitern oder mit einem veralteten Schema falsch zu rechnen.

## What Changes

- Kein Endpunkt außer `admin/schema/install` legt das Schema an oder migriert es. `WorkflowContext.create` migriert
  nicht mehr.
- `WorkflowContext.create` prüft beim ersten Request, ob das Schema aktuell ist, und merkt sich ein positives Ergebnis.
  Ist es nicht aktuell, scheitert jeder Request, der Daten des Plugins liest oder ändert, mit 503 `SCHEMA_NOT_READY`,
  ohne SQL der Fachlogik auszuführen. Nur die beiden Schema-Endpunkte sind ausgenommen.
- Der Antwort- und Fehlervertrag bekommt die Fehlerart 503 für einen vorübergehend nicht verfügbaren Dienst.
- `admin/schema/status` meldet den Stand, ohne etwas zu ändern: ob das Schema installiert ist, ob es aktuell ist,
  installierte und erwartete Version.
- **BREAKING** `admin/schema/install` wird zu POST und folgt dem Vertrag. Ein fehlender Grant und ein belegter
  Migrations-Lock kommen als eigene Fehlercodes. Die Felder `error`, `remedialAction` und `detail` in `result` entfallen.
- **BREAKING** `admin/schema/status` folgt dem Vertrag. Ein Fehler beim Lesen des Status kommt als 500.
- `workflow-bypass/check` folgt dem Vertrag, damit der Bypass-Guard `SCHEMA_NOT_READY` erkennt. Die Parameter-Aliase
  `contentPath` und `paths` entfallen, es gilt nur `contentPaths`. Eine unbekannte `action` kommt als 400
  `INVALID_PARAMETER` statt als 500.
- Der Bypass-Guard blockiert die Studio-Aktion bei `SCHEMA_NOT_READY` mit einem Hinweis. Bei anderen Fehlern lässt er
  sie weiterhin durch.
- Das Board zeigt bei `SCHEMA_NOT_READY` den Hinweis, dass ein Administrator das Schema in Project Tools installieren
  oder aktualisieren muss.
- Project Tools → General zeigt drei Zustände: nicht installiert, Update nötig und aktuell. Installieren und
  Aktualisieren laufen über denselben Dialog. Die Tabs Workflows und Audit sind nur bei aktuellem Schema bedienbar.
- `update.sh` ruft nach dem Reload der Groovy-Engine `admin/schema/install` auf, sofern `CRAFTER_API_TOKEN` gesetzt ist.

## Capabilities

### New Capabilities

- `schema-installation`: Wann und durch wen das Datenbankschema des Plugins angelegt und migriert wird, wie sein
  Stand gemeldet wird und wie sich das Plugin verhält, solange es fehlt oder veraltet ist.

### Modified Capabilities

- `rest-endpoints`: Fehlerart 503. `admin/schema/status`, `admin/schema/install` und `workflow-bypass/check` folgen
  dem Vertrag, mit drei neuen Fehlercodes.
- `workflow-bypass-guard`: Verhalten bei nicht aktuellem Schema.

## Impact

- Groovy: `WorkflowContext` (`create` prüft statt zu migrieren, neue Fabrik für die Schema-Endpunkte), `WorkflowDb`
  (`migrate` und `installSchema` werden eins, neue Prüfung), `SchemaMigrator` (Merker, `getStatus`, Fehler bei
  belegtem Lock), `WorkflowAdminService` (`schemaInstallFailure` entfällt), `ApiErrorCode`, neu
  `rest/ServiceUnavailableException`.
- REST: `admin/schema/status.get.groovy`, `admin/schema/install.get.groovy` wird zu `install.post.groovy`,
  `workflow-bypass/check.get.groovy`. `WorkflowBypassService` meldet eine unbekannte Aktion als `INVALID_PARAMETER`.
- Frontend: `adminApi.ts`, `bypassApi.ts`, `GeneralTab.tsx`, `SchemaInstallDialog.tsx`,
  `ProjectToolsConfiguration.tsx`, `WorkflowBypassGuard.tsx`, `WorkflowBypassDialog.tsx`, `pluginErrorMessages.ts`,
  `de.json`. `Board.tsx` zeigt den Hinweis über seinen bestehenden Fehlerweg.
- `update.sh`, `.env.example`, Plugin-`CLAUDE.md` (Tabelle der Exceptions, Update, Tokens), `README.md`.
- Tests: `SchemaApiSpec`, `WorkflowBypassApiSpec`, `RestEndpointSpec`, neue Unit-Specs zu `WorkflowAdminService`
  und zur Schema-Prüfung, `adminApi.test.ts`, `pluginErrorMessages.test.ts`, neuer Test zu `bypassApi.ts`.
- Docs: `docs/API_CONTRACT.md`, `docs/DATABASE_SCHEMA.md`, `docs/README.md` (nennt noch V019),
  `docs/ARCHITECTURE_DIAGRAM.md`, Doku zum Bypass-Guard.
- Toolbar-Badges und Panels reagieren auf `SCHEMA_NOT_READY` erst, wenn ihre Endpunkte dem Vertrag folgen. Bis dahin
  bekommen sie wie heute Studios allgemeinen 500.
- Die Content-Lifecycle-Bridge legt bei nicht aktuellem Schema kein Paket an und loggt eine Warnung.
