# Tasks

## 1. Schritt-Aktionen im Backend

- [x] 1.1 In `StepActionType` die Konstanten `REQUEST_PUBLISH_STAGING` und `REQUEST_PUBLISH_LIVE` samt ihrer Einträge in `ALL`, `requiresStaging` und `displayLabel` entfernen. Klasse und bearbeitete Methoden bekommen Docs nach den Kommentar-Regeln der `CLAUDE.md`
- [x] 1.2 In `WorkflowStepActionService` die beiden `REQUEST_PUBLISH_*`-Fälle aus `executeAction` entfernen und das Klassen-Doc auf Veröffentlichen und Archivieren anpassen. Prüfen, dass `grep -rn "REQUEST_PUBLISH\|requestPublish" authoring/scripts/classes` nichts mehr findet
- [x] 1.3 In `authoring/config/studio/extension/groovy/crafterwf-plugin-whitelist.append` die Zeile für `WorkflowService requestPublish` entfernen
- [x] 1.4 In `scripts/tests/suites/24-mutations-admin.sh` als Beispielwert `publish_live` statt `request_publish_live` speichern und zurücklesen. Zusätzlich einen Schritt mit `request_publish_live` speichern und prüfen, dass er als `none` zurückkommt
- [x] 1.5 Docs bereinigen: in `docs/WORKFLOW_DEFINITIONS.md` die Werte in der Feldtabelle von `actionType`, die Zeile `request_publish_staging` / `request_publish_live` in der Tabelle der Aktionen und `requestPublish` in der Log-Tabelle, in `docs/FUNCTIONAL_SPEC.md` die beiden Request-Zeilen der Tabelle unter „Automatic step publish actions“ und `requestPublish` im Text davor, in `docs/API_CONTRACT.md` die Werteliste von `actionType`. Prüfen, dass `grep -rn "request_publish_" docs` nichts mehr findet

## 2. Schritt-Aktionen im Frontend

- [x] 2.1 In `stepActions.ts` die beiden Request-Werte aus dem Typ `StepActionType`, aus `messages`, und aus `PUBLISH_ACTION_OPTIONS` entfernen
- [x] 2.2 In `de.json` die Schlüssel `stepActions.requestPublishStaging` und `stepActions.requestPublishLive` entfernen
- [x] 2.3 `stepActions.test.ts` um die Fälle ergänzen, dass `request_publish_live` und `request_publish_staging` zu `none` normalisiert werden. Typecheck und Unit-Tests laufen laut Abschnitt „Frontend-Build“ der `CLAUDE.md` fehlerfrei

## 3. Bypass Guard

- [x] 3.1 In `WorkflowBypassService.evaluatePackage` bei Aktion `request_publish` einen Verstoß melden, sobald der Workflow Publish-Schritte hat, unabhängig vom aktuellen Schritt, wie in `design.md` beschrieben. Für `publish` und `reject` bleibt die Prüfung unverändert. Das Klassen-Doc nennt die neue Regel
- [x] 3.2 In `WorkflowBypassGuard.tsx` `resolvePublishAction` um die Prüfung über `availableActionsMap.publish` der Items ergänzen, die Prüfung auf `isRequestPublish` bleibt, die nie greifende Prüfung auf `requestApproval` entfällt. Typecheck läuft laut Abschnitt „Frontend-Build“ der `CLAUDE.md` fehlerfrei
- [x] 3.3 In `scripts/tests/suites/20-mutations-workflow-package.sh` einen Fall ergänzen: temporärer Workflow, dessen erster Schritt `publish_live` trägt und Pakete zulässt, Paket darauf anlegen (die Schritt-Aktion scheitert mangels Inhalt, das Paket bleibt stehen), Inhalt anhängen. `workflow-bypass/check` meldet für `action=request_publish` einen Verstoß und für `action=publish` keinen. Workflow und Paket werden danach entfernt
- [x] 3.4 In `docs/WORKFLOW_BYPASS_GUARD.md` die Bedingungen unter „When the guard applies“ auf die neue Regel umstellen (Publish-Schritte statt Aktionsschritte, Einreichen auf jedem Schritt, Erkennung über fehlendes Publish-Recht) und in `docs/WORKFLOW_DEFINITIONS.md` den Absatz „Workflow bypass guard“ entsprechend anpassen
- [x] 3.5 Die Texte des Guards nennen weder Schritte noch Board, weil Redakteure nur ihre Pakete kennen: Standardmeldung in `WorkflowBypassService`, Benachrichtigung, Audit-Notizen und `WorkflowBypassDialog` samt `de.json` sagen für alle drei Aktionen, dass der Inhalt zu einem Workflow gehört und nicht außerhalb davon veröffentlicht oder abgelehnt werden kann (Block-Modus) oder sollte (Bestätigungsmodus). Der Fall aus 3.3 prüft die Meldung beim Einreichen

## 4. Verifikation

- [x] 4.1 Typecheck, Unit-Tests, `dist:deploy` und `update.sh` laufen laut den Abschnitten „Frontend-Build“ und „Änderung ins laufende Crafter bringen“ der `CLAUDE.md` fehlerfrei durch
- [x] 4.2 Laut Abschnitt „Änderung prüfen“ der `CLAUDE.md`: Smoke-Suite und die Suiten `20-mutations-workflow-package` und `24-mutations-admin` sind grün, die Logs zeigen keine Exception
