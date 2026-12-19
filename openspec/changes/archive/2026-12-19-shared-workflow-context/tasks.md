## 1. Backend

- [x] 1.1 Prüfung nach design.md „Zustand pro Request“ für jede Klasse, die `WorkflowContext` baut. Bei Befund stoppen und melden
- [x] 1.2 `WorkflowContext`: gemeinsame Instanz, `create` und `createForSchemaSetup` nach design.md, `resetShared()` für
  Specs, Docs

## 2. Tests

- [x] 2.1 `WorkflowContextSpec`: zwei Aufrufe liefern dieselbe Instanz, `create` wirft bei nicht bereitem
  Schema weiterhin, `createForSchemaSetup` nicht, `resetShared` verwirft die Instanz, ein Fehler beim Bau wird nicht
  gemerkt
- [x] 2.2 Specs, die `WorkflowContext` bauen, setzen die Instanz in `cleanup` zurück (nur `WorkflowContextSpec` baut sie)

## 3. Dokumentation

- [x] 3.1 `docs/ARCHITECTURE_DIAGRAM.md`: Lebensdauer der Fabrik

## 4. Gesamtprüfung

- [x] 4.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, mit `./gradlew compileGroovy` und
  `./gradlew test`
- [x] 4.2 Änderung nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen, ohne Frontend-Build
- [x] 4.3 `./gradlew integrationTest` vollständig grün, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`
