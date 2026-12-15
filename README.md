# Crafter Workflow Plugin for CrafterCMS

Kanban workflow board inside CrafterCMS Studio, backed by MariaDB.

## Screenshots

### Workflow

**Kanban board** — authors open a workflow from the Tools panel and drag packages between steps:

![Editorial Workflow kanban board in CrafterCMS Studio](./docs/images/workflow-kanban-board.png)

**Flow editor** — admins configure steps, transitions, and publish actions in Project Tools:

![Workflow flow diagram editor](./docs/images/workflow-flow-editor.png)

### Collaboration widgets

**Content comments** — discuss the page or component open in preview; supports `@mentions`:

![Content comments panel in CrafterCMS Studio](./docs/images/content-comments-panel.png)

**Notifications** — in-app inbox for mentions; optional immediate email:

![Notifications panel in CrafterCMS Studio](./docs/images/notifications-panel.png)

## CrafterCMS 4.7 Compatibility

This plugin is built for CrafterCMS `4.7` and uses the `@craftercms/studio-ui` 5.x SDK.

## Design documentation

The **`crafter-workflow`** plugin (MariaDB schema, Groovy services, Studio UI) is documented in [docs/README.md](./docs/README.md).

Implemented features include kanban workflows, comments, in-app notifications, audit log, and Project Tools administration. See [docs/FUNCTIONAL_SPEC.md](./docs/FUNCTIONAL_SPEC.md) for the full capability list.

### Workflow flow editor

In **Project Tools → Crafter Workflow → Workflows → Edit workflow**, admins use a **React Flow** diagram to:

- Drag steps into a custom layout (saved as `flowLayout` in the workflow JSON)
- Connect steps with **Move** arrows that define which columns accept package drags on the board (`transitionStepIds`)
- Configure step publish actions (dashed action edges) separately from manual moves
- Zoom and pan the canvas (saved as `flowViewport`)

The kanban board enforces `transitionStepIds` when authors drag packages between columns. See [docs/WORKFLOW_DEFINITIONS.md](./docs/WORKFLOW_DEFINITIONS.md#workflow-flow-editor) for JSON fields and behavior.

## Build

The frontend is a separate npm project under `src/`. Node and npm run in the `webtools` container from
`docker-compose.yml`, whose working directory is `src/`, not on the host:

```bash
docker compose run --rm webtools npm ci
docker compose run --rm webtools npm run build
```

`build` runs Vite twice and writes `index.js`, `app.js` and `react-flow.css` straight into
`authoring/static-assets/plugins/org/rd/plugin/crafterwf/apps/crafterwf/`.

The Groovy classes are compiled and tested with Gradle on the host, against the Studio libraries from the Artifactory:

```bash
./gradlew test
```

## Development

`update.sh` brings a change into a running Crafter without reinstalling the plugin: it copies the tier into the
site's `config/studio`, commits it in the site repository and reloads Studio's Groovy engine. For that the plugin
has to sit two levels below a CrafterCMS site, e.g. under `<site>/plugins/` or `<site>/sources/`.

`update.sh` and `./gradlew integrationTest` read their settings from a `.env` in the plugin root: `update.sh` needs
`CRAFTER_BASE_URL` and `CRAFTER_SITE_ID`, the integration specs also `CRAFTER_API_TOKEN`. A variable already set in
the environment wins over the file.

```bash
cp .env.example .env    # then fill in the values, the file is git-ignored
docker compose run --rm webtools npm run build
./update.sh
```

## Installation

Install the plugin via Studio's Plugin Management UI under **Site Tools → Plugin Management**, or use:

```bash
./scripts/install-plugin.sh [siteId] [studioUrl]
```

After install:

1. Grant the Studio DB user access to the `crafter-workflow` schema if needed (`./scripts/grant-workflow-schema.sh`).
2. Open **Project Tools → Crafter Workflow** and install the schema from the General tab.
3. Open the **Workflow** sidebar widget to use the board.

Optional widget configuration — pin a specific workflow by id (legacy config key `boardId` is still accepted as an alias for `workflowId`):

```xml
<widget id="org.rd.plugin.crafterwf.openBoardButton">
    <plugin
        id="org.rd.plugin.crafterwf"
        site="{site}"
        type="apps"
        name="crafterwf"
        file="index.js"
    />
    <configuration>
        <title>Editorial Workflow</title>
        <icon id="@mui/icons-material/AccountTreeOutlined"/>
        <workflowId>editorial</workflowId>
    </configuration>
</widget>
```

See [docs/DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md) and [docs/WORKFLOW_DEFINITIONS.md](./docs/WORKFLOW_DEFINITIONS.md) for database (schema **V019**) and workflow setup.

### Recycle bin

Soft-delete sandbox content to `/recyclebin/{uuid}/…` with restore and collision confirmation. Requires **Write** permission on `/recyclebin`. See [docs/RECYCLE_BIN.md](./docs/RECYCLE_BIN.md).

## API testing

Unit tests without a running Studio:

```bash
docker compose run --rm webtools npm test               # Vitest, src/test/
docker compose run --rm webtools npm run test:legacy    # legacy tsx scripts next to the sources, or ./scripts/run-unit-tests.sh
./gradlew test                                          # Spock, test/unit/
```

Integration specs against the running Crafter (`test/integration/`, one spec per REST area, reads the plugin's `.env`,
see Development):

```bash
./gradlew integrationTest                                       # all specs
./gradlew integrationTest --tests '*WorkflowPackageApiSpec'     # a single spec
```

The specs create their own workflow, packages, comments and notifications in the site, all prefixed with
`cwf-it-<timestamp>`, and remove them afterwards. They do not change site content. They mark all notifications of the
token's user as read and restore the user's notification preferences. Run them against a local development site only.
