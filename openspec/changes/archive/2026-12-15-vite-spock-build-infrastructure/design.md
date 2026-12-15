# Design

## Context

Heute baut je Paket unter `src/packages/` eine `rollup.config.js` ein Bundle nach `dist/`, `dist:deploy` kopiert es über `PLUGIN_DEPLOY_PATH` in den Bundle-Ordner `authoring/static-assets/plugins/org/rd/plugin/crafterwf/apps/crafterwf/`. Studio lädt die Bundles als rohe ES-Module ohne Modul-Loader. React, MUI, react-intl, react-redux, rxjs und studio-ui werden deshalb nicht gebündelt, sondern durch `rollup-plugin-replace-imports-with-vars` auf die Globals unter `craftercms.*` umgeschrieben. Alles andere (react-beautiful-dnd, `@xyflow/react`, react-router-dom, `rxjs/ajax`) wird gebündelt.

Das laufende Studio 4.7.2 liefert React 19.2.4 und MUI 7 aus. Eine Probeinstallation der Zielversionen mit `tsc` und den alten Testskripten in einer Scratch-Kopie hat ergeben: Typfehler gibt es nur in `App.tsx` (Router 6) und `BoardCard.tsx:149` (`useRef`). Die sieben alten Tests laufen grün, sofern `@formatjs/cli` installiert ist und `translations.test.ts` sein Arbeitsverzeichnis findet.

## Goals / Non-Goals

**Goals:**
- Ein Befehl baut beide Bundles direkt in den Bundle-Ordner, Inhalt und Dateinamen bleiben wie heute.
- Vitest und Spock sind lauffähig eingerichtet, auch wenn noch keine Specs existieren.
- Der Typecheck läuft über beide Quellbäume mit einer tsconfig.

**Non-Goals:**
- Neue Tests und die Migration der alten tsx-Tests. Das ist der nächste Change.
- Ersatz von react-beautiful-dnd.
- Strengere TypeScript-Einstellungen. `strictNullChecks` und `noImplicitAny` bleiben aus wie heute.
- Neuformatierung des Codes mit Prettier 3.
- Ein Lint-Werkzeug.

## Decisions

### Zwei Vite-Läufe aus einer Config

`vite.config.ts` wählt den Einstiegspunkt über den Mode: `vite build --mode widget-bundle` baut `index.js` aus `crafterwf-widget-bundle/index.tsx`, `vite build --mode preview-link` baut `app.js` aus `crafterwf-preview-link/index.tsx`. Beide im Library-Mode, Format `es`. Das Script `build` ruft beide nacheinander auf.

Ein einziger Lauf mit zwei Einträgen hätte gemeinsam genutzten Code in einen dritten Chunk ausgelagert, den Studio nicht lädt. Zwei getrennte Configs wären möglich, würden aber die Host-Globals doppelt führen.

### Ausgabe direkt in den Bundle-Ordner

`build.outDir` ist der Bundle-Ordner `../authoring/static-assets/plugins/org/rd/plugin/crafterwf/apps/crafterwf`, relativ zu `src/`. `build.lib.fileName` liefert fest `index.js` bzw. `app.js`. `dist/`, `PLUGIN_DEPLOY_PATH`, `rollup.copy-targets.js` und das Script `dist:deploy` entfallen. Der Lauf `widget-bundle` leert den Ordner (`emptyOutDir: true`), der Lauf `preview-link` danach nicht. Der Lauf `widget-bundle` kopiert außerdem `node_modules/@xyflow/react/dist/style.css` als `react-flow.css` in den Ordner. Danach liegen dort wie heute nur `index.js`, `app.js` und `react-flow.css`.

### Host-Globals über Vites `esmExternalRequirePlugin` und ein eigenes Plugin

`rollup-plugin-replace-imports-with-vars` und `@rollup/plugin-commonjs` entfallen. An ihre Stelle treten zwei Plugins in `vite.config.ts`, unterhalb der eigentlichen Konfiguration in einem markierten Block:

