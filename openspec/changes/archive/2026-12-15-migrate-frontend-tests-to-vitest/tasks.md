# Tasks

## 1. Vitest-Konfiguration

- [x] 1.1 In `src/vite.config.ts` unter `test` die Zeitzone `env: { TZ: 'Europe/Berlin' }` mit Begründung als
  Inline-Kommentar setzen, `passWithNoTests` samt Kommentar entfernen und `src/test/.keep` löschen. Erledigt, wenn
  `npm run typecheck` im Container durchläuft. `npm test` schlägt bis zur ersten Spec aus Gruppe 2 erwartungsgemäß fehl.

## 2. tsx-Tests nach Vitest überführen

Jede Überführung legt die Spec unter `src/test/crafterwf-widget-bundle/<pfad>/` an, übernimmt jedes alte `assert` als
`expect`, ergänzt Tests für die ungetesteten Exporte des Moduls, löscht die alte Datei und entfernt ihren Aufruf aus
`test:legacy`. Erledigt, wenn `npm test` im Container die neue Spec grün ausführt.

- [x] 2.1 `utils/boardDropIndex.test.ts` überführen.
- [x] 2.2 `boardFilters.test.ts` überführen, zusätzlich `defaultBoardFilterState`, falls exportiert und ungetestet.
- [x] 2.3 `stepActions.test.ts` überführen und um `getStepActionDescriptions`, die Publish-Varianten von
  `hasPublishStepAction` und `isArchiveStepAction` sowie leere und `null`-Eingaben ergänzen.
- [x] 2.4 `utils/attachmentUtils.test.ts` überführen und um `resolveAttachmentLabel`, `isStaticAssetPath`,
  `extractContentPathFromAttachmentUrl`, `resolveAttachmentUrl` und `resolveAttachmentDisplayName` ergänzen.
- [x] 2.5 `utils/dateTimeFormatting.test.ts` überführen, ohne den Nachbau von `localStorage` und `document` und ohne
  eigenes Setzen von `TZ`, und um `formatDateTime`, `toDateTimeInputValue` und `parseDate` ergänzen, mit
  `i18n/studioLocale` per `vi.mock` auf eine feste Locale.
- [x] 2.6 `components/projectTools/workflowFlowEdges.test.ts` überführen und um die ungetesteten Exporte ergänzen
  (`transitionEdgeId`, `parseTransitionEdgeId`, `flowEdgeKey`, `perpendicularUnitVector`, `controlOffsetFromCurvature`,
  `resolveStoredEdgePath`, `mapFlowEdgeLayoutToClientKeys`, `mapFlowEdgeLayoutToStepIds`, `pruneFlowEdgeLayout`).
- [x] 2.7 `i18n/translations.test.ts` als Katalog-Spec überführen wie in design.md beschrieben (Extraktion in
  `beforeAll`, ein `it` je Katalog und Prüfart, Pfade aus der Lage der Spec, ohne `--ignore '**/*.test.ts'`). Erledigt,
  wenn `npm test` grün ist und ein absichtlich entfernter Katalogeintrag die Spec mit der fehlenden id fehlschlagen lässt
  (danach zurücksetzen).
- [x] 2.8 `docs/I18N.md` auf die neue Lage der Katalog-Spec und auf `npm test` umstellen. Erledigt, wenn der
  Abschnitt keinen Verweis auf `test:legacy` oder den alten Pfad mehr enthält.

## 3. Neue Specs für ungetestete Logik

Erledigt ist eine Aufgabe, wenn `npm test` im Container die neue Spec grün ausführt. Verhalten, das beim Schreiben nach
Fehler aussieht, wird im Chat gemeldet und nicht festgeschrieben.

- [x] 3.1 `stepRules.ts`: `pathMatchesPattern` (leeres Muster, `*`/`**`/`/*`, Suffix `/**` und `/*`, Wildcards in der
  Mitte, Präfix ohne Wildcard, fehlender führender Slash), `evaluateRoleRule` (Modi, Groß-/Kleinschreibung, leere
  Rollen), `evaluateContentRule` (Pfad- oder Typ-Treffer, Typ per Suffix, keine Inhalte), `evaluateStepMove`
  (Rollenregel zuerst), `hasConfiguredRoleRule`, `hasConfiguredContentRule`.
- [x] 3.2 `api/workflowApi.ts`: `isTransitionMoveAllowed`, `isListMoveBlockedForPackage` (Server-Flag vor den Regeln),
  `isListDropAllowedForDraggedPackage` (gleicher Schritt, Transition vor Regeln) und `mapBoardResponse` (Defaults für
  fehlende Felder, normalisierte Regeln und Action-Typen).
