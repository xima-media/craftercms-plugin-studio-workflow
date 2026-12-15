# Proposal

## Why

Die Tests des Groovy-Anteils liegen als selbst gebaute curl-Suite unter `scripts/tests/`: Runner, Asserts, Fixtures und Report in Bash, dazu ein Manifest. Einige Fälle prüfen über die REST-API Logik, die ohne Crafter testbar ist, etwa das Parsen von Datumswerten oder den Bypass-Guard. Seit dem letzten Change gibt es Gradle mit Spock und die getrennten Ordner `test/unit/` und `test/integration/`, beide noch leer. Dieser Change überführt die Suite dorthin und ergänzt gezielt, was ohne großen Aufwand Wert bringt.

## What Changes

- Jeder Prüffall der curl-Suite wird zu einem Spock-Fall. Prüft er Logik, die ohne Crafter läuft, landet er als Unit-Spec in `test/unit/`, sonst als Integration-Spec in `test/integration/`. Ein Fall, der beides berührt, wird geteilt: die Varianten der Logik im Unit-Test, ein Durchstich im Integrationstest.
- Neue Unit-Specs für die reinen Hilfsklassen (`RestParams`, Pfad- und Regex-Matcher, `MentionParser`, `AttachmentDisplayName`, `StepActionType`, `AuditTargetType`, `StepRuleJson`, `EventListenerJson`, `WorkflowDefinitionSupport`, statische Teile von `ContentTypeSupport`) und für zwei Services mit gemockten Abhängigkeiten: `WorkflowBypassService` und `WorkflowStepActionService`.
- Neu in der Integration: `notification/preferences/save` als POST und zwei Fehlerfälle, die eine Regel des Plugins prüfen (Workflow löschen mit aktivem Paket, Move in einen blockierten Schritt).
- Die Integration-Specs arbeiten auf einem eigenen temporären Workflow mit eigenen Paketen. Sie hängen nicht mehr von einem Workflow der Site ab, `WORKFLOW_ID` entfällt. Inhalt der Site wird nicht verändert, inhaltsbezogene Fälle referenzieren nur `/site/website/index.xml`.
- Der Schema-Install läuft bei jedem `./gradlew integrationTest` mit, er ist idempotent. Der echte Publish über eine Schritt-Aktion wird nicht mehr gegen Crafter getestet, die Logik der Schritt-Aktionen prüft der Unit-Test. Die Opt-in-Schalter `RUN_SCHEMA_INSTALL` und `RUN_STEP_ACTION_TEST` entfallen.
- Der Recycle Bin gehört nicht zu Version 1 und bekommt keine Tests.
- **BREAKING** `scripts/tests/` und `scripts/run-api-tests.sh` werden gelöscht. Einziger Weg für API-Tests ist danach `./gradlew integrationTest`.
- `scripts/run-unit-tests.sh` und die tsx-Testskripte des Frontends bleiben unverändert. Ihre Überführung nach Vitest ist ein eigener Change.
- `CLAUDE.md`, `README.md`, `docs/README.md` und `docs/RECYCLE_BIN.md` verweisen nicht mehr auf die curl-Suite.

## Capabilities

### New Capabilities

Keine. Der Change betrifft nur Tests und ihre Werkzeuge, das Verhalten des Plugins bleibt gleich. Die Specs entfallen deshalb (`skip_specs: true`).

### Modified Capabilities

Keine.

## Impact

- **Neu**: Unit-Specs unter `test/unit/plugins/org/rd/plugin/crafterwf/`, Integration-Specs und ihr HTTP-Client samt Fixtures unter `test/integration/plugins/org/rd/plugin/crafterwf/`.
- **Entfällt**: `scripts/tests/` (Runner, `lib/`, `suites/`, `endpoints.manifest.json`, `README.md`) und `scripts/run-api-tests.sh`. `scripts/lib/studio-auth.sh` und `scripts/.studio-token.example` bleiben, `install-plugin.sh` nutzt sie.
- **Build**: `build.gradle` nur, falls die Specs eine Bibliothek brauchen, die noch fehlt. HTTP und JSON kommen aus dem JDK und `groovy-json`.
- **Site**: Die Integrationstests legen temporär einen Workflow, Pakete, Kommentare und Benachrichtigungen an und räumen sie wieder ab. Inhalte der Site bleiben unverändert. Audit-Einträge bleiben, das Audit-Log ist append-only.
- **Doku**: `CLAUDE.md` (Abschnitt „Änderung prüfen“), `README.md` (Abschnitt „API testing“), `docs/README.md`, in `docs/RECYCLE_BIN.md` nur der Verweis auf `scripts/run-api-tests.sh`.
- **Nicht betroffen**: das Groovy unter `authoring/scripts/`, das Frontend unter `src/`, `scripts/run-unit-tests.sh`.