1. `esmExternalRequirePlugin`, das Vite aus Rolldown re-exportiert, bekommt alle Module der Zuordnung unten als `external`. Damit bleiben ihre Import-Statements im Ausgabe-Chunk stehen, und `require`-Aufrufe gebündelter CommonJS-Pakete werden ebenfalls zu Importen. Das braucht der CommonJS-Shim `use-sync-external-store` (über zustand und `@xyflow/react`), der `require('react')` aufruft. Ohne das Plugin ließe Rolldown einen Aufruf von `require` stehen, den es im Browser nicht gibt (Vite-Migration-Guide, „Require Calls For Externalized Modules“). `build.commonjsOptions` hat in Vite 8 keine Wirkung mehr. Die Externals gehören laut Rolldown-Doku in die Option des Plugins und nicht in `rolldownOptions.external`, sonst wandelt es die `require`-Aufrufe nicht um.
2. `importsAsHostGlobals` schreibt im Hook `renderChunk` jedes verbliebene Import-Statement eines Host-Moduls in eine Konstante auf das Global um, mit der Logik von `rollup-plugin-replace-imports-with-vars`: `import A from 'm'` → `const A = D;`, `import { a, b as c } from 'm'` → `const { a, b: c } = G;`, `import A, { a } from 'm'` → beide Zeilen und `import * as N from 'm'` → `const N = G;`. `D` ist die Default-Interop des alten Pakets: `G && Object.prototype.hasOwnProperty.call(G, 'default') ? G.default : G`, weil Studios Globals teils einfache Objekte, teils transpilierte Module mit `default` sind. Ein Import, für den keine Zuordnung greift, bleibt unverändert stehen und fällt in der Verifikation auf.

Der Ausdruck für die Import-Statements muss mit der Ausgabe des Minifiers zurechtkommen, also ohne Leerzeichen um `{`, `}` und `,`. Eine Umbenennung `b as c` im Import wird in der Destrukturierung zu `b: c`.

Zuordnung exakter Modulnamen, die Vereinigung der beiden heutigen Rollup-Listen plus `@mui/material/styles`:

| Modul                                | Global                               |
|--------------------------------------|--------------------------------------|
| `react`                              | `craftercms.libs.React`              |
| `react/jsx-runtime`                  | `craftercms.libs.reactJsxRuntime`    |
| `react-dom`                          | `craftercms.libs.ReactDOM`           |
| `react-dom/client`                   | `craftercms.libs.ReactDOMClient`     |
| `react-intl`                         | `craftercms.libs.ReactIntl`          |
| `react-redux`                        | `craftercms.libs.ReactRedux`         |
| `rxjs`, `rxjs/operators`             | `craftercms.libs.rxjs`               |
| `@reduxjs/toolkit`                   | `craftercms.libs.ReduxToolkit`       |
| `@emotion/css/create-instance`       | `craftercms.libs.createEmotion`      |
| `@mui/material`, `@mui/material/utils`, `@mui/material/styles` | `craftercms.libs.MaterialUI` |
| `@craftercms/studio-ui`, `@craftercms/studio-ui/components` | `craftercms.components` |

`@mui/material/styles` ist neu: `useTheme`, `styled` und `ThemeProvider` liegen auf der obersten Ebene von `craftercms.libs.MaterialUI`. Ohne den Eintrag würde das Muster unten daraus `craftercms.libs.MaterialUI.styles` machen, das es nicht gibt.

Zuordnung über Muster, unverändert aus den Rollup-Configs:

| Muster                                                       | Global                                                   |
|--------------------------------------------------------------|----------------------------------------------------------|
| `@craftercms/studio-ui/(components\|icons\|utils\|services)/(.+)` | `craftercms.<gruppe 1>.<letztes Pfadsegment von gruppe 2>` |
| `@mui/material/(.+)`                                         | `craftercms.libs.MaterialUI.<gruppe 1>`                  |
| `@mui/icons-material/(.+(Rounded\|Outlined))$`               | `craftercms.utils.constants.components.get('<ganzer Modulname>')` |