- [x] 3.3 `api/workflowApi.ts`: `extractPackageActionResult`, `getStepActionFailureMessage` und
  `getPackageActionFailureMessage` mit camelCase- und snake_case-Feldern, verschachtelten Antworten, `reverted` mit und
  ohne Text und dem generischen Fallback-Text.
- [x] 3.4 `utils/mentionUtils.ts`: `getMentionQuery`, `parseCommentDraftSegments`, `extractMentionedUserIds` und
  `parseCommentBodyMentions` (längster Username gewinnt, Groß-/Kleinschreibung, E-Mail-Adressen sind keine Mention).
- [x] 3.5 `utils/commentBadgeUtils.ts`: `commentMentionsUsername`, `isUnreadComment`, `countCommentBadgeState` mit
  `markCommentsViewed` über `sessionStorage`, `collectCommentsForContentPath` und das Event von `notifyCommentsUpdated`.
- [x] 3.6 `colors.ts`: `resolveStepColor` und `normalizeStepColorId` für Swatch-id, Legacy-Name, CSS-Farbe, leere und
  unbekannte Werte.
- [x] 3.7 `boardFilterPreference.ts`: Lesen und Schreiben je Site und Workflow, Default bei fehlendem, ungültigem oder
  nicht parsebarem Wert, und dass ein werfendes `setItem` nicht nach außen dringt.
- [x] 3.8 `api/adminApi.ts`: `normalizeFlowViewport` mit Zahlen, Strings, ungültigen Werten und Zoom-Grenzen.
- [x] 3.9 `utils/sandboxItemStateLabel.ts`: `getSandboxItemStateLabel` für Live, Staged, Unpublished, gesperrt mit und
  ohne Besitzer und fehlende `stateMap`.
- [x] 3.10 `utils/notificationNavigation.ts`: `notificationTargetTypeLabel`, `notificationTargetLinkLabel` und
  `canOpenNotificationTarget`.
- [x] 3.11 `utils/activeWorkflows.ts`: `groupPackagesByWorkflow` (Gruppe `unknown`, Fallback-Name, Sortierung) und
  `utils/contentAttachFeeds.ts`: `excludeAttachedPaths`.

## 4. Alten Testweg entfernen

- [x] 4.1 Script `test:legacy` und devDependency `tsx` aus `src/package.json` entfernen, `package-lock.json` per
  `npm install` im Container nachziehen und `scripts/run-unit-tests.sh` löschen. Erledigt, wenn
  `grep -rn "test:legacy\|run-unit-tests\|tsx " --include=*.json --include=*.sh --include=*.md .` außerhalb von
  `openspec/changes/archive/` und `node_modules/` nichts mehr findet, was auf den alten Weg zeigt.
- [x] 4.2 `CLAUDE.md` nachziehen: den Absatz zu den sieben tsx-Skripten entfernen, die Zeile `run test:legacy` aus der
  Befehlstabelle und `npm run test:legacy` aus „Änderung prüfen“ streichen. Erledigt, wenn `CLAUDE.md` nur noch
  `npm test` als Frontend-Testweg nennt.
- [x] 4.3 `README.md`, Abschnitt „API testing“, auf `npm test` reduzieren. Erledigt, wenn dort kein Verweis auf
  `test:legacy` oder `scripts/run-unit-tests.sh` mehr steht.

## 5. Abschluss-Prüfung

- [x] 5.1 Prüfungen ohne Crafter aus `CLAUDE.md`, Abschnitte „Frontend-Build“ und „Änderung prüfen“, ausführen:
  Typecheck, Vitest und Prettier-Check im Container grün, `./gradlew test` auf dem Host grün. Der Prettier-Check ist
  nur für die Dateien dieses Changes grün. Die vorbestehenden Abweichungen im Produktivcode, seit `format:check`
  besteht, behebt ein eigener Style-Commit.
- [x] 5.2 Build nach `CLAUDE.md`, Abschnitt „Frontend-Build“, ausführen und bestätigen, dass er durchläuft und die
  Dateien im Bundle-Ordner unverändert bleiben (`git status` zeigt dort keine Änderung).
- [x] 5.3 Bestätigen, dass unter `authoring/` keine Datei geändert wurde, sodass laut `CLAUDE.md`, Abschnitt „Änderung
  ins laufende Crafter bringen“, kein `./update.sh` nötig ist.
