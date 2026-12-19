## 1. Backend

- [x] 1.1 Neuer Werttyp `StepActionOutcome` unter `model/` nach design.md, Docs je Konstante der Art
- [x] 1.2 `WorkflowStepActionService`: `onPackageEnteredStep`, `executeRemoveAction` und `failAndRevert` werden zu
  `runEnteredStepAction` mit `StepActionOutcome`. Kein Aufruf von `movePackage` oder `removePackage` mehr,
  `packageService` entfällt aus Feldern und Konstruktor. Audit-Einträge der Aktion wie bisher
- [x] 1.3 `WorkflowPackageService.movePackage`: Schleife und Kreislaufschutz nach design.md, internes Verschieben als
  private Methode, Ergebnisfelder im DTO wie bisher. `runStepActionsIfNeeded` und `setStepActionService` entfallen,
  `WorkflowStepActionService` kommt über den Konstruktor
- [x] 1.4 `WorkflowContext`: Verdrahtung ohne Setter, `WorkflowStepActionService` vor `WorkflowPackageService`
- [x] 1.5 Restsuche: `WorkflowStepActionService` referenziert `WorkflowPackageService` nicht mehr, `setStepActionService`
  kommt nirgends mehr vor, auch nicht in `docs/`

## 2. Tests

- [x] 2.1 Bestehende Specs zu Schritt-Aktionen und `movePackage` auf die neue Aufteilung umstellen, erwartete Ergebnisse
  und Audit-Einträge unverändert
- [x] 2.2 Neue Fälle: Kette über zwei Schritte mit Aktion, Fehler im Folgeschritt mit Rückführung, Entfernen als
  Folgeschritt, Kreislauf aus zwei Schritten mit Abbruch beim dritten Betreten, Schritt zweimal betreten ohne Abbruch

## 3. Dokumentation

- [x] 3.1 Beschreibung der Schritt-Aktionen in `docs/` um den Abbruch von Kreisläufen ergänzen, Klassendiagramme ohne
  Zyklus

## 4. Gesamtprüfung

- [x] 4.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, mit `./gradlew compileGroovy`
  und `./gradlew test`
- [x] 4.2 Änderung nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen, ohne Frontend-Build
- [x] 4.3 `./gradlew integrationTest` vollständig grün, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`