Exakte Namen werden vor den Mustern geprüft. Externe Module, deren Importe ungenutzt bleiben, entfernt Tree-Shaking über `treeshake.moduleSideEffects: 'no-external'`, sonst bliebe ein nackter Import stehen, den Studio nicht auflösen kann. Das entspricht dem heutigen `moduleSideEffects: (id, external) => !external`.

Der Abschnitt mit Zuordnung und Plugin bekommt in `vite.config.ts` einen Block-Kommentar: Studio lädt die Bundles ohne Modul-Loader, und eine falsche Zuordnung bricht nicht den Build, sondern erst das Widget im Browser.

### Umgebungsvariablen im Bundle

`define` ersetzt `process.env.NODE_ENV` durch `"production"`. `import.meta.env` ersetzt Vite im Library-Mode selbst, auch in Abhängigkeiten wie zustand (über `@xyflow/react`) und den gebündelten studio-ui-Teilen. Ob danach im Bundle weder `process.env` noch `import.meta.env` stehen, wird in der Verifikation geprüft. Steht dort noch etwas, kommt es in `define`.

Minifiziert wird mit Vites Standard statt terser.

### npm im Container, ein Frontend-Projekt unter src

Alle Pakete stehen als `devDependencies` in einer `package.json` unter `src/`. Das Frontend bleibt damit ein abgeschlossenes Projekt neben dem Gradle-Build im Root, und jedes Build-System hat seine Tests bei sich. Sie werden nur zum Bauen gebraucht, das Bundle hat keine Laufzeit-Abhängigkeiten außerhalb von Studio. Das Lockfile ist `package-lock.json`. Aufgerufen wird `docker compose run --rm webtools npm <befehl>`. Der `working_dir` des Containers in der `docker-compose.yml` wird `/opt/project/src`, damit kein `--workdir` nötig ist. Die Yarn-Release-Datei entfällt.

Zwei Einträge sind nötig, damit npm die Installation nicht mit `ERESOLVE` abbricht:
- `overrides` weist react-beautiful-dnd `react` und `react-dom` aus dem Projekt zu, weil das Paket React nur bis 18 deklariert.
- `@mui/lab` wird exakt auf `7.0.1-beta.25` gepinnt, die zu MUI 7.3 passende Version. studio-ui erlaubt als Peer auch lab 9, das MUI 9 verlangt, und npm würde sonst lab 9 wählen. Der Code importiert `@mui/lab` nicht.

React, MUI, react-intl, react-redux und studio-ui folgen der Linie, die Studio 4.7 zur Laufzeit liefert. Für die übrigen Pakete gilt die aktuelle Version. Die Probeinstallation mit diesen Ständen lief durch:

| Paket                                     | Version          |
|-------------------------------------------|------------------|
| `@craftercms/studio-ui`                   | `~5.0.4`         |
| `react`, `react-dom`                      | `~19.2.9`        |
| `@types/react`                            | `~19.2.18`       |
| `@types/react-dom`                        | `~19.2.7`        |
| `@mui/material`, `@mui/icons-material`    | `~7.3.11`        |
| `@mui/lab`                                | `7.0.1-beta.25`  |
| `react-intl`                              | `^8.1.4`         |
| `react-redux`                             | `^9.3.1`         |
| `redux`                                   | `^5.0.1`         |
| `react-router-dom`                        | `^6.30.6`        |
| `rxjs`                                    | `^7.8.2`         |
| `@xyflow/react`                           | `^12.12.1`       |
| `react-beautiful-dnd`                     | `^13.1.1`        |
| `typescript`                              | `^5.9.3`         |
| `vite`                                    | `^8.4.3`         |
| `vitest`                                  | `^5.1.2`         |
| `jsdom`                                   | `^29.1.1`        |
| `@testing-library/react`                  | `^16.3.3`        |
| `@testing-library/dom`                    | `^10.4.2`        |
| `prettier`                                | `^3.10.3`        |
| `tsx`                                     | `^4.23.16`       |
| `@formatjs/cli`                           | `^6.23.4`        |
| `@types/node`                             | `^24.19.5`       |

