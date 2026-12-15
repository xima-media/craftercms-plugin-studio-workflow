# Tasks

## 1. Backend

- [x] 1.1 `dao/WorkflowDao.groovy` und `dao/WorkflowStepDao.groovy` löschen. Prüfen, dass `grep -rnE "WorkflowStepDao|WorkflowDao\b" authoring/scripts` nichts mehr findet
- [x] 1.2 In `StepActionType` `fromLegacyFlags`, `toLegacyFlags` und `asBool` entfernen, in `WorkflowDefinitionSupport.resolveActionType` den Rückgriff auf die Legacy-Flags. `StepActionType` bekommt Docs nach den Kommentar-Regeln der `CLAUDE.md`, `resolveActionType` reicht danach nur noch weiter und bleibt nach diesen Regeln ohne Doc. In `StepRuleJson` entfällt `encodeStringList`, das nur `WorkflowStepDao` benutzte. Prüfen, dass `grep -rn "LegacyFlags" authoring/scripts` nichts mehr findet
- [x] 1.3 In `StepRuleJson` die Rückfälle von `parseRoleRule` und `parseContentRule` auf die snake_case-Spalten der Tabelle und auf flache camelCase-Felder entfernen, ebenso `decodeStringList`. Ein Schritt ohne `roleRule` bzw. `contentRule` gilt als ohne Einschränkung. Prüfen, dass `grep -rnE "role_rule|content_rule|roleRuleMode|contentRuleMode" authoring/scripts/classes` nur noch `SchemaMigrator` findet

## 2. Frontend

- [x] 2.1 In `stepActions.ts` `stepActionTypeFromLegacy` entfernen, in `api/adminApi.ts` die vier veralteten Felder `actionRequestPublishStaging`, `actionRequestPublishLive`, `actionPublishStaging` und `actionPublishLive`, in `WorkflowEditorDialog.tsx` den Rückgriff in `mapDetailSteps` und den Import. Typecheck und Unit-Tests laufen laut Abschnitt „Frontend-Build“ der `CLAUDE.md` fehlerfrei

## 3. Schema

- [x] 3.1 In `SchemaMigrator` `applyV019` und den Ready-Check `legacyWorkflowTablesRemoved` wie in `design.md` beschrieben anlegen, `LATEST_SCHEMA_VERSION` auf 19 setzen und den Check in die Bedingung von V019, in `isSchemaReady` und in `getStatus` aufnehmen
- [x] 3.2 In `SchemaMigrator` die Bedingungen von V007, V008 und V009 auf die Version reduzieren und `stepActionColumnsReady`, `stepActionTypeColumnsReady` und `stepAllowAddPackageColumnReady` samt Verwendung entfernen. `stepRulesColumnsReady` wird zu `contentRefContentTypeReady`, `applyV012` ändert `wf_workflow_step` nur, wenn die Tabelle existiert
- [x] 3.3 `authoring/scripts/sql/crafter-workflow/V019__remove_legacy_workflow_tables.sql` als Abbild von `applyV019` anlegen, im Aufbau wie `V018__remove_package_links.sql`
- [x] 3.4 Docs bereinigen: in `docs/DATABASE_SCHEMA.md` die beiden Tabellen aus ER-Diagramm, Gruppierung und Tabellenreferenz entfernen, den Absatz unter „Workflow definitions (not in this schema)“ anpassen, V001, V007, V008, V009 und V012 in der Versionsübersicht mit „removed again in V019“ kennzeichnen, V019 ergänzen, den Bereich `V001 … V018` nachziehen und die Zeile `wf_stage` unter „Prior design draft names“ entfernen. In `docs/ARCHITECTURE_DIAGRAM.md` V019 an die Kette anhängen und V012 umbenennen, in `docs/CANONICAL_MODEL.md` die beiden Legacy-Zeilen, in `docs/WORKFLOW_DEFINITIONS.md` die Erwähnungen der Tabellen, in `docs/GROOVY_SANDBOX.md` das Tabellenbeispiel, in `docs/README.md` und im `README.md` des Plugins die Schema-Version. Prüfen, dass `grep -rnE "wf_workflow_step|wf_workflow\b" docs` nur noch die Schema-Historie findet

## 4. Verifikation

- [x] 4.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laufen laut den Abschnitten „Frontend-Build“ und „Änderung ins laufende Crafter bringen“ der `CLAUDE.md` fehlerfrei durch
- [x] 4.2 Laut Abschnitt „Änderung prüfen“ der `CLAUDE.md`: Der Schema-Status meldet Version 19 und `installed: true`, die Smoke-Suite und die Suite `24-mutations-admin` sind grün, die Logs zeigen keine Exception, `wf_workflow` und `wf_workflow_step` existieren nicht mehr
- [x] 4.3 Der Entwickler prüft im Studio, dass der Workflow-Editor die Aktionen bestehender Schritte unverändert anzeigt und speichert
