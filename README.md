# Crafter Workflow

> Site-Plugin für CrafterCMS Studio 4.7, das einen individuell gestaltbaren mehrstufigen Freigabeprozess
> bereitstellt. Die fachliche Doku steht in [docs/README.md](./docs/README.md).

## Hinweise zur Entwicklungsumgebung

Auf dem Host werden nur Docker und Java 21 gebraucht. Node und npm laufen im Container `webtools` aus der
`docker-compose.yml`, Gradle über den Wrapper `./gradlew`. Der Container startet pro Befehl und wird danach
entsorgt, ein laufender Container ist nicht nötig.

Gradle bezieht die Studio-Bibliotheken aus dem XIMA-Artifactory, eingetragen in der
`~/.gradle/init.gradle`. Ohne diesen Eintrag lässt sich nichts kompilieren.

Für `update.sh` und die Integrationstests braucht das Plugin eine `.env` im Plugin-Root:

```bash
cp .env.example .env
```

| Variable            | Wofür                                                           |
|---------------------|-----------------------------------------------------------------|
| `CRAFTER_BASE_URL`  | Basis von Studio, lokal meist `http://localhost:8080`           |
| `CRAFTER_SITE_ID`   | Projekt-ID der Site, in der das Plugin liegt                    |
| `CRAFTER_API_TOKEN` | Studio-API-Token, nur für die Integrationstests                 |

Die `.env` ist gitignored und braucht LF-Zeilenenden. Bei CRLF hängt ein `\r` am Token und Tomcat
antwortet mit HTTP 400. Eine Variable aus der Umgebung gewinnt gegen die Datei.

## Build-Ziele

Nachfolgend sind Build-Ziele zum Erstellen der Artefakte aufgeführt. Die `npm`-Befehle laufen im
Container, also jeweils mit `docker compose run --rm webtools` davor.

| Befehl                      | Zweck des Befehls                                                    |
|-----------------------------|----------------------------------------------------------------------|
| `npm ci`                    | Abhängigkeiten installieren, einmalig und nach jedem Pull            |
| `npm run build`             | beide Frontend-Bundles bauen                                         |
| `npm run typecheck`         | Typen prüfen                                                         |
| `npm test`                  | Frontend-Unit-Tests (Vitest)                                         |
| `npm run format:check`      | Formatierung prüfen, `npm run format` formatiert                     |
| `./gradlew test`            | Groovy kompilieren und die Unit-Specs ausführen, auf dem Host        |
| `./gradlew integrationTest` | Specs gegen das laufende Crafter, auf dem Host, braucht die `.env`   |

Der Build schreibt `index.js`, `app.js` und `react-flow.css` nach
`authoring/static-assets/plugins/de/xima/craftercms/plugin/crafterwf/apps/crafterwf/`.

Die Integrationstests legen eigene Workflows, Pakete, Kommentare und Benachrichtigungen mit dem Präfix
`cwf-it-` in der Site an und räumen sie danach ab. **Nur gegen eine lokale Entwicklungs-Site laufen lassen.**

## Aufbau

| Ordner                    | Inhalt                                                                         |
|---------------------------|--------------------------------------------------------------------------------|
| `src/`                    | Frontend-Projekt mit beiden Bundles und den Vitest-Tests, wird nicht deployt   |
| `authoring/`              | alles für Studio, landet in der Site unter `config/studio/`                    |
| `authoring/default-site/` | Lifecycle-Groovy für Studios Webapp, wird von Hand eingespielt                 |
| `test/unit/`              | Spock-Specs ohne laufendes Crafter                                             |
| `test/integration/`       | Spock-Specs gegen das laufende Crafter, eine Spec je REST-Bereich              |
| `docs/`                   | fachliche Doku und REST-Vertrag                                                |
| `craftercms-plugin.yaml`  | Descriptor: Identität, Versionen und die Verdrahtung im Studio                 |
| `update.sh`               | Update in die umgebende Site, siehe Installationsanleitung                     |

## Installationsanleitung

Die Reihenfolge zählt: erst die Datenbank freigeben, dann das Plugin installieren. Sonst fragen die
Widgets an, bevor das Plugin sein Schema anlegen darf. Die Migration scheitert dann und hinterlässt
eine MariaDB-Sperre, die jede weitere Anfrage 50 Sekunden blockiert, bis Authoring neu startet.

### 1. Datenbank freigeben

Studios Datenbankbenutzer hat nur Rechte auf Studios eigenes Schema. Den Grant für `crafter-workflow`
braucht es einmal pro Datenbank, alle Sites teilen sich das Schema. Die Befehle laufen dort, wo die
Datenbank erreichbar ist, bei einer Container-Installation im Crafter-Container:

