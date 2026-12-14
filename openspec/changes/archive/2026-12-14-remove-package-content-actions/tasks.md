# Tasks

## 1. Aktionsmenü

- [x] 1.1 In `components/CardActions.tsx` die Einträge „Prüfung anfordern“, „Einreichung ablehnen“ und „Veröffentlichen“ mit `handleRequestReviewOfContent`, `handleRejectContent` und `handlePublishContent`, die Flags `hasItems`, `hasItemsForReview`, `hasItemsInReview` und `hasItemsForPublish`, den zweiten `Divider`, die Messages `requestReview`, `rejectSubmission` und `publish` sowie die Imports `showPublishDialog`, `closePublishDialog`, `showRejectDialog` und `closeRejectDialog` entfernen und das Doc der Komponente auf Hinzufügen und Archivieren beschränken. Prüfen, dass `grep -nE "Publish|Reject|requestReview|hasItems" src/packages/crafterwf-board-components/src/components/CardActions.tsx` nichts mehr findet
- [x] 1.2 In `i18n/translations/de.json` `cardActions.requestReview`, `cardActions.rejectSubmission` und `cardActions.publish` entfernen. Der Unit-Test `translations.test.ts` meldet keine `obsolete` Keys
- [x] 1.3 Docs bereinigen: in `docs/FUNCTIONAL_SPEC.md` den Punkt „Perform CrafterCMS workflow actions“ der Feature-Liste, Abschnitt C6 und den Abschnitt „Manual actions from the board“ entfernen, den Satz zu `availableActionsMap` unter dem Datenmodell und die Zeile `availableActionsMap` der Integrationstabelle auf den Bypass Guard umstellen. In `docs/README.md` „Crafter publish/review“ in der Statustabelle, in `docs/AUTHORIZATION.md` den Satz zu „Crafter content actions“ und in `docs/AUDIT_LOG.md` den Kandidaten „Crafter publish/review/reject actions on linked content“ entfernen. Prüfen, dass `grep -rniE "request review|package menu|from a package card" docs` nichts mehr findet
- [x] 1.4 `docs/POTENTIAL_REQUIREMENTS.md` löschen und die Verweise in `docs/README.md` und `docs/FUNCTIONAL_SPEC.md` entfernen. Prüfen, dass `grep -rn "POTENTIAL_REQUIREMENTS" docs README.md CLAUDE.md openspec/specs` nichts mehr findet

## 2. Bypass Guard

- [x] 2.1 In `components/workflowBypass/WorkflowBypassGuard.tsx` die Prüfung auf `isRequestPublish` aus `resolvePublishAction`, das Segment aus `dialogFingerprint` und das Feld aus `PublishDialogState` entfernen und das Doc von `resolvePublishAction` an die verbleibende Bedingung anpassen. Prüfen, dass `grep -rn "isRequestPublish" src/packages/*/src` nichts mehr findet
- [x] 2.2 In `docs/WORKFLOW_BYPASS_GUARD.md` beim Einstufen als Einreichen „when Studio opens it as a request“ entfernen, sodass nur das fehlende Publish-Recht genannt wird

## 3. Aktionsmenü ausblenden

- [x] 3.1 In `components/BoardCard.tsx` die Konstante `SHOW_PACKAGE_ACTIONS = false` neben `SHOW_PACKAGE_DUE_DATE` anlegen, beide Einbindungen von `BoardCardActions` samt umschließender `Box` nur bei gesetzter Konstante rendern und das Doc von `BoardCard` ergänzen. Typecheck läuft laut Abschnitt „Frontend-Build“ der `CLAUDE.md` fehlerfrei
- [x] 3.2 Docs nachziehen: in `docs/FUNCTIONAL_SPEC.md` Abschnitt C3 und die Zeile „Archive“ in C2, in `docs/WORKFLOW_DEFINITIONS.md` die Archiv-Aktion, jeweils mit dem Hinweis, dass das Menü derzeit ausgeblendet ist. Prüfen, dass `grep -rniE "action menu|card menu" docs` nur noch Stellen mit diesem Hinweis findet
- [x] 3.3 In `crafterwf-board-components/rollup.config.js` und `crafterwf-app/rollup.config.js` `treeshake: { moduleSideEffects: (id, external) => !external }` setzen. Nach `dist:deploy` enthalten `index.js` und `app.js` keinen Import mit Bare Specifier (`grep -oE 'import"[^"]+"' …` findet nichts)
- [x] 3.4 In `docs/FUNCTIONAL_SPEC.md` in der Zeile „Archive“ in C2 `workflow-package/archive.json` als verbleibenden Weg neben dem Archiv-Schritt nennen

## 4. Verifikation

- [x] 4.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laufen laut den Abschnitten „Frontend-Build“ und „Änderung ins laufende Crafter bringen“ der `CLAUDE.md` fehlerfrei durch
- [x] 4.2 Laut Abschnitt „Änderung prüfen“ der `CLAUDE.md`: Die Smoke-Suite ist grün und die Logs zeigen keine Exception
