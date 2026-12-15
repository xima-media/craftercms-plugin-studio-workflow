# Proposal

## Why

Das Aktionsmenü eines Pakets bietet „Prüfung anfordern“, „Einreichung ablehnen“ und „Veröffentlichen“ an. Die Einträge öffnen direkt Studios Dialoge für die angehängten Inhalte und gehen damit am Workflow vorbei: Freigabe und Veröffentlichung laufen über die Schritte des Boards. Die drei Einträge werden vollständig entfernt.

In Version 1.0.0 wird das Aktionsmenü insgesamt nicht verwendet. Es wird deshalb auf dem Board ausgeblendet, sein Code bleibt aber vollständig erhalten, damit es in einer späteren Version wieder eingeblendet werden kann.

## What Changes

- Frontend: Das Aktionsmenü in `CardActions.tsx` verliert die Einträge „Prüfung anfordern“, „Einreichung ablehnen“ und „Veröffentlichen“ samt Handlern, der Sichtbarkeitslogik über `availableActionsMap` der angehängten Inhalte und dem zweiten Trenner vor „Paket archivieren“. Die Übersetzungen der drei Einträge entfallen.
- „Neue Seite“, „Neue Komponente“, „Vorhandener Inhalt“ und „Paket archivieren“ bleiben im Code unverändert.
- Frontend: `BoardCard.tsx` blendet das Aktionsmenü über die Konstante `SHOW_PACKAGE_ACTIONS = false` aus, im Kartenkopf und in der Toolbar des Paketdialogs. `CardActions.tsx` bleibt bis auf den Rückbau oben unverändert.
- Build: Beide Rollup-Configs setzen `treeshake.moduleSideEffects` so, dass externe Module ohne benutzte Bindings entfallen. Sonst bleiben die Studio-Imports einer ausgeblendeten Komponente als nackte Imports im Bundle, und Studio kann das Plugin nicht mehr laden.
- Bypass Guard: `resolvePublishAction` und `dialogFingerprint` prüfen das Feld `isRequestPublish` im Dialog-Payload nicht mehr. Nur der entfernte Eintrag „Prüfung anfordern“ hat es gesetzt, Studio schreibt es nicht in den Payload. Einreichungen erkennt der Guard weiterhin über `availableActionsMap.publish` der Items.
- Studios eigene Dialoge zum Veröffentlichen, Einreichen und Ablehnen bleiben erreichbar und werden wie bisher vom Bypass Guard geprüft.
- Die Docs werden bereinigt. `docs/POTENTIAL_REQUIREMENTS.md` entfällt, die Gap-Analyse ist durch die eigenen Anforderungen in `docs/` überholt und beschreibt noch Publish- und Review-Aktionen aus dem Paket.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Keine bestehende Spec beschreibt das Aktionsmenü, und die Anforderungen an den Bypass Guard bleiben unverändert. Der Change setzt deshalb `skip_specs: true`.

## Impact

- Build: `crafterwf-board-components/rollup.config.js`, `crafterwf-app/rollup.config.js`.
- Frontend: `components/BoardCard.tsx`, `components/CardActions.tsx`, `components/workflowBypass/WorkflowBypassGuard.tsx`, `i18n/translations/de.json`.
- Docs: `docs/README.md`, `docs/FUNCTIONAL_SPEC.md`, `docs/AUTHORIZATION.md`, `docs/AUDIT_LOG.md`, `docs/WORKFLOW_BYPASS_GUARD.md`, `docs/WORKFLOW_DEFINITIONS.md`, `docs/POTENTIAL_REQUIREMENTS.md` (gelöscht).
- Oberfläche: Solange das Menü ausgeblendet ist, lassen sich Inhalte nur noch über die REST-API an ein Paket hängen, und ein Paket wird nur noch über einen Schritt mit der Aktion `archive_package` oder über die REST-API archiviert. Das ist für Version 1.0.0 gewollt. Entfernen angehängter Inhalte bleibt in den Paketdetails möglich.
- Backend, REST-API und Datenbank: nicht betroffen.
