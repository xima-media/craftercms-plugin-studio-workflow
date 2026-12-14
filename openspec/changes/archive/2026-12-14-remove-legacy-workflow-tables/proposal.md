# Proposal

## Why

Workflows und ihre Schritte liegen als JSON in der Site-Config. Die Tabellen `wf_workflow` und `wf_workflow_step` aus der Zeit davor stehen noch im Schema, ebenso die DAOs dazu und eine Auswertung alter Ja/Nein-Felder für Schritt-Aktionen. Nichts davon wird zur Laufzeit benutzt, es muss aber bei jeder Änderung an den Schritt-Aktionen mitgepflegt werden. Der folgende Change `remove-request-publish-step-actions` würde sonst einen Workaround brauchen, nur damit eine unbenutzte DAO weiter kompiliert.

## What Changes

- Backend: `WorkflowDao` und `WorkflowStepDao` entfallen.
- Backend: Die Auswertung der alten Aktions-Felder entfällt. `StepActionType` verliert `fromLegacyFlags`, `toLegacyFlags` und `asBool`, `WorkflowDefinitionSupport.resolveActionType` liest nur noch `actionType`.
- Frontend: `stepActionTypeFromLegacy` und die als veraltet markierten Felder `actionRequestPublishStaging`, `actionRequestPublishLive`, `actionPublishStaging` und `actionPublishLive` in `WorkflowStepDto` entfallen. Der Workflow-Editor liest nur noch `actionType`.
- Datenbank: Eine neue Migration V019 entfernt die Tabellen `wf_workflow` und `wf_workflow_step`. V001, V007, V008, V009 und V012 bleiben als Historie erhalten.
- Docs werden bereinigt.

Am Verhalten des Plugins ändert sich nichts. Eine Definition mit alten Ja/Nein-Feldern statt `actionType` wird danach als Schritt ohne Aktion gelesen, solche Definitionen gibt es in den bekannten Installationen nicht.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Der Change ändert kein beobachtbares Verhalten und setzt deshalb `skip_specs: true`.

## Impact

- Backend: `dao/WorkflowDao.groovy`, `dao/WorkflowStepDao.groovy`, `model/StepActionType.groovy`, `util/WorkflowDefinitionSupport.groovy`, `db/SchemaMigrator.groovy`, dazu `util/StepRuleJson.groovy`, dessen `encodeStringList` nur `WorkflowStepDao` benutzte und dessen Rückfälle auf die Spalten der Tabelle und auf flache Regelfelder entfallen.
- Frontend: `stepActions.ts`, `api/adminApi.ts`, `WorkflowEditorDialog.tsx`, dazu `consts.ts`, dessen Kommentar zur Längengrenze von Schrittnamen auf `wf_workflow_step.name` verwies.
- Datenbank: neue Migration V019 samt Abbild `V019__remove_legacy_workflow_tables.sql`. Bestehende Daten in den beiden Tabellen gibt es nur aus der Upstream-Zeit, eine Übernahme ist nicht nötig.
- Docs: `DATABASE_SCHEMA.md`, `CANONICAL_MODEL.md`, `WORKFLOW_DEFINITIONS.md`, `ARCHITECTURE_DIAGRAM.md`, `GROOVY_SANDBOX.md`, `docs/README.md` und das `README.md` des Plugins.
- Nicht betroffen: `wf_workflow_package` mit seinen Spalten `workflow_id` und `workflow_step_id`, die auf die IDs der JSON-Definitionen verweisen. Das Bootstrap-Skript `scripts/install-workflow-schema.sh` bleibt unangetastet, es ist laut `CLAUDE.md` nicht auf diese Umgebung abgestimmt.
