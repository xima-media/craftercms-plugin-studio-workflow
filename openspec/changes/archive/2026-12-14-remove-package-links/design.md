# Design

## Context

Links hängen an Paketen über die Tabelle `wf_workflow_package_link`, angelegt in V001. Einen schreibenden Weg gibt es nicht: `workflow-package/attach-link` ist dokumentiert, aber nie als REST-Script umgesetzt, und die Oberfläche bietet keinen Menüpunkt dafür. Gelesen wird die Tabelle an drei Stellen: `getPackage` (Feld `links`), `getAttachmentsForUi` (Anhänge mit `_type: 'link'`) und `countAttachments` (Badge auf der Karte). Entfernt wird über `remove-attachment` mit `attachmentType=link`. Motivation und Umfang stehen in `proposal.md`.

Das Schema wird über `SchemaMigrator` aufgebaut. `isSchemaReady` und `getStatus` prüfen dieselben Ready-Checks, `getStatus` speist die Anzeige unter Project Tools → Crafter Workflow. Weil es mehrere lokale Installationen gibt, läuft das Entfernen über eine Migration, wie bei V017.

## Goals / Non-Goals

**Goals:**

- Nach dem Change gibt es im Code, im Schema und in den Docs keine Links an Paketen mehr.
- Inhaltsreferenzen und Static Assets verhalten sich unverändert.

**Non-Goals:**

- Keine Übernahme bestehender Links in die Beschreibung des Pakets.
- Keine Bereinigung der Migrationshistorie. V001 bleibt, wie V005 und V011 nach V017.
- Kein Löschen von Audit-Einträgen. Einträge der Form `Removed link "…" from package "…"` sind Operationen am Paket (`package_modified`) und bleiben als Historie.
- Keine Änderung am Verhalten von `remove-attachment` bei unbekannter ID. Es schreibt dann wie heute einen Audit-Eintrag mit der ID als Label.

## Decisions

### Schema: V018 entfernt die Tabelle, V001 bleibt

`applyV018` führt `DROP TABLE IF EXISTS wf_workflow_package_link` aus. Ein Ready-Check `packageLinkTableRemoved` prüft, dass die Tabelle nicht existiert. Er gehört zur Bedingung von V018 (`current < 18 || !packageLinkTableRemoved(sql)`), zu `isSchemaReady` und zu `getStatus`. `LATEST_SCHEMA_VERSION` wird 18. `V018__remove_package_links.sql` ist das Abbild für den Bootstrap per Shell.

V001 läuft nur bei `current < 1`, legt die Tabelle also auf einer bestehenden Installation nicht neu an. Eine neue Installation legt sie in V001 an und entfernt sie in V018, dieselbe Versionsfolge wie bei bestehenden Installationen.

### API: Felder und Parameter entfallen statt leer zu bleiben

`getPackage` verliert das Feld `links`, `getAttachmentsForUi` das Feld `_type`. Ein dauerhaft leeres `links` oder ein konstantes `_type: 'content'` würde ein Konzept vortäuschen, das es nicht mehr gibt. Die einzigen Konsumenten sind das eigene Frontend und die Testsuiten, beide werden mit angepasst.

`remove-attachment` liest `attachmentType` nicht mehr. Ein Aufrufer, der den Parameter weiter mitschickt, wird nicht abgewiesen, der Wert wird ignoriert. `WorkflowPackageService.removeAttachment` verliert den Parameter, der Audit-Text lautet immer `Removed content "…" from package "…"`.

### Frontend

`removeAttachment` in `workflowApi.ts` verliert `attachmentType`. In `BoardCard` fällt `handleRemoveAttachment` auf den direkten Aufruf zurück, und in der Verarbeitung von `details.attachments` entfällt der letzte Zweig, der eine Anhangs-URL ohne Inhaltspfad als Dokument zeigt. Er greift nur für externe URLs.

`attachmentUtils.ts` verliert `resolveAttachmentLinkUrl`, das nur `resolveAttachmentUrl` weiterreicht und nirgends genutzt wird. Der Datei-Header nennt Links nicht mehr. Die übrigen Helfer bleiben, weil sie Preview-URLs von Inhaltsreferenzen und Static Assets auflösen.

## Risks / Trade-offs

- [Bestehende Links gehen verloren] → Es gab keinen Weg, sie im Plugin anzulegen. Wer eine Installation mit Upstream-Daten hat, kann vor dem Update `SELECT * FROM wf_workflow_package_link` sichern.
- [Verwaiste Verweise] → Typecheck über `tsc`, dazu `grep -rniE "package_link|attach-link|attachmentType|findLinks|_type"` über `authoring/scripts`, `src/packages/*/src`, `scripts/tests` und `docs`. Treffer dürfen nur noch V001, V018, deren Abbilder und fachfremde Bedeutungen betreffen.
- [Groovy-Fehler erst zur Laufzeit] → Nach `update.sh` Schema-Status abfragen und die Smoke-Suite laufen lassen.

## Migration Plan

Nach `update.sh` führt `SchemaMigrator` V018 beim nächsten Zugriff aus, weil `isSchemaReady` die Version 18 verlangt. Danach meldet der Schema-Status Version 18 und `installed: true`. Einen Rollback gibt es nicht, die Links sind nach V018 gelöscht.
