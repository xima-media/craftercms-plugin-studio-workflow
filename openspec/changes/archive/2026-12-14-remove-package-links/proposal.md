# Proposal

## Why

Ein externer Link an einem Paket bringt keinen Mehrwert: Er wird nicht veröffentlicht, keine Schrittregel prüft ihn, und eine URL lässt sich genauso in die Beschreibung des Pakets schreiben. Anlegen lässt sich ein Link heute ohnehin nicht, weder in der Oberfläche noch über die API. Lesen, Zählen, Anzeigen und Entfernen sind aber noch verdrahtet, ebenso die Tabelle. Der Rest wird deshalb vollständig entfernt.

## What Changes

- **BREAKING** `workflow-package/get` liefert kein Feld `links` mehr, `workflow-package/details` an den Anhängen kein Feld `_type` mehr.
- **BREAKING** `workflow-package/remove-attachment` kennt den Parameter `attachmentType` nicht mehr und entfernt nur noch Inhaltsreferenzen.
- Backend: `WorkflowPackageAttachmentDao` verliert `findLinks`, `findLinkById` und `deleteLink`. `WorkflowPackageService` liest keine Links mehr und kennt beim Entfernen und im Audit-Text keinen Link-Zweig mehr. `WorkflowPackageDao.countAttachments` zählt nur noch Inhaltsreferenzen.
- Frontend: `removeAttachment` verliert den Parameter `attachmentType`, `BoardCard` die Unterscheidung nach `_type` und den Anzeigezweig für Anhänge, die weder Inhalt noch Static Asset sind. `CardDetailsRecord` verliert `_type`.
- Datenbank: Eine neue Migration V018 entfernt die Tabelle `wf_workflow_package_link`. V001 bleibt als Historie unverändert.
- Docs und Testsuiten werden bereinigt, darunter der nie umgesetzte Endpunkt `workflow-package/attach-link`.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Die bestehenden Specs `audit-log` und `package-due-date` beschreiben keine Anhänge, deshalb setzt der Change `skip_specs: true`.

## Impact

- Backend: `WorkflowPackageAttachmentDao`, `WorkflowPackageDao`, `WorkflowPackageService`, REST `workflow-package/remove-attachment`, `SchemaMigrator`.
- Frontend: `api/workflowApi.ts`, `components/BoardCard.tsx`, `types/CardDetailsRecord.tsx`, `utils/attachmentUtils.ts`.
- Datenbank: Tabelle `wf_workflow_package_link` entfällt. Zeilen kann es nur aus der Upstream-Zeit oder per Hand in lokalen Entwicklungsinstallationen geben, eine Übernahme in die Beschreibung ist nicht vorgesehen.
- Docs: `API_CONTRACT.md`, `FUNCTIONAL_SPEC.md`, `CANONICAL_MODEL.md`, `DATABASE_SCHEMA.md`, `ARCHITECTURE_DIAGRAM.md`, `AUTHORIZATION.md` und `README.md` unter `docs/`, dazu das Migrationsziel im `README.md` des Plugins.
- Tests: `scripts/tests/endpoints.manifest.json`, `scripts/tests/README.md`, Suite `20-mutations-workflow-package.sh`.
- Nicht betroffen: Inhaltsreferenzen samt Static Assets, Schrittregeln, Kommentare und Audit-Einträge, die früher entfernte Links nennen.
