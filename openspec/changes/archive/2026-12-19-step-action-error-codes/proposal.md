## Why

`workflow-package/move` und `workflow-package/create` melden einen Fehlschlag der Schritt-Aktion und ein blockiertes
Verschieben mit englischem Servertext in `stepActionMessage`, `userMessage` und `moveBlockedReason`. Das Board zeigt
diesen Text unverändert an. Nach dem Vertrag sieht der Benutzer nur Texte, die das Frontend aus einem Code bildet. Das
Frontend liest dazu Felder in mehreren Schreibweisen (`step_action_failed`, `user_message`, `message`), die der Server
nie sendet. Ein Verschieben, das an den erlaubten Übergängen scheitert, meldet außerdem den Text der Inhaltsregel, weil
die Meldung unter einem Schlüssel übergeben wird, den die Antwort nicht liest.

## What Changes

- **BREAKING** Ein Fehlschlag der Schritt-Aktion steht in `result.stepActionError` mit `code` und `params`, dazu
  `reverted` und `workflowStepId`. `stepActionFailed`, `stepActionStatus`, `stepActionMessage`, `userMessage` und
  `stepActionSucceeded` entfallen.
- **BREAKING** Ein blockiertes Verschieben steht in `result.moveBlocked` mit `code` und `params` statt `moveBlocked:
  true` mit `moveBlockedReason`. Es bleibt eine Erfolgsantwort, das Paket bleibt stehen.
- Neue Codes: `STEP_ACTION_STAGING_DISABLED`, `STEP_ACTION_NO_CONTENT`, `STEP_ACTION_PUBLISH_NOT_PERMITTED`, `STEP_ACTION_PUBLISH_FAILED`,
  `STEP_ACTION_INVALID_SUCCESS_STEP`, `STEP_ACTION_REMOVE_FAILED`, `STEP_ACTION_LOOP`, `STEP_ACTION_FAILED` sowie
  `MOVE_TRANSITION_NOT_ALLOWED` und `MOVE_CONTENT_NOT_ALLOWED`.
- Ein am Übergang blockiertes Verschieben meldet `MOVE_TRANSITION_NOT_ALLOWED` statt der Meldung der Inhaltsregel.
- Das Board übersetzt beide über dieselbe Meldungstabelle wie `formatPluginApiError`. Die Altfelder im Frontend
  entfallen.
- Audit-Einträge behalten ihre Texte.

## Capabilities

### New Capabilities

### Modified Capabilities

- `rest-endpoints`: Anlegen und Verschieben melden Fehlschläge der Schritt-Aktion und blockiertes Verschieben mit Code.

## Impact

- Groovy: `WorkflowStepActionService`, `StepActionOutcome`, `StepRuleService`, `WorkflowPackageService` (DTOs),
  `ApiErrorCode`.
- Frontend: `workflowApi.ts` (`PackageActionResult`, `getStepActionFailureMessage`), `Board.tsx`,
  `pluginErrorMessages.ts`, `de.json`, Aufrufer von `createPackage`.
- Tests: Specs zu `movePackage`, `createPackage` und `StepRuleService`, `WorkflowPackageApiSpec` mit `TestFixtures`,
  Frontend-Tests.
- Docs: `docs/API_CONTRACT.md` (Antwortfelder von `move` und `create`), Beschreibung der Schritt-Aktionen und Übergänge in
  `docs/WORKFLOW_DEFINITIONS.md`, `docs/FUNCTIONAL_SPEC.md` und `docs/I18N.md`.
