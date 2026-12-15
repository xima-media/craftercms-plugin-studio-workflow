# Design

## Context

`update.sh` transportiert aus `authoring/` nur `content-types`, `scripts` und `static-assets`. Alles andere im Tier sind Vorlagen für eine Installation, die bisher nur `install-plugin.sh` verteilt hat. `install-plugin.sh` und die Datenbank-Skripte setzen feste Pfade unter `/home/russdanner/...` voraus. Die Schema-Migration läuft vollständig über `SchemaMigrator.groovy`, die DDL steht dort inline. Motivation und Umfang stehen in `proposal.md`.

Nach der Entfernung gibt es an drei Stellen Text, der heute auf die Skripte zeigt und künftig ohne sie auskommen muss: der Hilfetext der Schema-Installation in Project Tools, die Installationshinweise im `README.md` und die Anleitungen unter `docs/`.

## Goals / Non-Goals

**Goals:**

- Nach dem Change verweist keine Datei des Plugins mehr auf den Ordner `scripts/` im Plugin-Root, `authoring/config/` oder `authoring/scripts/sql/`.
- Die Docs beschreiben die Schritte, die bisher ein Skript erledigt hat, so weit sie gebraucht werden, ohne neue Werkzeuge einzuführen.

**Non-Goals:**

- Kein neues Installationsskript.
- Keine vollständige Installationsanleitung im `README.md`. Die kommt später als eigene Arbeit.
- Keine Änderung an `authoring/default-site/` außer dem Doc-Kommentar von `CommonLifecycleApi.groovy`. Die Lifecycle-Groovy und ihre Whitelist bleiben, weil sie weiterhin von Hand in Studios `default-site` kopiert werden.
- Kein Bereinigen der Docs über die Verweise auf die entfernten Dateien hinaus.

## Decisions

### Hilfetext der Schema-Installation ohne Datei- oder Pfadangabe

`WorkflowAdminService.schemaInstallFailure` liefert bei verweigertem Zugriff in `remedialAction` einen Text, der sagt, dass der Datenbankzugriff für das Plugin nicht eingerichtet ist und die Installationsdokumentation zu konsultieren ist. Er nennt weder ein Skript noch einen Pfad im Plugin-Repo, weil ein Redakteur im Studio keinen Zugriff darauf hat und sich Dateinamen ändern. `error` und der Zweig für andere Fehler (`Check Studio logs …`) bleiben unverändert.

### Grant als SQL in `docs/DATABASE_SCHEMA.md`

Der Abschnitt „Database privileges“ ersetzt den Skriptaufruf durch die SQL-Anweisungen, die das Skript abgesetzt hat: `CREATE DATABASE IF NOT EXISTS` mit `utf8mb4` und `GRANT ALL PRIVILEGES` für den Studio-Datenbankbenutzer, je Account des Benutzers (üblicherweise `localhost` und `%`). Wie man sich als administrativer Benutzer mit der Datenbank verbindet, hängt von der Umgebung ab und wird dort nicht beschrieben. Das `README.md` verweist für den Grant auf diesen Abschnitt.

### `docs/GROOVY_SANDBOX.md` ohne Whitelist-Fragment

Der Abschnitt zur aktiven Site-Whitelist verliert den `cat`-Befehl und den Verweis auf `install-plugin.sh`. Er hält fest, dass das Plugin kein Fragment für die Site-Whitelist mitliefert und die benötigten Einträge bei aktiver Whitelist selbst gepflegt werden müssen. Der Abschnitt „Redeploy“ entfällt. Er gehört nicht zur Sandbox, und wie ein Plugin aktualisiert wird, beschreibt künftig die Installationsanleitung.

### `update.sh` nur in der Plugin-`CLAUDE.md`

`update.sh` ist ein Werkzeug der Entwicklungsumgebung, kein offizieller Weg, das Plugin zu installieren oder zu aktualisieren. Es steht deshalb nicht in den Docs für Nutzer des Plugins. Im `README.md` bleiben Build und Tests, der Abschnitt „Development“ erklärt die `.env` nur noch für `./gradlew integrationTest` und verliert `update.sh` samt Beispielablauf. Der Ablauf mit `update.sh` steht weiterhin in der Plugin-`CLAUDE.md`. `.env.example` und `build.gradle` nennen `update.sh` in Kommentaren und bleiben so, weil sie selbst Entwicklungsdateien sind.

### `docs/WORKFLOW_DEFINITIONS.md`

Der Absatz zur mitgelieferten Beispieldefinition entfällt. An seine Stelle tritt der Hinweis, dass „New Workflow“ in Project Tools eine Definition mit den Steps aus `WorkflowDefinitionService.defaultSteps()` anlegt. Die Beschreibung der Runtime-Verdrahtung sagt, dass `CommonLifecycleApi.groovy` und `CrafterwfWorkflowLifecycleBridge.groovy` von Hand nach `default-site/scripts/libs/` kopiert werden, statt sie `install-plugin.sh` zuzuschreiben. Beispiel-IDs wie `editorial` in JSON-Beispielen bleiben, sie stehen für eine beliebige Definition.

### Plugin-`CLAUDE.md`

Die Zeile „SQL-Migrationen“ nennt nur noch `db/SchemaMigrator.groovy`. Die Tabelle der Zweige, die beim Update liegen bleiben, verliert die beiden Zeilen zu `authoring/config/` und behält `authoring/default-site/`. Im Abschnitt „Änderung ins laufende Crafter bringen“ entfallen die Hinweise auf `scripts/*.sh` und `install-plugin.sh`. Für das Schema bleibt der Weg über Project Tools → Crafter Workflow, für den Grant der Verweis auf `docs/DATABASE_SCHEMA.md`.

### Header von `CommonLifecycleApi.groovy`

Die Datei wird bearbeitet und bekommt nach den Doc-Regeln der Plugin-`CLAUDE.md` `@author` und `@since 1.0.0`, sofern sie keine hat. Die Autorenschaft wird über `git log --diff-filter=A` ermittelt. Der Copyright-Block von Crafter bleibt.

## Risks / Trade-offs

- [Neue Installationen ohne automatischen Weg] → Der Weg über das Skript funktionierte schon vorher nur in der Umgebung des Upstream-Entwicklers. Die nötigen Schritte stehen in `docs/DATABASE_SCHEMA.md`, `docs/WORKFLOW_DEFINITIONS.md` und `docs/GROOVY_SANDBOX.md`.
- [Sites mit aktiver Site-Whitelist] → Das veraltete Fragment hätte dort ohnehin nicht zuverlässig gereicht. Die Docs sagen, dass die Einträge selbst gepflegt werden.
- [Verwaiste Verweise] → `grep -rnE "scripts/(install|grant|drop|fix|patch|coderabbit|lib/)|install-plugin|studio-token|authoring/config|scripts/sql|crafterwf-plugin-whitelist|crafterwf-workflow-lifecycle|editorial\.workflow"` über das Plugin ohne `openspec/changes/archive/`, `node_modules/` und den Build-Output. Treffer darf es danach nicht mehr geben.

## Migration Plan

Für laufende Installationen ändert sich nichts außer dem Hilfetext. Nach `update.sh` ist er aktiv. Bestehende Workflow-Definitionen in den Sites bleiben unberührt, weil keine davon aus `authoring/config/` gelesen wird.
