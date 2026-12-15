# Tasks

Specs und Test-Utilities folgen den Regeln aus „Doc- und Inline-Kommentare“ der `CLAUDE.md`. Testdateien bekommen keinen Datei-Header und kein `@author` oder `@since`. `StudioApi` und `TestFixtures` werden als Test-Utilities wie normaler Code dokumentiert. Fällt beim Schreiben ein Fehler im Produktivcode auf, wird der Fall mit `@PendingFeature` markiert und der Fehler im Chat gemeldet (siehe `design.md`, Non-Goals).

## 1. Unit-Specs für Hilfsklassen

- [x] 1.1 `RestParamsSpec`: alle öffentlichen Methoden, für `optionalDateTime` die vier Formate der curl-Suite (`…T09:30:00.000Z`, `…T10:30`, `…T10:30:00+01:00`, `2026-12-20`) samt erwartetem UTC-Zeitpunkt, dazu `tomorrow` mit Parametername in der Meldung. Grün in `./gradlew test`
- [x] 1.2 `PathPatternMatcherSpec` und `PathRegexMatcherSpec` mit `*`, `**`, `/*`, Präfix, fehlendem führenden Slash und ungültiger Regex. Grün in `./gradlew test`
- [x] 1.3 `MentionParserSpec` und `AttachmentDisplayNameSpec` (E-Mail-Adresse, Duplikate, `undefined`, `index.xml`-Pfad). Grün in `./gradlew test`
- [x] 1.4 `StepActionTypeSpec` und `AuditTargetTypeSpec`, für `StepActionType` auch der entfernte Wert `request_publish_live`, der zu `null` normalisiert. Grün in `./gradlew test`
- [x] 1.5 `StepRuleJsonSpec`, `EventListenerJsonSpec` und `WorkflowDefinitionSupportSpec` (Normalisierung, Fehlermeldungen von `normalizeListeners`, `publishActionStepIds`, `toStepDto` mit unbekanntem `actionType`, `sortedSteps`). Grün in `./gradlew test`
- [x] 1.6 `ContentTypeSupportSpec` für `isUnknownPlaceholder` und die Ableitung aus dem Pfad, soweit sie ohne Studio-Beans erreichbar ist. Grün in `./gradlew test`

## 2. Unit-Specs für Services mit Mocks

- [x] 2.1 `WorkflowBypassServiceSpec`: `request_publish` auf Publish-Schritt ist Verstoß, `publish` dort nicht, Paket außerhalb eines Publish-Schritts ist Verstoß, Workflow ohne Publish-Schritt nie, ein Paket über zwei Pfade nur einmal, unbekannte Aktion wirft. Grün in `./gradlew test`
- [x] 2.2 `WorkflowStepActionServiceSpec`: kein Aufruf bei Schritt ohne Aktion, Archiv-Aktion, Zurücksetzen auf den vorigen Schritt bei fehlendem Inhalt und bei Fehler der Publish-Aktion. Grün in `./gradlew test`

## 3. Grundlage der Integration-Specs

- [x] 3.1 `StudioApi` unter `test/integration/plugins/org/rd/plugin/crafterwf/api/` anlegen: liest `CRAFTER_BASE_URL`, `CRAFTER_SITE_ID`, `CRAFTER_API_TOKEN`, bricht bei fehlendem Token oder nicht erreichbarem Studio mit klarer Meldung ab, bietet `get` und `postJson` und entpackt `result`
- [x] 3.2 `TestFixtures` anlegen: temporärer Workflow mit vorgegebener Schrittfolge und lauf-eindeutigen Schritt-IDs, Paket, Kommentar, Benachrichtigung, jeweils mit Abräumen. Alle Namen mit Präfix `cwf-it-<runId>`, der Inhaltspfad `/site/website/index.xml` als Konstante
- [x] 3.3 `SchemaApiSpec` als erste Spec auf dieser Grundlage: `schema/status` hat `installed`, `schema/install` ist erfolgreich und danach `installed`. Grün in `./gradlew integrationTest --tests '*SchemaApiSpec'`

## 4. Integration-Specs aus der curl-Suite

Jede Aufgabe hakt ihre Zeilen in der Zuordnungstabelle in `design.md` ab, indem sie die Spec dort als umgesetzt markiert.