Die `package.json` bekommt `"private": true` und `"type": "module"`, Name `crafterwf` statt bisher `authoring-crafterwf-plugin`, Version `1.0.0`. Die Prettier-Config bleibt mit den bisherigen Werten eine eigene Datei `src/prettier.config.js`, jetzt als ESM. `.prettierignore` und `.editorconfig` entfallen: Es gibt keine `*.d.ts` zu ignorieren, und die Formatierung legt Prettier fest.

Scripts:

| Script         | Zweck                                                                 |
|----------------|-----------------------------------------------------------------------|
| `build`        | beide Bundles in den Bundle-Ordner                                    |
| `typecheck`    | `tsc --noEmit` über `src/tsconfig.json`                              |
| `test`         | Vitest, ein Durchlauf                                                 |
| `test:legacy`  | die sieben alten tsx-Testskripte                                      |
| `format`       | Prettier über beide Quellordner, `test/`, `vite.config.ts` und `prettier.config.js`, schreibt |
| `format:check` | dasselbe, prüft nur                                                   |

### Quell-Layout

Der Inhalt von `src/packages/<paket>/src/` wandert eine Ebene nach oben, ohne zusätzliche `src`-Ebene, und die Ordner werden nach dem benannt, was sie für Studio bauen: `crafterwf-board-components` wird `src/crafterwf-widget-bundle/` (`index.js`, alle Widgets des Descriptors, nicht nur das Board), `crafterwf-app` wird `src/crafterwf-preview-link/` (`app.js`, die Seite hinter dem Deep-Link). Das Präfix `crafterwf-` bleibt, damit beide Quellordner in `src/` untereinander stehen und nicht durch `test/` getrennt werden. Der Dateiname `app.js` bleibt, weil bestehende Deep-Links `file=app.js` enthalten. Eine `tsconfig.json` unter `src/` deckt beide Quellordner, `test/` und `vite.config.ts` ab und schließt `node_modules` aus. Sie dient nur dem Typecheck, Vite transpiliert selbst:

| Option                                   | Wert                                  | Grund                                  |
|------------------------------------------|---------------------------------------|----------------------------------------|
| `module`, `moduleResolution`             | `esnext`, `bundler`                   | wie Vite auflöst                       |
| `target`, `lib`                          | `es2022`, `es2022` + `dom` + `dom.iterable` |                                  |
| `jsx`                                    | `react-jsx`                           | `react/jsx-runtime` ist ein Host-Global |
| `noEmit`                                 | `true`                                |                                        |
| `allowJs`                                | `true`                                | `workflowFlowHandle.js`                |
| `resolveJsonModule`, `esModuleInterop`, `isolatedModules`, `skipLibCheck`, `forceConsistentCasingInFileNames` | `true` |              |
| `strict`                                 | `true`                                | wie heute                              |
| `strictNullChecks`, `noImplicitAny`      | `false`                               | wie heute, siehe Non-Goals             |
| `types`                                  | `node`                                | `translations.test.ts` nutzt Node-Module (`fs`, `path`, `child_process`) |

### Vitest und die alten Tests

Die Vitest-Einstellungen stehen im `test`-Block der `vite.config.ts`: `include: ['test/**/*.test.{ts,tsx}']`, relativ zu `src/`, Umgebung `jsdom`, `passWithNoTests: true`. Die alten `*.test.ts` neben dem Code passen nicht auf das Muster und werden nicht eingesammelt.

