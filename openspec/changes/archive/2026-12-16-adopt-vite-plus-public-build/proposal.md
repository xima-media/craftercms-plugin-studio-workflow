# Proposal

## Why

Das Repository ist öffentlich, Build und Doku setzen aber Werkzeuge voraus, die nur bei XIMA existieren: den webtools-Container aus dem XIMA-Artifactory, das Artifactory als Quelle der Studio-Klassen für Gradle und den Extended Plugin Manager. Wer das Plugin von außen bauen oder installieren will, scheitert daran. Gleichzeitig ersetzt Vite+ die getrennten Werkzeuge für Format, Lint und Test durch eine Toolchain, wie sie das Schwesterprojekt Extended Plugin Manager schon nutzt. Dieser Change löst die betroffenen Entscheidungen aus `2026-12-15-vite-spock-build-infrastructure` ab.

## What Changes

- **BREAKING** Der webtools-Container entfällt, `docker-compose.yml` wird gelöscht. Node und der Paketmanager laufen auf dem Host.
- **BREAKING** Das Frontend unter `src/` nutzt Vite+ über die globale CLI `vp`. Paketmanager bleibt npm, Node und npm legt `devEngines` in der `package.json` fest.
- **BREAKING** Das Frontend wird ein npm-Workspace mit einem Paket je Bundle, `crafterwf-widget-bundle` und `crafterwf-preview-link`, der Code liegt jeweils in dessen `src/`. Jedes Paket baut sein Bundle mit einer eigenen `vite.config.ts`, die Zuordnung der Host-Globals importieren beide aus der `vite.config.ts` des Workspace. Die Build-Modes und ihre Prüfung entfallen.
- Prettier entfällt. Formatiert wird mit Oxfmt, geprüft mit Oxlint samt Typecheck, beides konfiguriert in der `vite.config.ts` des Workspace. Die Scripts sind `build`, `check` und `test`.
- Die Tests ziehen von `src/test/` nach `test/` im Paket und importieren aus `vite-plus/test` statt aus `vitest`.
- `react-flow.css` entsteht aus einem CSS-Import im Widget-Bundle statt aus einem eigenen Plugin, das die Datei aus `node_modules` kopiert.
- TypeScript läuft mit vollem `strict`, `strictNullChecks` und `noImplicitAny` sind nicht mehr abgeschaltet. Der Code wird so angepasst, dass `vp check` ohne Fehler und ohne Warnungen durchläuft.
- Der Übersetzungstest ruft keine CLI mehr auf. Er extrahiert und parst die Messages im Testprozess über `@formatjs/cli-lib` und `@formatjs/icu-messageformat-parser` und prüft zusätzlich die Syntax der englischen Texte.
- **BREAKING** Gradle bezieht Studios Klassenpfad aus der Studio-WAR in GitHub Packages statt aus dem XIMA-Artifactory. Dafür braucht es einen GitHub-Token mit `read:packages`, als `gpr.user` und `gpr.key` in `~/.gradle/gradle.properties` oder als `GITHUB_ACTOR` und `GITHUB_TOKEN`. Ein vorhandenes Artifactory-Setup in `~/.gradle/init.gradle` greift weiterhin zuerst.
- Die `README.md` erscheint auf Englisch, mit Installation vor Entwicklung, einem Badge für CrafterCMS 4.7.2 und ohne Verweise auf interne Werkzeuge, Confluence und Jira. Installiert wird nur noch über die Crafter-CLI.
- `CLAUDE.md`, `docs/I18N.md` und der Kopfkommentar von `update.sh` folgen den neuen Befehlen.

Nicht Teil dieses Changes sind die Fehler, die bei der Umstellung aufgefallen sind. Sie werden als eigene Fixes geführt.

## Capabilities

### New Capabilities

Keine. Der Change betrifft nur Build, Werkzeuge und Doku. Die Specs entfallen deshalb (`skip_specs: true`).

### Modified Capabilities

Keine.

## Impact

- **Frontend-Konfiguration in `src/`**: `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, neu `package.json` und `vite.config.ts` in beiden Paketen. Entfällt: `prettier.config.js`.
- **Frontend-Quellen**: Prop-Typen der Callbacks, Typen und toter Code, wo Oxlint und `strict` es verlangen. Alle Quellen ziehen nach `src/` im Paket, alle Testdateien wegen Ort und Import, `translations.test.ts` neu aufgebaut.
- **Gradle**: `build.gradle`.
- **Entfällt im Root**: `docker-compose.yml`.
- **Doku**: `README.md`, `CLAUDE.md`, `docs/I18N.md`, `update.sh` (Kommentar).
- **Bundle**: Inhalt ändert sich durch den neuen Bundler-Kern, Dateinamen und Deep-Links bleiben gleich.
- **Entwickler**: Einmal `vp install` in `src/`. Für Gradle ohne Artifactory-Setup einen GitHub-Token eintragen.