```sh
export CRAFTER_HOME=/opt/crafter CRAFTER_BIN_DIR=/opt/crafter/bin
. "$CRAFTER_BIN_DIR"/crafter-setenv.sh >/dev/null 2>&1

MYSQL_PWD="$MARIADB_ROOT_PASSWD" "$MARIADB_HOME"/bin/mariadb \
  -u"$MARIADB_ROOT_USER" -h127.0.0.1 -P"$MARIADB_PORT" <<'SQL'
CREATE DATABASE IF NOT EXISTS `crafter-workflow`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
GRANT ALL PRIVILEGES ON `crafter-workflow`.* TO 'crafter'@'localhost';
GRANT ALL PRIVILEGES ON `crafter-workflow`.* TO 'crafter'@'%';
FLUSH PRIVILEGES;
SQL
```

Heißt der Studio-Benutzer nicht `crafter`, steht der Name in `studio.db.user`. Einzelheiten in
[docs/DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md#database-privileges).

### 2. Plugin installieren

Das Plugin liegt nicht im Marketplace, es wird aus einem lokalen Verzeichnis installiert.

**Mit Extended Plugin Manager:** Projektwerkzeuge (Project Tools), Plugin-Verwaltung (Plugin
Management), Plugin installieren (Install Plugin), **Aus lokalem Verzeichnis installieren** (Install
from Local Directory). Die Liste zeigt jedes Unterverzeichnis des konfigurierten Ordners mit einem
`craftercms-plugin.yaml`. Den Ordner setzt das Zahnrad über `localPluginsPath`.

**Ohne Extended Plugin Manager** mit der Crafter CLI, nachdem die Verbindung per `add-environment`
eingerichtet ist:

```bash
./crafter-cli copy-plugin -e <env> -s <site> --path <pfad-zum-plugin>
```

### 3. Content-Event-Listener einrichten

Nicht nötig bei einem CrafterCMS-Image auf Basis von https://github.com/xima-media/craftercms/tree/v4.7.2.3 oder
höher und in der Umgebung `env-plugin-dev` ab v4.7.2.3, dort sind beide Dateien schon enthalten.

Damit Speichervorgänge die Workflow-Listener auslösen, kommen zwei Groovy-Dateien in Studios Webapp.
`CommonLifecycleApi.groovy` ersetzt dabei eine Datei von Crafter und geht bei einem Studio-Update
verloren. Die Befehle laufen dort, wo CrafterCMS installiert ist:

```sh
export STUDIO_WEBAPP=/opt/crafter/bin/apache-tomcat/webapps/studio
export PLUGIN_PATH=<pfad-zum-plugin>

cp "$PLUGIN_PATH"/authoring/default-site/scripts/libs/CommonLifecycleApi.groovy \
   "$PLUGIN_PATH"/authoring/default-site/scripts/libs/CrafterwfWorkflowLifecycleBridge.groovy \
   "$STUDIO_WEBAPP"/default-site/scripts/libs/

# only if studio.scripting.sandbox.whitelist.enable is true (default: false)
cat "$PLUGIN_PATH"/authoring/default-site/groovy/crafterwf-lifecycle-whitelist.append \
  >> "$STUDIO_WEBAPP"/WEB-INF/classes/crafter/studio/groovy/whitelist
```

Danach Authoring neu starten.

### 4. Schema installieren

Projektwerkzeuge, **Crafter Workflow**, Tab General, Schema installieren. Danach öffnet der Eintrag
**Workflow** im Tools-Panel das Board.

### Update während der Entwicklung

```bash
docker compose run --rm webtools npm run build   # only after frontend changes
./update.sh
```

`update.sh` läuft auf dem Host und erwartet das Plugin unter `<site>/plugins/<plugin>/`. Es kopiert
`authoring/` in die Site, commitet dort und lädt Studios Groovy-Engine neu. Das reicht für Groovy-Klassen,
REST-Scripts und ein neu gebautes Bundle. Es braucht `rsync`, `curl` und `git`.

**Kein Wiring:** Änderungen am `installation:`-Block des Descriptors brauchen eine Neuinstallation
über einen der Wege aus Schritt 2. Die Lifecycle-Groovy aus Schritt 3 transportiert `update.sh` nicht.

## Verweise

| Referenz                     | Link                                                                        |
|------------------------------|-----------------------------------------------------------------------------|
| Confluence-Projektstartseite | https://xima.atlassian.net/wiki/spaces/CrafterCMS/pages/2339438602/Workflow |
| Jira-Epic                    | https://xima.atlassian.net/browse/CRAFTERCMS-220                            |

## Credits

Das Plugin ist aus [plugin-studio-workflow](https://github.com/russdanner/plugin-studio-workflow) von Russ Danner
hervorgegangen und wird seitdem eigenständig weiterentwickelt. Vielen Dank an Russ Danner für die Grundlage.
