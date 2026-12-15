# Tasks

## 1. Quellen verschieben und Altlasten entfernen

- [x] 1.1 Inhalt von `src/packages/crafterwf-board-components/src/` per `git mv` nach `src/crafterwf-widget-bundle/` und von `src/packages/crafterwf-app/src/` nach `src/crafterwf-preview-link/` verschieben. Prüfen, dass `git status` die Dateien als umbenannt zeigt
- [x] 1.2 `src/packages/` mit den restlichen Dateien der Pakete (`package.json`, `rollup.config.js`, `rollup.copy-targets.js`, `tsconfig.json`, `README.md`, `.gitignore`) und dem Sample `cra` löschen, ebenso `src/package.json`, `src/yarn.lock`, `src/.yarnrc.yml`, `src/.yarn/`, `src/.gitignore`, `src/.prettierignore`, `src/.editorconfig`, `src/prettier.config.js` und die ungetrackten `node_modules`, `dist`, `build` darunter. Prüfen, dass unter `src/` nur noch die beiden Quellordner liegen

## 2. Frontend-Build mit Vite

- [x] 2.1 `package.json` unter `src/` anlegen: alle Pakete als `devDependencies` in den Versionen aus `design.md` („npm im Container“), ohne die in `proposal.md` als ungenutzt genannten, mit `overrides` für react-beautiful-dnd, gepinntem `@mui/lab`, Prettier 3, Vite 8, Vitest, jsdom, Testing Library, `tsx` und `@formatjs/cli`, dazu die Scripts aus der Tabelle in `design.md`. `docker compose run --rm webtools npm install` läuft ohne `ERESOLVE` durch und legt `package-lock.json` an
- [x] 2.2 `tsconfig.json` unter `src/` nach `design.md` („Quell-Layout“) anlegen
- [x] 2.3 `vite.config.ts` unter `src/` mit den beiden Modes, der Ausgabe in den Bundle-Ordner, der Kopie von `react-flow.css`, dem Host-Globals-Plugin, `define` und dem `test`-Block nach `design.md` anlegen, mit Datei-Header samt `@author XIMA MEDIA GmbH` und `@since 1.0.0` nach den Doc-Regeln der `CLAUDE.md`. Vor dem ersten Build die `craftercms.*`-Globals des heutigen Bundles aus `git show HEAD:<bundle-ordner>/index.js` bzw. `app.js` notieren
- [x] 2.4 `src/crafterwf-preview-link/components/App.tsx` auf react-router-dom 6 umstellen (`Routes`, `element`, ohne `exact`) und in `src/crafterwf-widget-bundle/components/BoardCard.tsx` `useRef` einen Startwert geben. `npm run typecheck` im Container meldet keine Fehler
- [x] 2.5 `npm run build` im Container legt im Bundle-Ordner genau `index.js`, `app.js` und `react-flow.css` an. Prüfen, dass beide Bundles kein `import … from`, kein `process.env` und kein `import.meta.env` enthalten und dieselben `craftercms.*`-Globals nutzen wie in 2.3 notiert
- [x] 2.6 Die Prettier-Config mit den bisherigen Werten als `src/prettier.config.js` (ESM) übernehmen und den `working_dir` des webtools-Containers auf `src/` setzen. `.prettierignore` und `.editorconfig` entfallen. `npm run format:check` läuft durch, Abweichungen durch Prettier 3 werden nicht behoben, sondern nur festgestellt
- [x] 2.7 `.gitignore` anpassen: `node_modules/`, `/.gradle/`, `/build/`, die Einträge für `src/node_modules/`, `src/packages/*/node_modules/` und `src/packages/*/build/` entfallen. `git status` zeigt nach Install und Build weder `node_modules` noch `.gradle`

## 3. Vitest und alte Tests

- [x] 3.1 `src/test/.keep` anlegen. `npm test` im Container läuft mit `passWithNoTests` grün und sammelt keine der alten `*.test.ts` in den Quellordnern ein
- [x] 3.2 Script `test:legacy` mit den sieben tsx-Skripten anlegen und in `src/crafterwf-widget-bundle/i18n/translations.test.ts` die Pfade relativ zur eigenen Datei auflösen. `npm run test:legacy` im Container ist grün
- [x] 3.3 `scripts/run-unit-tests.sh` auf `npm run test:legacy` im webtools-Container umstellen und prüfen, dass es vom Plugin-Root aus grün durchläuft