`test:legacy` ruft die sieben Skripte einzeln über `tsx` auf, wie heute `test:unit`. `translations.test.ts` löst seine Pfade (`i18n/translations`, Extraktions-Glob) künftig relativ zur eigenen Datei auf statt zum Arbeitsverzeichnis. `@formatjs/cli` und `tsx` bleiben dafür als Abhängigkeiten.

### Gradle mit Spock gegen das Artifactory

Gradle-Wrapper 9.9.4, erzeugt mit `gradle wrapper --gradle-version 9.9.4` (Gradle aus SDKMAN liegt auf dem Host), Plugin `groovy`, Java-Toolchain 21. Gradle läuft auf dem Host, es braucht kein Node. Ein `repositories`-Block fehlt bewusst: `~/.gradle/init.gradle` trägt das XIMA-Artifactory für alle Projekte ein, und das Artifactory spiegelt auch Maven Central.

Im Artifactory liegt von Studio nur `crafter-studio:4.7.2:classes` mit einem POM ohne Abhängigkeiten, kein WAR. Der Klassenpfad wird deshalb ausdrücklich zusammengestellt, in den Versionen aus Studios `WEB-INF/lib` 4.7.2:

| Abhängigkeit                                   | Wofür                                  |
|------------------------------------------------|----------------------------------------|
| `org.craftercms:crafter-studio:4.7.2:classes`  | Studio-Klassen                         |
| `org.craftercms:crafter-commons-utilities:4.7.2` | `EmailUtils`, `EmailFactoryImpl`     |
| `org.apache.groovy:groovy`, `groovy-json`, `groovy-sql` 4.0.33 | Groovy wie in Studio |
| `org.slf4j:slf4j-api:2.0.20`                   | Logging                                |
| `javax.xml.bind:jaxb-api:2.3.1`                | `DatatypeConverter` in `RecycleBinService` und `RestParams` |

Alle als `compileOnly` und `testImplementation`, die Versionen stehen als Variablen an einer Stelle oben in `build.gradle`. Für die Tests:

| Abhängigkeit                                            | Konfiguration          | Grund                                         |
|---------------------------------------------------------|------------------------|-----------------------------------------------|
| `platform('org.spockframework:spock-bom:2.5-groovy-4.0')` | `testImplementation` | Versionen der Spock-Module                    |
| `org.spockframework:spock-core`, ohne Gruppe `org.apache.groovy` | `testImplementation` | Groovy kommt in Studios Version, eine zweite Kopie würde kollidieren |
| `net.bytebuddy:byte-buddy:1.18.17`                      | `testRuntimeOnly`      | Spock-Mocks von Klassen                       |
| `org.objenesis:objenesis:3.6`                           | `testRuntimeOnly`      | Spock-Mocks von Klassen ohne Default-Konstruktor |
| `org.junit.platform:junit-platform-launcher`            | `testRuntimeOnly`      | Gradle startet die JUnit Platform             |

`tasks.withType(Test)` nutzt `useJUnitPlatform()`.

Source-Sets, jeweils mit leeren `java.srcDirs` und `resources.srcDirs`:

| Source-Set        | Groovy-Ordner                |
|-------------------|------------------------------|
| `main`            | `authoring/scripts/classes`  |
| `test`            | `test/unit`                  |
| `integrationTest` | `test/integration`           |

`integrationTestImplementation` erbt von `testImplementation`, `integrationTestRuntimeOnly` von `testRuntimeOnly`. Der Task `integrationTest` (Typ `Test`, Gruppe `verification`) nutzt Klassen und Klassenpfad dieses Source-Sets, läuft nach `test` (`shouldRunAfter`) und gilt nie als aktuell (`outputs.upToDateWhen { false }`), weil Gradle Änderungen am laufenden Crafter nicht sieht. Er liest die `.env` im Plugin-Root zeilenweise, übernimmt jede Zeile der Form `[export ]NAME=wert` als Umgebungsvariable und entfernt dabei umschließende einfache oder doppelte Anführungszeichen, wie die Shell beim `source` in `update.sh`. Eine Variable, die schon in der Umgebung gesetzt ist, etwa in einer CI, überschreibt er nicht. Fehlt die Datei, setzt er nichts. Die REST-Scripts werden nicht mitkompiliert: Sie leben von Bindings wie `request` und `params`, die nur Studio setzt, und werden im Integrationstest über ihre URL geprüft.

