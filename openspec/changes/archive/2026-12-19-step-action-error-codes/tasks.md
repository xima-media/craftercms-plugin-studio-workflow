## 1. Backend

- [x] 1.1 `ApiErrorCode`: die zehn Codes aus design.md mit Doc
- [x] 1.2 `StepActionOutcome`, `WorkflowStepActionService` und die Schleife in `WorkflowPackageService`: Fehlschlag mit Code und
  `params` nach design.md, Audit-Texte unverändert
- [x] 1.3 `StepRuleService`: blockiertes Verschieben mit Code und `params`, `CONTENT_BLOCKED_MESSAGE`, `reason` und `userMessage`
  entfallen
- [x] 1.4 `WorkflowPackageService`: Übergangsprüfung mit `MOVE_TRANSITION_NOT_ALLOWED`, DTOs nach design.md, entfallene Felder
  auch in `toRemovedDto`
- [x] 1.5 Restsuche: kein Groovy-Code setzt mehr `stepActionMessage`, `userMessage`, `moveBlockedReason`, `stepActionStatus`,
  `stepActionFailed` oder `stepActionSucceeded`

## 2. Frontend

- [x] 2.1 `pluginErrorMessages.ts`: Meldungen für die zehn Codes, Funktion für Code und `params` nach design.md, deutsche Texte in
  `de.json`
- [x] 2.2 `workflowApi.ts`: `PackageActionResult` und `getStepActionFailureMessage` nach design.md, `isStepActionFailed` und
  Altfelder entfallen
- [x] 2.3 `Board.tsx` und weitere Aufrufer von `move` und `create` lesen die neuen Felder. Restsuche nach den entfallenen
  Feldnamen unter `src/`
- [x] 2.4 `WorkflowBoardService`: `contentPaths` und `contentTypes` je Paket nach Position ausgerichtet, leerer Typ statt
  Herausfiltern, damit das Board den abgelehnten Pfad wie der Server nennt

## 3. Tests

- [x] 3.1 Unit-Specs zu Schritt-Aktion, `StepRuleService` und `movePackage`: Code und `params` je Fall aus design.md
- [x] 3.2 `WorkflowPackageApiSpec`: Übergang nicht erlaubt mit `MOVE_TRANSITION_NOT_ALLOWED`, Inhaltsregel mit
  `MOVE_CONTENT_NOT_ALLOWED` und Publish-Schritt ohne Inhalte mit `STEP_ACTION_NO_CONTENT` beim Verschieben und Anlegen
- [x] 3.3 Frontend: `pluginErrorMessages.test.ts` für die neuen Codes, Tests zu `getStepActionFailureMessage`
- [x] 3.4 `WorkflowBoardServiceSpec`: Paket mit gemischten Anhängen, Pfade und Typen bleiben nach Position ausgerichtet

## 4. Dokumentation

- [x] 4.1 `docs/API_CONTRACT.md`: Antwortfelder von `workflow-package/move` und `workflow-package/create` nach dem neuen Stand mit
  den Codes
- [x] 4.2 Beschreibung der Schritt-Aktionen und Übergänge in `docs/` nach dem neuen Stand, dazu `FUNCTIONAL_SPEC.md` und
  `I18N.md`, die Meldungen vom Server beschreiben

## 5. Gesamtprüfung

- [x] 5.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, Frontend nach „Frontend-Build“
- [x] 5.2 Frontend bauen und nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen
- [x] 5.3 `./gradlew integrationTest` vollständig grün, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`