## 4. Groovy-Build mit Gradle und Spock

- [x] 4.1 `settings.gradle` mit `rootProject.name = 'craftercms-plugin-studio-workflow'` anlegen und den Gradle-Wrapper mit `gradle wrapper --gradle-version 9.9.4` erzeugen (`gradlew`, `gradle/wrapper/`, ohne `gradlew.bat`). `./gradlew --version` meldet 9.9.4
- [x] 4.2 `build.gradle` nach `design.md` („Gradle mit Spock gegen das Artifactory“) anlegen: Java 21, kein `repositories`-Block, Klassenpfad aus Studio 4.7.2, Spock-BOM ohne Groovy, Source-Sets `main`, `test`, `integrationTest` mit `.env`-Übernahme, Datei-Header mit `@author XIMA MEDIA GmbH` und `@since 1.0.0`. `./gradlew compileGroovy` kompiliert alle Klassen unter `authoring/scripts/classes`. Fehlt eine Bibliothek, wird sie in der Version aus Studios `WEB-INF/lib` ergänzt
- [x] 4.3 `test/unit/.keep` und `test/integration/.keep` anlegen. `./gradlew test` und `./gradlew integrationTest` laufen ohne Specs erfolgreich durch
- [x] 4.4 `.env.example` im Root anlegen, `/.env` in die `.gitignore` aufnehmen und `build.gradle` sowie `update.sh` auf die `.env` des Plugins umstellen, mit Vorrang für Variablen aus der Umgebung. Mit einer temporären Spec prüfen, dass `./gradlew integrationTest` die Werte aus der Datei bekommt und eine gesetzte Umgebungsvariable gewinnt. `update.sh` meldet ohne Werte, wo sie fehlen

## 5. Doku und Skripte

- [x] 5.1 `CLAUDE.md` anpassen: Tabelle „Wo Dateien hingehören“ (Frontend-Quellen, Testordner), Abschnitt „Frontend-Build“ (npm im Container, Scripts, kein `PLUGIN_DEPLOY_PATH`), „Änderung ins laufende Crafter bringen“ (`npm run build`), „Änderung prüfen“ (Vitest, `./gradlew test`, `./gradlew integrationTest`), Hinweis auf `react-flow.css` im Bundle-Ordner
- [x] 5.2 In `craftercms-plugin.yaml` `plugin.version` auf 1.0.0 setzen und unter `crafterCmsVersions` nur `major: 4, minor: 7` eintragen. In `README.md` den Abschnitt „CrafterCMS 4.x Compatibility“ auf CrafterCMS 4.7 und `@craftercms/studio-ui` 5.x umstellen. Prüfen, dass der Descriptor weiter gültiges YAML ist
- [x] 5.3 `README.md` (Abschnitte „Build“ und „API testing“), `docs/README.md`, `docs/I18N.md` und `scripts/tests/README.md` auf die neuen Befehle umstellen
- [x] 5.4 Den Build-Schritt in `scripts/install-plugin.sh` von Yarn auf `npm ci` und `npm run build` im webtools-Container umstellen. `bash -n scripts/install-plugin.sh` meldet keinen Fehler
- [x] 5.5 Prüfen, dass `grep -rnE "yarn|rollup|dist:deploy|PLUGIN_DEPLOY_PATH|src/packages|test:unit" --exclude-dir=node_modules --exclude-dir=openspec --exclude-dir=analyse --exclude-dir=.git .` außerhalb des Bundle-Ordners nichts mehr findet
- [x] 5.6 `README.md` um den Abschnitt „Development“ ergänzen (Plugin zwei Ebenen unter einer Site, `.env` aus `.env.example`) und `CLAUDE.md` („Lokale Umgebung und Tokens“, Gradle-Tabelle, curl-Suiten) auf die `.env` des Plugins umstellen

## 6. Verifikation

- [x] 6.1 Laut den Abschnitten „Frontend-Build“ und „Änderung ins laufende Crafter bringen“ der neuen `CLAUDE.md`: frische Installation per `npm ci`, Typecheck, `npm test`, `npm run test:legacy`, `npm run build` und `./update.sh` laufen fehlerfrei durch
- [x] 6.2 Laut Abschnitt „Änderung prüfen“ der neuen `CLAUDE.md`: `./gradlew test` und `./gradlew integrationTest` laufen durch, der Schema-Status antwortet, die Smoke-Suite ist grün und die Logs zeigen nach dem Update keine Exception
