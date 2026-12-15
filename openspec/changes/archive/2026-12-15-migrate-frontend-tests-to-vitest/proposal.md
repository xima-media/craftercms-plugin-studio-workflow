# Proposal

## Why

Das Frontend hat zwei Test-Wege nebeneinander: Vitest unter `src/test/` ist eingerichtet, aber leer, und die sieben
vorhandenen Tests sind tsx-Skripte neben dem Code mit selbstgebautem `assert`, die beim ersten Fehler abbrechen und
über ein eigenes Script `test:legacy` laufen. Dazu ist ein großer Teil der reinen Logik ungetestet, darunter die
Schrittregeln und die Move-Prüfungen des Boards, die entscheiden, ob ein Paket verschoben werden darf.

## What Changes

- Die sieben tsx-Tests werden nach Vitest unter `src/test/` überführt, einschließlich der Katalog-Prüfung
  `translations.test.ts`. Inhaltlich prüfen sie danach mindestens dasselbe wie vorher.
- Die Lücken der überführten Tests werden geschlossen, wo das Modul ungetestete exportierte Logik hat
  (`attachmentUtils`, `dateTimeFormatting`, `stepActions`, `workflowFlowEdges`).
- Neue Vitest-Tests für die bisher ungetestete reine Logik: `stepRules`, die Move-Prüfungen und das Mapping in
  `api/workflowApi.ts`, `mentionUtils`, `commentBadgeUtils`, `colors`, `boardFilterPreference`,
  `normalizeFlowViewport`, die Labels in `sandboxItemStateLabel` und `notificationNavigation`,
  `groupPackagesByWorkflow` und `excludeAttachedPaths`.
- **BREAKING** für den Entwicklungsablauf: Das npm-Script `test:legacy`, die devDependency `tsx` und
  `scripts/run-unit-tests.sh` entfallen. `npm test` ist der einzige Weg für die Frontend-Tests.
- `CLAUDE.md`, `README.md` und `docs/I18N.md` verweisen auf `npm test` statt auf `test:legacy`.

Nicht Teil des Changes: Tests für Komponenten und Hooks, für die HTTP-Wrapper unter `api/` und für Funktionen, die nur
Studio-Actions dispatchen. Ein Coverage-Report wird nicht eingeführt.

## Capabilities

### New Capabilities

Keine. Der Change betrifft nur Test-Infrastruktur und Tests, das Verhalten des Plugins ändert sich nicht. Die
`.openspec.yaml` setzt deshalb `skip_specs: true`.

### Modified Capabilities

Keine.

## Impact

- `src/crafterwf-widget-bundle/**/*.test.ts`: die sieben Dateien werden gelöscht.
- `src/test/`: neue Vitest-Specs, gegliedert nach dem Quellpfad.
- `src/package.json` und `src/package-lock.json`: Script `test:legacy` und devDependency `tsx` entfallen.
- `src/vite.config.ts`: Testkonfiguration (Zeitzone für die ganze Suite, `passWithNoTests` entfällt).
- `scripts/run-unit-tests.sh`: entfällt.
- `CLAUDE.md`, `README.md`, `docs/I18N.md`: Verweise auf den neuen Testweg.
- Produktivcode unter `src/crafterwf-widget-bundle/` bleibt unverändert.
