# Design

## Context

Vitest ist in `src/vite.config.ts` eingerichtet: `include: ['test/**/*.test.{ts,tsx}']`, Umgebung `jsdom`,
`passWithNoTests: true`, weil `src/test/` bisher nur eine `.keep` enthält. `jsdom`, `@testing-library/react` und
`@formatjs/cli` sind devDependencies. `src/tsconfig.json` schließt `test` bereits in den Typecheck ein, und
`format`/`format:check` decken `test` bereits ab.

Die tsx-Skripte haben Eigenheiten, die bei der Überführung eine Entscheidung brauchen:

- `dateTimeFormatting.test.ts` setzt `process.env.TZ = 'Europe/Berlin'`, weil der Container in UTC läuft und eine
  fehlende Umrechnung dort nicht auffällt. Außerdem baut es `localStorage` und `document` von Hand nach, weil Studios
  i18n-Modul beim Laden darauf zugreift.
- `translations.test.ts` ist kein Unit-Test, sondern ruft `formatjs extract` und `formatjs compile` als CLI auf und
  vergleicht alle Kataloge unter `i18n/translations/` mit den Messages im Code. Seine Pfade leitet es aus der eigenen
  Lage neben dem Code ab, und es schließt `**/*.test.ts` von der Extraktion aus.
- `stepActions.test.ts` formatiert Labels mit `createIntl({ locale: 'en' })` gegen die englischen `defaultMessage`.

## Goals / Non-Goals

**Goals:**

- Ein einziger Testweg für das Frontend, `npm test`, der alle Fehler eines Laufs zeigt statt beim ersten abzubrechen.
- Tests, die in jeder Umgebung dasselbe Ergebnis liefern, unabhängig von Zeitzone und Studio-Sprache.

**Non-Goals:**

- Kein Umbau des Produktivcodes, um ihn testbarer zu machen. Lässt sich eine Funktion nur mit Umbau testen, bleibt sie
  ungetestet und wird gemeldet.
- Keine Mocks für Studio-Dienste über das hinaus, was ein einzelner Test zum Laden des Moduls braucht.

## Decisions

### Ablage spiegelt den Pfad unter `src/`

Eine Spec liegt unter `src/test/<bundle>/<pfad>/<modul>.test.ts`, etwa
`src/test/crafterwf-widget-bundle/utils/boardDropIndex.test.ts`, und importiert ihr Modul relativ. So findet man den
Test zu einer Datei über ihren Pfad, und Tests für `crafterwf-preview-link` kommen später ohne Umbau dazu. Eine flache
Ablage unter `src/test/` wäre bei rund zwanzig Dateien noch übersichtlich, verliert aber die Zuordnung, sobald zwei
Module denselben Namen tragen.

### Zeitzone für die ganze Suite über `test.env`

`vite.config.ts` setzt `test.env.TZ = 'Europe/Berlin'`. Damit gilt die Zeitzone für jede Spec, auch für die neuen Tests
von `formatDateTime`, `toDateTimeInputValue` und `parseDate`, und kein Test muss sie selbst setzen. Eine Zone mit
Sommerzeit deckt fehlende Umrechnungen auf, die UTC verdeckt. Die Alternative, `TZ` im Docker-Aufruf zu setzen, würde
einen Testlauf auf dem Host anders ausgehen lassen als im Container.

### Sprache: englische `defaultMessage`, Studio-Locale gemockt

Labels werden mit `createIntl({ locale: 'en' })` formatiert, ohne Kataloge, und gegen die englische `defaultMessage`
geprüft. Ob die Übersetzungen vollständig sind, prüft allein die Katalog-Spec. Wo ein Modul die Sprache über
`getStudioLocale()` liest, mockt die Spec `i18n/studioLocale` per `vi.mock` auf eine feste Locale, damit das Ergebnis
nicht von Studios Default abhängt. Den Nachbau von `localStorage` und `document` braucht unter `jsdom` keine Spec mehr.

### Katalog-Spec bleibt CLI-basiert

Die Spec ruft weiter die `formatjs`-CLI per `execFileSync` auf, `npm test` legt `node_modules/.bin` auf den `PATH`.
Extraktion und Kompilieren laufen einmal in `beforeAll` mit erhöhtem Timeout. Danach prüft je ein `it` pro Katalog und
Prüfart (fehlende ids, veraltete ids, Argumente) sowie ein `it` für den Namespace-Präfix, sodass ein Lauf alle
Abweichungen auf einmal zeigt. Die Pfade werden aus der Lage der Spec auf `src/crafterwf-widget-bundle` aufgelöst.
`--ignore '**/*.test.ts'` entfällt, weil im Quellordner keine Tests mehr liegen. Die programmatische API von
`@formatjs/cli-lib` wäre eine zusätzliche Abhängigkeit für dasselbe Ergebnis.

### Storage: `jsdom` statt Mock

`boardFilterPreference` und `commentBadgeUtils` nutzen `localStorage` bzw. `sessionStorage`. Die Specs verwenden die
Implementierung von `jsdom` und leeren sie in `beforeEach`. Für den Fall, dass `setItem` wirft, ersetzt eine Spec die
Methode gezielt per `vi.spyOn`.

### Aufbau einer Spec

Ein `describe` je exportierter Funktion, `it`-Namen auf Englisch, die Meldungen der alten `assert`-Aufrufe werden zu
`it`-Namen. Hilfsfunktionen, die Testdaten bauen, bleiben in der Spec, in der sie gebraucht werden. Specs bekommen
keinen Datei-Header und keine `@author`/`@since`-Tags.

### Was aus `api/workflowApi.ts` getestet wird

Nur die Funktionen ohne HTTP: `isTransitionMoveAllowed`, `isListMoveBlockedForPackage`,
`isListDropAllowedForDraggedPackage`, `mapBoardResponse`, `extractPackageActionResult`, `getStepActionFailureMessage`
und `getPackageActionFailureMessage`. Das Modul importiert `pluginHttp` und darüber Studios `ajax`, das Laden allein
löst aber keinen Request aus.

## Risks / Trade-offs

- [Ein Modul aus `@craftercms/studio-ui` lässt sich unter `jsdom` nicht laden oder greift beim Laden auf Studio-Globals
  zu] → Die betroffene Spec mockt genau dieses Modul per `vi.mock`. Reicht das nicht, bleibt die Funktion ungetestet und
  wird gemeldet, statt den Produktivcode umzubauen.
- [Eine überführte Spec prüft weniger als das tsx-Skript] → Die Überführung geht Aufruf für Aufruf vor, jedes alte
  `assert` hat eine Entsprechung in der neuen Spec.
- [Die Katalog-Spec macht `npm test` um einige Sekunden langsamer] → Hingenommen. Sie lief bisher ebenfalls bei jedem
  Testlauf mit.
- [Tests schreiben heutiges Verhalten fest, das fachlich falsch sein könnte] → Fällt beim Schreiben ein Verhalten auf,
  das nach Fehler aussieht, wird es im Chat gemeldet und nicht im Test festgeschrieben oder im Code korrigiert.

## Migration Plan

Nur der Entwicklungsablauf ändert sich. Nach dem Pull entfernt `npm ci` im Container das Paket `tsx`. Wer
`npm run test:legacy` oder `scripts/run-unit-tests.sh` aufruft, nutzt stattdessen `npm test`.