Die Testordner bekommen je eine `.keep`, damit sie im Repo liegen, bevor der nächste Change Specs hineinlegt.

### Zugangsdaten aus der `.env` des Plugins

`update.sh` und `./gradlew integrationTest` lesen ihre Werte aus einer `.env` im Plugin-Root statt aus der `.env` der Site zwei Ebenen höher. Die Integrationstests brauchen nur Basis-URL, Site-ID und Token und sind damit nicht mehr an die Lage in einer Site gebunden. `update.sh` braucht die Site weiterhin, weil es in deren `config/studio` kopiert und im Site-Repo committet. Es prüft aber nur, dass zwei Ebenen höher eine CrafterCMS-Site liegt (`config/studio` und `config/engine`), der Ordner dazwischen ist frei.

- `.env.example` nennt `CRAFTER_BASE_URL` und `CRAFTER_SITE_ID`, die `update.sh` braucht, und `CRAFTER_API_TOKEN`, den nur die Integrationstests brauchen. `/.env` steht in der `.gitignore`.
- In beiden gilt: Eine Variable aus der Umgebung gewinnt über die Datei. `update.sh` merkt sich dafür `CRAFTER_BASE_URL` und `CRAFTER_SITE_ID` vor dem Einlesen.
- Fehlt ein Wert, bricht `update.sh` mit dem Hinweis auf `.env.example` ab.
- In dieser Umgebung ist die `.env` ein lokaler Symlink auf `../../.env`, damit die Secrets nur an einer Stelle stehen.

## Risks / Trade-offs

- [Eine falsche Host-Global-Zuordnung bricht nicht den Build, sondern erst das Widget im Browser] → Die Verifikation prüft, dass im Bundle kein `import … from` mehr steht, und vergleicht die verwendeten `craftercms.*`-Globals mit dem heutigen Bundle. Die Sichtprüfung im Studio bleibt beim Entwickler.
- [`main` kompiliert nicht, weil eine Klasse aus Studios Bibliotheken fehlt] → Die fehlende Bibliothek wird in der Version aus Studios `WEB-INF/lib` ergänzt. Die Tabelle oben ist der Stand der heutigen Imports, kein abschließender Klassenpfad.
- [Der Klassenpfad driftet von Studio weg, wenn Studio aktualisiert wird] → Alle Studio-Versionen stehen an einer Stelle in `build.gradle` und werden beim Studio-Update mitgezogen.
- [Studio läuft als 4.7.2.2, im Artifactory gibt es nur 4.7.2] → 4.7.2 ist die nächste veröffentlichte Version, die Bibliotheksversionen in `WEB-INF/lib` tragen ebenfalls 4.7.2.
- [react-beautiful-dnd ist eingestellt und läuft gegen React 19 ohne offizielle Zusage] → Zur Laufzeit ändert sich nichts, das Board läuft heute schon auf Studios React 19. Der Ersatz ist ein eigener Change.
- [Prettier 3 formatiert teils anders als 2] → Der Change formatiert nichts neu. Wer `format` ausführt, bekommt den Unterschied als eigenen Commit.

## Migration Plan

Nach dem Merge löscht jeder Entwickler `src/node_modules` und `src/packages/*/node_modules`, falls vorhanden, und installiert einmal mit `docker compose run --rm webtools npm ci`. Das Bundle im Repo wird neu gebaut und über `./update.sh` transportiert, eine Neuinstallation des Plugins ist nicht nötig. Rückweg ist das Zurücksetzen des Commits und ein neuer Build mit dem alten Stand.
