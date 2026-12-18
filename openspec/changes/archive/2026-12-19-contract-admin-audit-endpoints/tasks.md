## 1. Backend

- [x] 1.1 `WorkflowAdminService.createWorkflow`: Vorgabe für leeren Namen nur im Service
  (`WorkflowDefinitionService.createWorkflow`), Doc
- [x] 1.2 `AuditLogService.search`: Prüfung von `page`, `pageSize`, `sortBy`, `sortOrder`, `operation`, `targetType` nach
  design.md mit `INVALID_PARAMETER`. `AuditLogDao.search`: keine stille Begrenzung oder Ersetzung mehr. Docs mit `@throws`
- [x] 1.3 `AuditLogDao.search` und `RecycleBinDao.listPaged`: `sortOrder` explizit abbilden, Offset als `long` nach design.md

## 2. REST-Endpunkte

Alle nach dem Muster der Plugin-`CLAUDE.md` in `RestEndpoint.handle`, `siteId` über `RequestInput.requireSiteId`.

- [x] 2.1 `admin/workflow/list.get.groovy`, Rückgabe `[workflows: …]`
- [x] 2.2 `admin/workflow/create.get.groovy` löschen, neu `create.post.groovy` mit Body nach design.md
- [x] 2.3 `admin/publishing/targets.get.groovy`
- [x] 2.4 `audit/list.get.groovy`: Filter nach design.md, Alias `query` entfällt
- [x] 2.5 Restsuche: jedes Script unter `authoring/scripts/rest` enthält `RestEndpoint.handle`, kein `*.get.groovy` ändert Daten

## 3. Frontend

- [x] 3.1 `adminApi.ts`: `listWorkflows`, `getPublishingTargets` über `pluginApiGet`, `createWorkflow` über `pluginApiPost`,
  typisiert, TSDoc mit Fehlercodes
- [x] 3.2 `auditApi.ts`: `searchAuditLog` über `pluginApiGet`, typisiert
- [x] 3.3 Aufrufer `OpenBoardDialogPanelButton.tsx`, `ActiveWorkflowsToolbarButton.tsx`, `WorkflowsTab.tsx`,
  `WorkflowEditorDialog.tsx`, `AuditLogTab.tsx`, `PackageAuditTrailSection.tsx`: Ergebnis direkt lesen, Fehler über
  `formatPluginApiError` nach design.md
- [x] 3.4 `pluginHttp.ts` löschen. Restsuche: keine Datei unter `src/*/src` importiert `pluginHttp` oder ruft Studios `get`,
  `post` oder `postJSON` mit `PLUGIN_SERVICE_BASE` auf, außer `pluginApi.ts`. Die Preview-Link-App unter
  `src/crafterwf-preview-link` einschließen

## 4. Tests

- [x] 4.1 `AdminWorkflowApiSpec`: `list`, `create` per POST mit und ohne Standardschritte, ungültiger Schalter. Angelegte
  Workflows räumt die Spec ab wie bisher
- [x] 4.2 `AuditApiSpec`: Erfolg und jeder Fehlerfall aus der Spec-Delta. Neues Feature für `admin/publishing/targets` in der
  passenden Spec
- [x] 4.3 `AuditLogServiceSpec`: ungültige Werte je Filter
- [x] 4.4 Frontend: Tests zu `adminApi.ts` und `auditApi.ts` (Methode, Pfad, Body). Tests, die `pluginHttp` mocken, umstellen

## 5. Dokumentation und Abschluss

- [x] 5.1 `docs/API_CONTRACT.md`: Abschnitte der vier Endpunkte nach dem neuen Stand. Liste „Endpoints following the contract“ und
  jeder Hinweis auf Endpunkte außerhalb des Vertrags entfallen, der Vertrag gilt für alle
- [x] 5.2 `docs/AUDIT_LOG.md`: Filter und Fehler nach dem neuen Stand
- [x] 5.3 Plugin-`CLAUDE.md`: Absatz „Übergangsregel“ streichen, im Abschnitt „REST-Endpunkte“ den Verweis auf die Liste
  umgebauter Endpunkte entfernen, im Abschnitt „Änderung prüfen“ den Satz zu Endpunkten, die noch mit 500 antworten, streichen.
  „Frontend“ nennt `pluginApiGet`/`pluginApiPost` als einzigen Weg
- [x] 5.4 `openspec/specs/rest-endpoints/spec.md`: Purpose nennt alle Endpunkte des Plugins statt „jeden Endpunkt, der nach diesem
  Muster gebaut ist“
- [x] 5.5 Spec-Delta `rest-endpoints`: die allgemeinen Anforderungen, die von „einem Endpunkt nach dem Muster“ sprechen, als
  MODIFIED übernehmen und auf „Jeder Endpunkt“ bzw. „ein Endpunkt“ umformulieren
- [x] 5.6 Spec-Delta `audit-log`: Szenario „Ungültiger Filter“ per MODIFIED auf 400 `INVALID_PARAMETER` mit `params.name`
  präzisieren

## 6. Gesamtprüfung

- [x] 6.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, Frontend nach „Frontend-Build“
- [x] 6.2 Frontend bauen und nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen
- [x] 6.3 `./gradlew integrationTest` vollständig grün, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`
