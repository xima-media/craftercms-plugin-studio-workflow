# Design

## Context

V001 legt `wf_workflow` und `wf_workflow_step` an, V007, V008, V009 und V012 ergänzen Spalten an `wf_workflow_step`. V012 ergänzt außerdem `content_type` an `wf_workflow_package_content_ref`, und diese Spalte wird weiter genutzt. Fremdschlüssel auf die beiden Tabellen gibt es nicht.

Die Migrationskette in `SchemaMigrator.migrateIfNeeded` führt eine Migration aus, wenn die Version fehlt oder ihr Ready-Check scheitert. Die Checks für V007, V008, V009 und V012 prüfen Spalten an `wf_workflow_step`. Dieselben Checks verlangen `isSchemaReady` und `getStatus`.

## Goals / Non-Goals

**Goals:**
- Nach dem Change gibt es im Code, im Schema und in den Docs weder die beiden Tabellen noch die alten Ja/Nein-Felder der Schritt-Aktionen.
- Bestehende und neue Installationen kommen über dieselbe Versionsfolge zum selben Schema.

**Non-Goals:**
- Keine Bereinigung der Migrationshistorie. V001 und die SQL-Abbilder V007 bis V012 bleiben, wie V005 und V011 nach V017.
- Keine Änderung an `scripts/install-workflow-schema.sh`.
- Keine Änderung an den Request-Aktionen, das übernimmt `remove-request-publish-step-actions`.

## Decisions

### V019 entfernt beide Tabellen

`applyV019` führt `DROP TABLE IF EXISTS` für `wf_workflow_step` und `wf_workflow` aus. Ein Ready-Check `legacyWorkflowTablesRemoved` prüft, dass keine der beiden Tabellen existiert. Er gehört zur Bedingung von V019, zu `isSchemaReady` und zu `getStatus`. `LATEST_SCHEMA_VERSION` wird 19. `V019__remove_legacy_workflow_tables.sql` ist das Abbild für den Bootstrap per Shell.

### V007, V008, V009 laufen nur noch nach Version

Nach V019 scheitern deren Ready-Checks auf jeder Installation, und die Kette würde versuchen, Spalten an einer nicht mehr vorhandenen Tabelle anzulegen. Die Bedingungen werden deshalb auf `current < 7`, `< 8` und `< 9` reduziert, mit demselben Kommentar wie bei V005 und V011. Die Checks `stepActionColumnsReady`, `stepActionTypeColumnsReady` und `stepAllowAddPackageColumnReady` entfallen samt ihrer Verwendung in `isSchemaReady` und `getStatus`.

### V012 prüft nur noch die Spalte, die bleibt

`stepRulesColumnsReady` wird zu einem Check nur auf `content_type` an `wf_workflow_package_content_ref`, unter neuem Namen `contentRefContentTypeReady`. Er bleibt Bedingung von V012 und Teil von `isSchemaReady` und `getStatus`. `applyV012` ändert `wf_workflow_step` nur, wenn die Tabelle existiert. So kann V012 auf einer Installation ab V019 die fehlende Spalte nachziehen, ohne an der entfernten Tabelle zu scheitern.

Alternative verworfen: V012 ebenfalls nur nach Version laufen lassen. Dann würde eine fehlende Spalte `content_type` nicht mehr repariert, obwohl der Code sie braucht.

### Aktionswert nur noch aus `actionType`

`WorkflowDefinitionSupport.resolveActionType` gibt `StepActionType.normalize(step?.actionType)` zurück. Im Frontend ersetzt `normalizeStepActionType(step.actionType)` in `mapDetailSteps` den Rückgriff auf `stepActionTypeFromLegacy`. Docs der bearbeiteten Einheiten werden nach den Kommentar-Regeln der `CLAUDE.md` nachgezogen.

## Risks / Trade-offs

- [Eine Installation hat noch Daten in `wf_workflow` oder `wf_workflow_step`] → Sie stammen aus der Upstream-Zeit und werden nicht gelesen. Wer sie sichern will, exportiert die Tabellen vor dem Update.
- [Groovy-Fehler fallen erst zur Laufzeit auf] → Nach `update.sh` Schema-Status abfragen und die Smoke-Suite laufen lassen.
- [Verwaiste Verweise] → `grep -rnE "WorkflowStepDao|WorkflowDao\b|LegacyFlags|FromLegacy|wf_workflow_step|wf_workflow\b"` über `authoring/scripts/classes`, `src/packages/*/src` und `docs`. Treffer dürfen nur noch `SchemaMigrator` (V001, V007 bis V012, V019) und die Schema-Historie in den Docs betreffen.

## Migration Plan

Nach `update.sh` führt `SchemaMigrator` V019 beim nächsten Zugriff aus, weil `isSchemaReady` die Version 19 verlangt. Danach meldet der Schema-Status Version 19 und `installed: true`. Einen Rollback gibt es nicht.