- [x] 4.1 `AdminWorkflowApiSpec`: `list`, `get`, `create`, `save` mit `actionType` und Zurücklesen, `delete`, `publishing/targets` mit `stagingEnabled` und `live`. Grün in `./gradlew integrationTest --tests '*AdminWorkflowApiSpec'`
- [x] 4.2 `WorkflowBoardApiSpec`: Board mit und ohne `workflowId`, `createdByUsername` an allen Paketen, Board ohne `siteId` abgelehnt. Grün mit `--tests '*WorkflowBoardApiSpec'`
- [x] 4.3 `WorkflowPackageApiSpec`: `create`, `get`, `details`, `packages-by-content`, `update-title`, `update-description`, `update-due-on` (Offset-Fall als UTC zurückgelesen, ungültiger Wert abgelehnt und ohne Wirkung), `attach-content`, `remove-attachment`, `move`, Renumbering auf lückenlose 1000er-Folge, `archive`, `get` mit unbekannter ID abgelehnt. Grün mit `--tests '*WorkflowPackageApiSpec'`
- [x] 4.4 `CommentApiSpec` (`list` für Inhalt und Paket, `create`, `resolve` und Reopen, `archive` und Restore) und `NotificationApiSpec` (`create`, `list`, `unread-count`, `mark-read` einzeln und alle, `resolve`, `archive`, Preferences lesen und per GET speichern). Grün mit `--tests '*CommentApiSpec'` und `--tests '*NotificationApiSpec'`
- [x] 4.5 `AuditApiSpec`: `list` mit Paging, `from` mit Offset liefert dasselbe `total` wie dasselbe Instant in UTC und weniger als ohne Filter, ferne Zukunft liefert 0, `tomorrow` abgelehnt. Die nötigen Einträge erzeugt die Spec selbst. Grün mit `--tests '*AuditApiSpec'`
- [x] 4.6 `WorkflowBypassApiSpec`: Workflow mit einem `publish_live`-Schritt, Paket darauf anlegen (die Schritt-Aktion scheitert mangels Inhalt, das Paket bleibt stehen), danach `/site/website/index.xml` anhängen. `request_publish` meldet Verstoß mit Schrittname, `publish` nicht. Grün mit `--tests '*WorkflowBypassApiSpec'`

## 5. Neue Integrationsfälle

- [x] 5.1 In `NotificationApiSpec` `preferences/save` als POST mit JSON-Body und Zurücklesen ergänzen. Grün mit `--tests '*NotificationApiSpec'`
- [x] 5.2 In `AdminWorkflowApiSpec` Workflow löschen mit aktivem Paket (abgelehnt, Workflow besteht weiter) und in `WorkflowPackageApiSpec` Move in einen Schritt, dessen Regel ihn blockiert (`moveBlocked`, Paket bleibt im alten Schritt). Grün in `./gradlew integrationTest`

## 6. curl-Suite entfernen

- [x] 6.1 Prüfen, dass jede Zeile der Zuordnungstabelle in `design.md` als umgesetzt markiert ist und `./gradlew integrationTest` vollständig grün läuft
- [x] 6.2 `scripts/tests/` und `scripts/run-api-tests.sh` löschen. `scripts/lib/studio-auth.sh`, `scripts/.studio-token.example` und `scripts/run-unit-tests.sh` bleiben. `scripts/install-plugin.sh` läuft danach mit `bash -n` fehlerfrei
- [x] 6.3 `CLAUDE.md` Abschnitt „Änderung prüfen“: die Absätze zu den curl-Suiten, `WORKFLOW_ID` und `jq` entfernen, „Einzelnes REST-Script“ bleibt, der Verweis auf `./gradlew integrationTest` als Weg für alle Endpunkte steht dort, inklusive Hinweis, dass die Specs einen eigenen Workflow samt Paketen in der Site anlegen und wieder abräumen
- [x] 6.4 `README.md` Abschnitt „API testing“ auf Unit- und Integration-Specs umstellen, den Hinweis auf `CRAFTER_STUDIO_TOKEN` für curl-Tests und den Link auf `scripts/tests/README.md` entfernen. `docs/README.md`: die Zeile zu `scripts/tests/README.md` entfernen. `docs/RECYCLE_BIN.md`: in der Überschrift „API (curl / `scripts/run-api-tests.sh`)“ den Verweis auf das Script entfernen, die Testfälle bleiben stehen
- [x] 6.5 `grep -rn "scripts/tests\|run-api-tests\|RUN_SCHEMA_INSTALL\|RUN_STEP_ACTION_TEST\|CRAFTER_STUDIO_TOKEN" --exclude-dir=openspec --exclude-dir=analyse --exclude-dir=.idea .` findet nur noch die Stellen in `scripts/lib/studio-auth.sh`, `scripts/.studio-token.example` und `scripts/install-plugin.sh`

## 7. Verifikation

- [x] 7.1 Die Prüfungen ohne Crafter aus „Änderung prüfen“ der `CLAUDE.md` laufen grün. Frontend-Befehle laufen wie unter „Frontend-Build“ beschrieben im Container
- [x] 7.2 Die Änderung wie unter „Änderung ins laufende Crafter bringen“ beschrieben ins laufende Crafter bringen und `./gradlew integrationTest` laut „Änderung prüfen“ vollständig grün durchlaufen lassen
- [x] 7.3 Nach dem Lauf über `admin/workflow/list` und `workflow-package/packages-by-content` für `/site/website/index.xml` prüfen, dass kein Workflow und kein aktives Paket mit Präfix `cwf-it-` übrig ist
- [x] 7.4 `docker logs` des Crafter-Containers laut „Änderung prüfen“ zeigt während des Laufs keine Exceptions außer denen, die die Fehlerfall-Specs absichtlich auslösen
