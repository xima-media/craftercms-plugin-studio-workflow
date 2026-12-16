# Design

## Context

Der Stand vor diesem Change ist in `archive/2026-12-15-vite-spock-build-infrastructure` beschrieben: npm im webtools-Container, Prettier, Vitest, Gradle gegen `crafter-studio:classes` aus dem XIMA-Artifactory mit handgepflegter Bibliotheksliste, TypeScript mit abgeschaltetem `strictNullChecks` und `noImplicitAny`. Der Extended Plugin Manager im selben Site-Repo ist bereits auf Vite+ umgestellt und lädt die Studio-WAR aus GitHub Packages. Motivation siehe proposal.md.

## Goals / Non-Goals

**Goals:**
- Ein Externer baut, testet und prüft das Plugin mit Java 21, der globalen CLI `vp` und einem eigenen GitHub-Token.
- `vp check` läuft ohne Fehler und ohne Warnungen, damit neue Warnungen sofort auffallen.

**Non-Goals:**
- Keine Umstellung von `update.sh` oder der Integrationstests.
- Fehler, die bei der Umstellung auffallen, werden nicht hier behoben, sondern als eigene Fixes.

## Decisions

### Vite+ mit npm nach der Anleitung von Vite+

npm bleibt Paketmanager. Es legt `node_modules` ohne Symlinks an, was IDEs unter Windows mit Zugriff auf ein WSL-Projekt brauchen. Die Einrichtung folgt der Anleitung „Local CLI“ von Vite+: `vite` als Alias auf `@voidzero-dev/vite-plus-core` in `devDependencies` und `overrides`, `vitest` in `overrides` auf die Version, die Vite+ mitbringt, `devEngines` für Node und npm. Die Freigabe von React 19 für react-beautiful-dnd bleibt als npm-Override. Oxfmt übernimmt die bisherigen Prettier-Werte, die vom Default abweichen (`singleQuote`, `trailingComma: 'none'`, `printWidth: 120`). Oxlint läuft mit `typeAware` und `typeCheck`, damit ersetzt `vp check` das bisherige `typecheck`-Script.

### Ein Paket je Bundle

Studio lädt jedes Bundle als einzelnes ES-Modul. Ein Build mit zwei Einträgen lagert gemeinsamen Code in einen dritten Chunk aus, den Studio nie lädt, und weder Vite noch Rolldown bieten eine Option, die jeden Eintrag vollständig eigenständig hält. Bisher wählte der Build-Mode das Bundle, was eine eigene Prüfung für unbekannte Modes verlangte. Die Environment API von Vite 8 könnte beide Bundles in einer Config bauen, ist aber als Release Candidate markiert und für zwei Client-Umgebungen nicht dokumentiert. Ein Workspace mit einem Paket je Bundle ist der dokumentierte Weg von Vite+: jedes Paket hat eine schlichte `vite.config.ts`, `vp run -r build` baut beide, `fmt` und `lint` gelten aus der Config des Workspace für alle. Die Zuordnung der Host-Globals brauchen beide Bundles. Sie steht deshalb einmal in der `vite.config.ts` des Workspace, die Paket-Configs importieren Plugins und Bundle-Ordner von dort, statt aus einer eigenen Datei neben den Configs. Das Widget-Bundle setzt sie nur bei `vp build` ein, seine Tests laufen gegen React und MUI aus `node_modules`. Der Code liegt in `src/` des Pakets, `test/` daneben. Weil beide Bundles in denselben Ordner schreiben, leert kein Build ihn.

### Studio-Bibliotheken im Workspace

React, MUI, react-intl, Redux, rxjs und studio-ui stehen in der `package.json` des Workspace, die Bibliotheken eines einzelnen Bundles in dessen Paket. Studio-ui deklariert die Studio-Bibliotheken als Peers, jedes Paket braucht sie deshalb in derselben Version, sonst installiert npm für ein Paket die neueste. An einer Stelle gepflegt, folgen sie gemeinsam der Version des laufenden Studio.

### `react-flow.css` über einen CSS-Import

Im Library-Mode sammelt Vite importiertes CSS in einer eigenen Datei, deren Namen `build.lib.cssFileName` festlegt. Ein Import des Stylesheets von React Flow im Eintrag des Widget-Bundle ersetzt damit das Plugin, das die Datei aus `node_modules` kopierte. Die Datei ist danach minifiziert.

### Callback-Props als Funktions-Property

Oxlints `unbound-method` meldet destrukturierte Props, deren Typ als Methode deklariert ist. Die Prop-Typen schreiben Callbacks deshalb als Property (`onClose: () => void`). Die Methoden-Schreibweise bleibt nur dort, wo ein Objekt echte Methoden hat.

### Übersetzungstest im Prozess

Die CLI lief als eigener Prozess über `node_modules/.bin`, das `vp test` nicht in den `PATH` legt. Unter Windows wäre der direkte Aufruf ein Shell-Script ohne `.cmd`. `extract()` aus `@formatjs/cli-lib` und `parse()` aus `@formatjs/icu-messageformat-parser` arbeiten ohne Prozess und ohne Temp-Dateien. Die Element-Arten erkennt der Test über die Typ-Guards der Bibliothek. Geprüft werden Namespace, fehlende und verwaiste IDs, ICU-Syntax im Englischen und in jedem Katalog sowie gleiche Argumente.

### Studio-WAR aus GitHub Packages

Die WAR enthält `WEB-INF/lib` mit allen Bibliotheken in Studios Version, die Bibliotheksliste entfällt. Die Zugangsdaten kommen wie im Extended Plugin Manager aus `gpr.user` und `gpr.key` in `~/.gradle/gradle.properties`, ersatzweise aus `GITHUB_ACTOR` und `GITHUB_TOKEN`. Die `.env` des Plugins wurde verworfen, weil Gradle sie nicht von sich aus liest und ein eigener Parser beim Laden der Repositories nötig wäre. Ein Repository aus `~/.gradle/init.gradle` steht vor dem aus `build.gradle`, ein vorhandenes Artifactory-Setup bedient den Build deshalb weiter ohne Token.

## Risks / Trade-offs

- [GitHub Packages verlangt einen Token auch für öffentliche Pakete] → README und `CLAUDE.md` beschreiben, wo er eingetragen wird.
- [Der neue Bundler-Kern ändert `index.js` und `app.js`] → Der Entwickler prüft das Board und die Deep-Links im Browser.
- [Kein Build leert den Bundle-Ordner] → Eine Datei, die kein Build mehr erzeugt, bleibt liegen. Der Ordner ist versioniert, `git status` zeigt sie.

## Migration Plan

Jeder Entwickler löscht `src/node_modules` und installiert einmal mit `vp install` in `src/`, danach liegt `node_modules` für beide Pakete in `src/`. Ohne Artifactory-Setup trägt er einen GitHub-Token mit `read:packages` in `~/.gradle/gradle.properties` ein.
