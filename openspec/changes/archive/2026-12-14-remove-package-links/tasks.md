# Tasks

## 1. Backend

- [x] 1.1 In `WorkflowPackageAttachmentDao` `findLinks`, `findLinkById`, `deleteLink` und `toLink` entfernen und das Klassen-Doc auf Inhaltsreferenzen beschränken. Prüfen, dass `grep -rn "package_link" authoring/scripts/classes` nur noch `SchemaMigrator` findet
- [x] 1.2 In `WorkflowPackageDao.countAttachments` die Zählung der Links entfernen, `attachments` zählt nur noch Inhaltsreferenzen
- [x] 1.3 In `WorkflowPackageService` das Feld `links` aus `getPackage` und das Feld `_type` aus `getAttachmentsForUi` und der Einzelabbildung der Inhaltsreferenz entfernen, in `removeAttachment` und `resolveAttachmentLabel` den Parameter `attachmentType` samt Link-Zweig. Der Audit-Text lautet immer `Removed content "…"`
- [x] 1.4 Im REST-Script `workflow-package/remove-attachment.get.groovy` das Lesen von `attachmentType` entfernen und den Service-Aufruf anpassen
- [x] 1.5 Docs zum Backend und zur API bereinigen: in `docs/API_CONTRACT.md` den Abschnitt `attach-link`, das Feld `links` in der Antwort von `workflow-package/get` und den Parameter `attachmentType` von `remove-attachment`, in `docs/FUNCTIONAL_SPEC.md` den Punkt „Attach external links", den Schritt „External link" in C3 und „links" in „View details", in `docs/CANONICAL_MODEL.md` `WorkflowPackageLink`, die externen Links und den Knoten `LK` in den Diagrammen, in `docs/README.md` die Links im Datenmodell, im Diagramm und in der Feature-Tabelle. Prüfen, dass `grep -rniE "external link|attach-link|WorkflowPackageLink|attachmentType" docs` nichts mehr findet

## 2. Frontend

- [x] 2.1 In `api/workflowApi.ts` den Parameter `attachmentType` von `removeAttachment` entfernen, in `BoardCard` die Unterscheidung nach `_type` in `handleRemoveAttachment` und das explizite `'content'` in `handleRemoveContentItem`
- [x] 2.2 In `BoardCard` den letzten Zweig der Anhangsverarbeitung entfernen, der eine URL ohne Inhaltspfad als Dokument zeigt, und in `types/CardDetailsRecord.tsx` das Feld `_type`
- [x] 2.3 In `utils/attachmentUtils.ts` `resolveAttachmentLinkUrl` entfernen und den Datei-Header anpassen. Typecheck und Unit-Tests laufen laut Abschnitt „Frontend-Build" der `CLAUDE.md` fehlerfrei

## 3. Schema

- [x] 3.1 In `SchemaMigrator` `applyV018` und den Ready-Check `packageLinkTableRemoved` wie in `design.md` beschrieben anlegen, `LATEST_SCHEMA_VERSION` auf 18 setzen und den Check in die Bedingung von V018, in `isSchemaReady` und in `getStatus` aufnehmen
- [x] 3.2 `authoring/scripts/sql/crafter-workflow/V018__remove_package_links.sql` als Abbild von `applyV018` anlegen
- [x] 3.3 In `docs/DATABASE_SCHEMA.md` `wf_workflow_package_link` aus ER-Diagramm, Gruppierung und Tabellenreferenz entfernen, V001 in der Versionsübersicht mit „removed again in V018" kennzeichnen, V018 ergänzen und den Bereich `V001 … V017` nachziehen

## 4. Testsuiten

- [x] 4.1 In `scripts/tests/endpoints.manifest.json` den Eintrag `workflow-package/attach-link` und den Parameter `attachmentType` von `remove-attachment` entfernen, in `scripts/tests/README.md` `attach-link` aus den nicht umgesetzten Endpunkten streichen, in `suites/20-mutations-workflow-package.sh` `attachmentType=content` entfernen. Prüfen, dass `grep -rniE "attach-link|attachmentType" scripts/tests` nichts mehr findet

## 5. Verifikation

- [x] 5.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laufen laut den Abschnitten „Frontend-Build" und „Änderung ins laufende Crafter bringen" der `CLAUDE.md` fehlerfrei durch
- [x] 5.2 Laut Abschnitt „Änderung prüfen" der `CLAUDE.md`: Der Schema-Status meldet Version 18 und `installed: true`, die Smoke-Suite ist grün, die Logs zeigen keine Exception, `workflow-package/get` liefert kein Feld `links` mehr und `wf_workflow_package_link` existiert nicht mehr
- [x] 5.3 Der Entwickler prüft im Studio, dass Paketdetails, Anhang-Badge und das Entfernen einer Inhaltsreferenz unverändert funktionieren
