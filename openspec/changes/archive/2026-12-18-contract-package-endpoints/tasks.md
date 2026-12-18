## 1. Backend

- [x] 1.1 `ApiErrorCode.ATTACHMENT_NOT_FOUND`, Doc wie bei den bestehenden Konstanten
- [x] 1.2 `WorkflowPackageService.updatePackageTitle`: leerer Titel `MISSING_PARAMETER`, über 512 Zeichen `INVALID_PARAMETER`, jeweils `params.name` `title`. `updatePackageDescription`: über 10.000 Zeichen `INVALID_PARAMETER` mit `params.name` `description`. Docs mit `@throws`
- [x] 1.3 `getAttachmentsForUi`: `requirePackage` zuerst, Doc mit `@throws`
- [x] 1.4 `removeAttachment` nach design.md, `WorkflowPackageAttachmentDao`: Suche und Löschen eines Anhangs über `siteId`, `workflowPackageId` und `attachmentId`. `deleteContentRef(siteId, refId)` und `resolveAttachmentLabel` entfallen, wenn ohne weiteren Aufrufer
- [x] 1.5 Restsuche: `WorkflowPackageService` wirft für Eingaben dieser Methoden keine `IllegalArgumentException` mehr
- [x] 1.6 `RequestInput.requireField` prüft, dass ein Body-Feld vorhanden ist, auch mit `null` oder leerem Wert. `RequestInput.requireOneOf`
  entfällt, es hatte nach dem Wegfall der Aliase keinen Aufrufer mehr
- [x] 1.7 `RequestInput.requireString` und `optionalString` lehnen Objekt, Liste und Boolean mit `INVALID_PARAMETER` ab

## 2. REST-Endpunkte

Alle nach dem Muster der Plugin-`CLAUDE.md` in `RestEndpoint.handle`, `siteId` über `RequestInput.requireSiteId`.

- [x] 2.1 `update-title`, `update-description`, `update-due-on`: `*.get.groovy` löschen, neu als `*.post.groovy` mit Body nach design.md
- [x] 2.2 `attach-content.get.groovy` löschen, neu `attach-content.post.groovy` mit `workflowPackageId`, `contentPath`, optional `displayName` und `server`
- [x] 2.3 `remove-attachment.get.groovy` löschen, neu `remove-attachment.post.groovy` mit `workflowPackageId` und `attachmentId`
- [x] 2.4 `details.get.groovy` im Rahmen mit `workflowPackageId` Pflicht und `server` optional

## 3. Frontend

- [x] 3.1 `workflowApi.ts`: die sechs Funktionen über `pluginApiGet`/`pluginApiPost`, typisiert, TSDoc mit Fehlercodes. `updatePackageDueOn` sendet `dueOn: null` zum Leeren
- [x] 3.2 Aufrufer `BoardCard.tsx`, `CardDetails.tsx`, `CardActions.tsx` und `utils/activeWorkflows.ts`: Ergebnis direkt lesen, Fehler über `formatPluginApiError`
- [x] 3.3 `pluginErrorMessages.ts`: Meldung für `ATTACHMENT_NOT_FOUND`, deutscher Text in `de.json`
- [x] 3.4 Ungenutzte Imports von `pluginGet`/`pluginPost` entfernen

## 4. Tests

- [x] 4.1 `WorkflowPackageApiSpec`: Erfolg je Endpunkt und jeder Fehlerfall aus der Spec-Delta mit Status, Code und `params`. Der Fall „Anhang eines anderen Pakets“ prüft, dass der Anhang bleibt und kein Audit-Eintrag entsteht
- [x] 4.2 `TestFixtures` und andere Specs, die `attach-content` oder die Update-Endpunkte nutzen, auf POST umstellen
- [x] 4.3 `WorkflowPackageServiceSpec`: Titel leer und zu lang, Beschreibung zu lang, `removeAttachment` mit fremdem Anhang löscht und protokolliert nichts
- [x] 4.4 Frontend: Tests zu den sechs Funktionen in `workflowApi.test.ts`, `pluginErrorMessages.test.ts` für `ATTACHMENT_NOT_FOUND`

## 5. Dokumentation

- [x] 5.1 `docs/API_CONTRACT.md`: Abschnitte der sechs Endpunkte mit Methode, Body, Antwort und Fehlercodes, alle in die Liste der Endpunkte nach dem Vertrag

## 6. Gesamtprüfung

- [x] 6.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, Frontend nach „Frontend-Build“
- [x] 6.2 Frontend bauen und nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen
- [x] 6.3 `./gradlew integrationTest` vollständig grün
