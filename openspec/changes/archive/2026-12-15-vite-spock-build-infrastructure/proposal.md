# Proposal

## Why

Das Plugin hat keine tragfähige Test-Infrastruktur. Die Frontend-Tests sind eigene tsx-Skripte mit selbst gebauter assert-Funktion, die einzeln in einer Script-Zeile aufgereiht werden. Für das Groovy gibt es gar keine Unit-Tests, nur die curl-Suiten gegen das laufende Studio. Der Frontend-Build läuft über Rollup 3 mit veralteten Plugins in einem Yarn-3-Workspace. Die eingetragenen Abhängigkeiten (React 18, MUI 5, studio-ui 4.3) passen nicht mehr zu dem Studio 4.7, gegen das das Bundle zur Laufzeit läuft. Dieser Change schafft die Infrastruktur: Vite und Vitest für das Frontend, Gradle mit Spock für das Groovy. Die eigentlichen Tests folgen in einem eigenen Change.

## What Changes

- **BREAKING** Der Frontend-Build wechselt von Rollup auf Vite 8. Beide Bundles (`index.js` mit `react-flow.css`, `app.js`) entstehen weiterhin im Bundle-Ordner unter `authoring/static-assets/`, gebaut von einer `vite.config.ts` unter `src/`.
- **BREAKING** Yarn 3 und die Workspaces entfallen. Das Frontend ist ein einzelnes npm-Projekt unter `src/`, mit einer `package.json` und Lockfile. Node und npm laufen weiterhin nur im webtools-Container der `docker-compose.yml`.
- **BREAKING** Die Quellen wandern eine Ebene nach oben: `src/packages/crafterwf-board-components/src/` wird zu `src/crafterwf-widget-bundle/`, `src/packages/crafterwf-app/src/` zu `src/crafterwf-preview-link/`. Die `package.json`, Rollup-Configs, tsconfigs und READMEs der Pakete entfallen, ebenso das Upstream-Sample `src/packages/cra`.
- Alle Abhängigkeiten werden auf den Stand gehoben, den Studio 4.7 zur Laufzeit liefert bzw. auf aktuelle Versionen: React 19.2, MUI 7.3, `@craftercms/studio-ui` 5.0.4, react-redux 9, redux 5, react-router-dom 6, TypeScript 5.9, Prettier 3.
- Die Preview-Link-App wird auf react-router-dom 6 umgestellt (`Routes` statt `Switch`, `element` statt `component`). `BoardCard.tsx` bekommt einen Startwert für `useRef`. Beides verlangt der Versionssprung.
- react-beautiful-dnd bleibt und bekommt per `overrides` React 19 zugewiesen, weil es offiziell nur React bis 18 deklariert.
- Ungenutzte Abhängigkeiten entfallen: `query-string`, `@emotion/css`, `@emotion/react`, `@emotion/styled`, `prop-types`, `npm-run-all`, die Rollup-Pakete.
- Vitest ist eingerichtet und sammelt Tests unter `src/test/` ein. Die sieben bestehenden tsx-Testskripte bleiben unverändert in den Quellen liegen und sind über ein eigenes npm-Script weiter lauffähig, bis der nächste Change sie migriert.
- Neu ist ein Gradle-Build (Wrapper, `build.gradle`, `settings.gradle`), der `authoring/scripts/classes` gegen Studio 4.7.2 kompiliert und Spock-Specs aus `test/unit/` sowie `test/integration/` ausführt. Studio-Klassen und Bibliotheken kommen über das XIMA-Artifactory.
- **BREAKING** `update.sh` (`CRAFTER_BASE_URL`, `CRAFTER_SITE_ID`) und die Integrationstests (zusätzlich `CRAFTER_API_TOKEN`) lesen ihre Werte aus einer `.env` im Plugin-Root (Vorlage `.env.example`, gitignored) statt aus der `.env` der Site. Eine Variable aus der Umgebung gewinnt über die Datei. Damit lassen sich die Integrationstests auch außerhalb dieser Umgebung ausführen. `update.sh` setzt nur noch voraus, dass das Plugin zwei Ebenen unter einer CrafterCMS-Site liegt, der Name des Ordners dazwischen ist frei.
- Zielversion ist das aktuelle CrafterCMS 4.7. Der Descriptor `craftercms-plugin.yaml` nennt unter `crafterCmsVersions` nur noch 4.7 statt 4.0 bis 4.4, die `README.md` ebenso. Ob niedrigere Versionen laufen, wird erst nach Fertigstellung des Plugins geprüft.
- Die Plugin-Version im Descriptor wird von 1.0.12 auf 1.0.0 gesetzt, die Version, unter der das Plugin entwickelt wird.
- `CLAUDE.md`, `README.md`, `docs/` und `scripts/` werden an die neuen Befehle und Pfade angepasst.

## Capabilities

### New Capabilities

Keine. Der Change betrifft nur Build und Werkzeuge, das Verhalten des Plugins bleibt gleich. Die Specs entfallen deshalb (`skip_specs: true`).

### Modified Capabilities

Keine.

## Impact

- **Frontend-Quellen**: Verschiebung beider Quellbäume, `crafterwf-preview-link/components/App.tsx` (Router 6), `crafterwf-widget-bundle/components/BoardCard.tsx` (`useRef`), `crafterwf-widget-bundle/i18n/translations.test.ts` (Pfade nach der Verschiebung).
- **Frontend-Konfiguration neu in `src/`**: `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `prettier.config.js`. Der `working_dir` des webtools-Containers wird `src/`.
- **Gradle-Konfiguration neu im Root**: `build.gradle`, `settings.gradle`, `gradlew`, `gradle/wrapper/`.
- **Entfällt**: `src/package.json`, `src/yarn.lock`, `src/.yarnrc.yml`, `src/.yarn/`, `src/.gitignore`, `src/.prettierignore`, `src/.editorconfig`, `src/node_modules/`, `src/packages/` samt `cra`. Die getrackten Dateien unter `.idea/` werden aus Git genommen, der Ordner ist bereits ignoriert.
- **Testordner neu**: `src/test/` für Vitest, `test/unit/` und `test/integration/` für Spock, zunächst leer.
- **Skripte**: `scripts/run-unit-tests.sh`, `scripts/install-plugin.sh` (Build-Schritt), `update.sh` (`.env` des Plugins).
- **Umgebung**: `.env.example` neu im Root, `/.env` in der `.gitignore`. Bestehende Umgebungen legen eine `.env` an, hier als Symlink auf die `.env` der Site.
- **Doku**: `CLAUDE.md`, `README.md`, `docs/README.md`, `docs/I18N.md`, `scripts/tests/README.md`, `.gitignore`.
- **Descriptor**: `plugin.version` und `crafterCmsVersions` in `craftercms-plugin.yaml`. Der `installation:`-Block bleibt unverändert, ein Neuinstallieren ist für die Funktion nicht nötig. Studio zeigt die neue Version erst nach einer Neuinstallation an.
- **Bundle**: Inhalt und Dateinamen im Bundle-Ordner bleiben gleich, Deep-Links sind nicht betroffen.
- **Nicht betroffen**: die curl-Suiten unter `scripts/tests/`, das Groovy unter `authoring/scripts/`.
