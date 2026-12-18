# Crafter Workflow

[![CrafterCMS 4.7.2](https://img.shields.io/badge/CrafterCMS-4.7.2-blue)](https://github.com/craftersoftware/craftercms/tree/v4.7.2)

> Site plugin for CrafterCMS Studio 4.7 that adds a configurable multi-step approval process. The functional
> documentation is in [docs/README.md](./docs/README.md).

## Installation

Grant database access first, then install the plugin and its schema. Until the schema is installed, the plugin
refuses its service with a hint to Project Tools.

### 1. Grant database access

Studio's database user only has privileges on Studio's own schema. The grant for `crafter-workflow` is needed once
per database, all sites share the schema. Run the commands where the database is reachable, inside the Crafter
container for a container installation:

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

If Studio's database user is not called `crafter`, its name is in `studio.db.user`. Details are in
[docs/DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md#database-privileges).

### 2. Install the plugin

The plugin is not in the Marketplace. Install it from a local directory with the Crafter CLI, after the connection
has been set up with `add-environment`:

```bash
./crafter-cli copy-plugin -e <env> -s <site> --path <path-to-plugin>
```

### 3. Set up the content event listener

Not needed with a CrafterCMS image based on https://github.com/xima-media/craftercms/tree/v4.7.2.3 or later, it
already contains both files.

For saves to trigger the workflow listeners, two Groovy files go into Studio's webapp. `CommonLifecycleApi.groovy`
replaces a file shipped by Crafter and is lost on a Studio update. Run the commands where CrafterCMS is installed:

```sh
export STUDIO_WEBAPP=/opt/crafter/bin/apache-tomcat/webapps/studio
export PLUGIN_PATH=<path-to-plugin>

cp "$PLUGIN_PATH"/authoring/default-site/scripts/libs/CommonLifecycleApi.groovy \
   "$PLUGIN_PATH"/authoring/default-site/scripts/libs/CrafterwfWorkflowLifecycleBridge.groovy \
   "$STUDIO_WEBAPP"/default-site/scripts/libs/

# only if studio.scripting.sandbox.whitelist.enable is true (default: false)
cat "$PLUGIN_PATH"/authoring/default-site/groovy/crafterwf-lifecycle-whitelist.append \
  >> "$STUDIO_WEBAPP"/WEB-INF/classes/crafter/studio/groovy/whitelist
```

Restart Authoring afterwards.

### 4. Install the schema

Project Tools, **Crafter Workflow**, tab General, **Install**. After that the **Workflow** entry in the Tools
panel opens the board.

A plugin update that brings a new schema version needs the same step: the tab then shows **Update required** and
offers **Update**. Until then the board, the bypass guard and the other endpoints refuse their service with a hint
that an administrator has to install or update the schema in Project Tools.

## Development

### Requirements

The frontend toolchain is [Vite+](https://viteplus.dev), called through its global CLI `vp` inside `src/`. Node and
npm are pinned through `devEngines` in `src/package.json`, `vp` downloads the matching versions itself.

Gradle runs through the wrapper `./gradlew` and needs Java 21. It loads Studio's libraries from GitHub Packages,
which requires a GitHub token (classic) with `read:packages`, even for public packages. Put it into
`~/.gradle/gradle.properties`, not into the project:

```properties
gpr.user=<github-user>
gpr.key=<token>
```

Alternatively Gradle reads the environment variables `GITHUB_ACTOR` and `GITHUB_TOKEN`.

`update.sh` and the integration tests need a `.env` in the plugin root:

```bash
cp .env.example .env
```

| Variable                   | Purpose                                                                       |
|----------------------------|-------------------------------------------------------------------------------|
| `CRAFTER_BASE_URL`         | Base URL of Studio, usually `http://localhost:8080` locally                   |
| `CRAFTER_SITE_ID`          | ID of the site the plugin lives in                                            |
| `CRAFTER_API_TOKEN`        | Studio API token of an admin, for the integration tests and the schema update |
| `CRAFTER_API_TOKEN_AUTHOR` | Optional Studio API token of an author without `read_users`, see below        |
| `CRAFTER_CONTAINER_NAME`   | Optional name of the Crafter container, for reading its logs                  |

The integration tests create notifications by mentioning the author of `CRAFTER_API_TOKEN_AUTHOR` and check them
with that token. An author can only create a token with the global permission `manage_access_token`, which Studio
does not grant by default. Without the token the features that act as the author are skipped.

The `.env` is git-ignored and needs LF line endings. With CRLF a `\r` sticks to the token and Tomcat answers with
HTTP 400. A variable set in the environment wins over the file.

### Build targets

The `vp` commands run in `src/`, the `./gradlew` commands in the plugin root.

| Command                     | Purpose                                                             |
|-----------------------------|---------------------------------------------------------------------|
| `vp install`                | install dependencies, once and after every pull                     |
| `vp run build`              | build both frontend bundles                                         |
| `vp check`                  | check formatting, lint and types, `--fix` repairs what it can       |
| `vp test`                   | frontend unit tests (Vitest)                                        |
| `./gradlew test`            | compile the Groovy classes and run the unit specs                   |
| `./gradlew integrationTest` | run the specs against the running Crafter, needs the `.env`         |

The build writes `index.js`, `app.js` and `react-flow.css` to
`authoring/static-assets/plugins/de/xima/craftercms/plugin/crafterwf/apps/crafterwf/`.

The integration tests create their own workflows, packages, comments and notifications with the prefix `cwf-it-`
in the site and remove them afterwards. **Only run them against a local development site.**

### Updating a running Crafter

```bash
(cd src && vp run build)   # only after frontend changes
./update.sh
```

`update.sh` expects the plugin inside the site's repository at `<site>/plugins/<plugin>/`. It copies `authoring/`
into the site, commits it there and reloads Studio's Groovy engine. That covers Groovy classes, REST scripts and a
rebuilt bundle. With `CRAFTER_API_TOKEN` set it then migrates the schema and reports its version, without the token
it skips that step with a hint. It needs `rsync`, `curl` and `git`.

Changes to the `installation:` block of the descriptor need a fresh install as in step 2 of the installation.
`update.sh` does not transport the lifecycle Groovy from step 3 either.

### Project structure

| Folder                    | Content                                                                 |
|---------------------------|-------------------------------------------------------------------------|
| `src/`                    | frontend workspace with one package per bundle, not deployed            |
| `authoring/`              | everything for Studio, ends up in the site under `config/studio/`       |
| `authoring/default-site/` | lifecycle Groovy for Studio's webapp, installed by hand                 |
| `test/unit/`              | Spock specs without a running Crafter                                   |
| `test/integration/`       | Spock specs against the running Crafter, one spec per REST area         |
| `docs/`                   | functional documentation and REST contract                              |
| `craftercms-plugin.yaml`  | descriptor: identity, versions and the wiring in Studio                 |
| `update.sh`               | update into the surrounding site, see above                             |

## Credits

The plugin started as [plugin-studio-workflow](https://github.com/russdanner/plugin-studio-workflow) by Russ Danner
and has been developed independently since. Many thanks to Russ Danner for the foundation.

## License

MIT, see [LICENSE](./LICENSE).
