# Tasks

## 1. Frontend entfernen

- [x] 1.1 `components/dashboard/MyUnpublishedWorkDashlet.tsx`, `components/dashboard/dashletCommons.tsx` und `hooks/useDashletFilterState.ts` löschen
- [x] 1.2 `components/projectTools/WorkflowPackageBuilderSection.tsx`, `packageBuilder.ts`, `assetCategories.ts`, `api/packageBuilderApi.ts` und `utils/packageBuilderSelection.ts` löschen
- [x] 1.3 Die Unit-Tests `packageBuilder.test.ts` und `utils/packageBuilderSelection.test.ts` löschen und aus dem Script `test:unit` in `package.json` von `crafterwf-board-components` nehmen
- [x] 1.4 In `WorkflowEditorDialog` Imports, State, Laden, Validierung, Speichern und das Accordion des Package Builders entfernen, ebenso die Felder `packageBuilder` in `api/adminApi.ts`
- [x] 1.5 In `index.tsx` Import, Widget-Eintrag und Export von `MyUnpublishedWorkDashlet` entfernen
- [x] 1.6 Die Schlüssel `assetCategories.*`, `dashletCommons.*`, `myUnpublishedWorkDashlet.*`, `packageBuilder.*`, `packageBuilderSelection.*`, `workflowEditorDialog.packageBuilder` und `workflowPackageBuilderSection.*` aus `i18n/translations/de.json` entfernen und prüfen, dass `translations.test.ts` keine verwaisten Schlüssel meldet

## 2. Backend entfernen

- [x] 2.1 `service/PackageBuilderService.groovy`, `util/PackageBuilderJson.groovy`, `dao/StudioItemDao.groovy` und `model/AssetCategory.groovy` löschen und die Verdrahtung in `WorkflowContext` entfernen
- [x] 2.2 Den REST-Ordner `package-builder/` löschen
- [x] 2.3 `packageBuilder` aus `WorkflowDefinitionService`, `WorkflowDefinitionSupport`, `WorkflowAdminService` und `admin/workflow/save.post.groovy` entfernen
- [x] 2.4 `WorkflowPackageDao.insertAtEndInTransaction` und `WorkflowPackageAttachmentDao.insertContentRefInTransaction` entfernen und prüfen, dass `grep -rn "PackageBuilder\|StudioItemDao\|InTransaction" authoring/scripts` nur noch `WorkflowDb.inTransaction` und dessen übrige Nutzer findet
- [x] 2.5 Die Beschreibung von V016 in `V016__content_ref_path_index.sql` und `SchemaMigrator` so ändern, dass sie den Index nicht mehr dem Dashlet zuschreibt

## 3. Tests und Dokumentation

- [x] 3.1 Die Suiten `13-read-package-builder.sh` und `26-mutations-package-builder.sh` löschen, ihre Aufrufe aus `run-all.sh`, ihre Einträge aus `endpoints.manifest.json` und `scripts/tests/README.md` sowie die Package-Builder-Fälle aus `90-negative.sh` entfernen
- [x] 3.2 Den Package Builder aus `docs/WORKFLOW_DEFINITIONS.md`, `docs/API_CONTRACT.md`, `docs/FUNCTIONAL_SPEC.md`, `docs/README.md` und `docs/DATABASE_SCHEMA.md` entfernen und prüfen, dass `grep -rni "package.builder\|unpublished work dashlet"` außerhalb von `openspec/` und `analyse/` nichts mehr findet

## 4. Verifikation

- [x] 4.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laut `CLAUDE.md` laufen fehlerfrei durch, die Smoke-Suite laut Abschnitt „Änderung prüfen" ist grün
- [x] 4.2 Der Entwickler prüft im Studio, dass der Workflow-Editor einen Workflow ohne Package-Builder-Abschnitt speichert
