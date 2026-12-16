# Tasks

## 1. Container und öffentliche Doku

- [x] 1.1 `docker-compose.yml` löschen, ohne Eintrag in der `.gitignore`. `git status` zeigt die Datei als gelöscht.
- [x] 1.2 `README.md` auf Englisch neu aufbauen: Badge CrafterCMS 4.7.2, Installation vor Entwicklung, Installation nur über die Crafter-CLI, Credits und Lizenz am Ende, ohne webtools, Extended Plugin Manager, `env-plugin-dev`, Confluence und Jira. Eine Suche nach diesen Begriffen in der README findet nichts.
- [x] 1.3 Kopfkommentar von `update.sh` ohne webtools und Extended Plugin Manager. `bash -n update.sh` meldet keinen Fehler.

## 2. Vite+ im Frontend

- [x] 2.1 `src/package.json` als Workspace mit den Scripts `build`, `check`, `test`, den Studio-Bibliotheken, den Overrides für `vite` und `vitest` und `devEngines` für npm und Node, ohne Prettier und Vitest. `prettier.config.js` löschen. `vp install` läuft ohne Fehler bei der Auflösung.
- [x] 2.2 Je ein Paket für `crafterwf-widget-bundle` und `crafterwf-preview-link` mit `package.json`, `vite.config.ts` und den Quellen in `src/`, die Host-Globals exportiert die `vite.config.ts` des Workspace, `react-flow.css` über einen CSS-Import. Die `vite.config.ts` des Workspace enthält daneben nur `fmt`, `lint` und die Testprojekte. `vp run build` baut beide Bundles, ihr Code gleicht dem vorherigen Build bis auf die Versionen der Abhängigkeiten.
- [x] 2.3 Tests nach `crafterwf-widget-bundle/test/` verschieben und ihre Imports von `vitest` auf `vite-plus/test` umstellen. `vp test` in `src/` sammelt alle Testdateien ein.
- [x] 2.4 `translations.test.ts` auf `@formatjs/cli-lib` und `@formatjs/icu-messageformat-parser` umbauen, `@formatjs/cli` entfernen. Mit absichtlich kaputtem `de.json` schlagen die vier Katalogtests an, danach ist der Test wieder grün.
- [x] 2.5 `CLAUDE.md` und `docs/I18N.md` auf `vp` umstellen. Beide nennen weder npm-Befehle noch webtools.

## 3. TypeScript strict und Lint

- [x] 3.1 `strictNullChecks` und `noImplicitAny` aus `tsconfig.json` entfernen, die gemeldeten Stellen typisieren, für react-beautiful-dnd `@types/react-beautiful-dnd` ergänzen. `tsc --noEmit` meldet keinen Fehler.
- [x] 3.2 Alle Warnungen von Oxlint beheben: Callback-Props als Property, Typen ohne redundante Union, toter Code und ungenutzte Imports entfernt. Bearbeitete Einheiten bekommen ihr Doc nach `CLAUDE.md`. `vp check` meldet keine Warnung.

## 4. Gradle über GitHub Packages

- [x] 4.1 `build.gradle` auf die Studio-WAR aus GitHub Packages umstellen, Zugangsdaten aus `gpr.user`/`gpr.key` oder `GITHUB_ACTOR`/`GITHUB_TOKEN`. In einem Gradle-Home ohne `init.gradle` baut `./gradlew test` grün.
- [x] 4.2 README und `CLAUDE.md` beschreiben Token und Ablageort. Die Abschnitte nennen das XIMA-Artifactory nicht mehr.

## 5. Prüfung

- [x] 5.1 Prüfung nach den Abschnitten „Frontend-Build“ und „Änderung prüfen“ der `CLAUDE.md`: `vp check`, `vp test` und `vp run build` in `src/` sowie `./gradlew test` laufen grün.
