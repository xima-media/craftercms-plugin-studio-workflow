## Context

`admin/workflow/list` und `admin/publishing/targets` laufen ohne Rahmen und reichen das Ergebnis des Services durch.
`admin/workflow/create` liest `name` (Vorgabe `New Workflow` im Script, `Workflow` im Service bei leerem Namen) und
`withDefaultSteps` per GET. `audit/list` liest Filter als Query-Parameter, `q` auch als `query`. `AuditLogDao.search`
begrenzt `page` und `pageSize` still auf 1 bzw. 1 bis 200 und ersetzt eine unbekannte Sortierung durch eine Vorgabe.
`operation` und `targetType` werden ungeprüft verglichen, ein unbekannter Wert liefert eine leere Liste.

Das Frontend ruft `listWorkflows` und `getPublishingTargets` über Studios `get` direkt auf, `createWorkflow` über
`pluginPost`, `searchAuditLog` über `get`. Nach diesem Change gibt es keinen Endpunkt mehr außerhalb des Vertrags.

## Goals / Non-Goals

**Goals:**

- Die vier Endpunkte folgen dem Vertrag.
- Der Umbau aller Endpunkte ist abgeschlossen, Übergangsregeln und der alte Aufrufweg entfallen.

**Non-Goals:**

- Berechtigungsprüfung für Admin-Endpunkte.
- Audit-Einträge für das Anlegen eines Workflows.

## Decisions

**`create` per POST.** Body `{ name, withDefaultSteps }`. `name` ist optional, die Vorgabe für einen leeren Namen steht
nur im Service (`WorkflowDefinitionService.createWorkflow`), die Vorgabe des Scripts entfällt. `withDefaultSteps` ist
ein optionaler Wahrheitswert mit Vorgabe `true`, ein Wert, der kein Boolean ist, ergibt `INVALID_PARAMETER`. Die
Antwort bleibt das Ergebnis von `getWorkflowDetail`.

**Audit-Filter prüfen statt ersetzen.** `AuditLogService.search` prüft die Werte nach der Spec-Delta und wirft
`InvalidInputException(INVALID_PARAMETER, [name: …])`. Erlaubt sind für `operation` die Werte aus `AuditOperation`, für
`targetType` die aus `AuditTargetType`, beide als Liste `VALUES`, für `sortBy` die Spalten, die `AuditLogDao` heute
sortieren kann, als `AuditLogDao.SORT_COLUMNS`, für `sortOrder` `asc` und `desc`. Verglichen wird exakt wie in der Liste
des Papierkorbs. Die Vorgaben für Seite, Seitengröße und Sortierung setzt das Script. Die Spec `audit-log` nennt für
einen ungültigen `from` oder `to` dieselbe Antwort, 400 `INVALID_PARAMETER` mit dem Namen in `params.name`. Das DAO
ersetzt danach nichts mehr: es bildet `sortBy` und `sortOrder` explizit ab und wirft für jeden anderen Wert eine
`IllegalArgumentException`, und es rechnet den Offset als `long`, damit eine Seite jenseits der letzten leer bleibt
statt überzulaufen. `RecycleBinDao.listPaged` erhält dieselben beiden Absicherungen. `from` und `to` liest das Script
mit `RequestInput.optionalDateTime`, `page` und `pageSize` mit `RequestInput.parseInt`, beide mit ihrem Namen im Fehler.
`username`, `targetId` und `q` bleiben freie Texte. Die Obergrenze 200 bleibt, wie heute.

**Fehler im Frontend.** Alle Aufrufer zeigen einen Fehler über `formatPluginApiError`, die eigenen Ersatzmeldungen für
Laden und Anlegen entfallen. Nur der Workflow-Eintrag in der Seitenleiste (`OpenBoardDialogPanelButton`) bleibt still und
zeigt bei einem Fehler keine Workflows, weil er im Hintergrund lädt. Der Workflow-Editor zeigt auch den Fehler der
Publishing-Ziele an und bietet Staging dann nicht an.

**Abschluss.** `pluginHttp.ts` wird gelöscht, eine Restsuche stellt sicher, dass kein Code mehr Studios `get`, `post`
oder `postJSON` für einen Plugin-Endpunkt nutzt außer `pluginApi.ts`. In der Plugin-`CLAUDE.md` entfallen der Absatz
„Übergangsregel“ und im Abschnitt „Änderung prüfen“ der Satz zu Endpunkten, die noch mit 500 antworten. Der Absatz
„REST-Endpunkte“ nennt `docs/API_CONTRACT.md` nicht mehr als Liste umgebauter Endpunkte. In `docs/API_CONTRACT.md`
entfallen die Liste „Endpoints following the contract“, alle Sätze zu Endpunkten außerhalb des Vertrags, der Vermerk
„Follows the response and error contract“ an jedem Endpunkt und der veraltete Abschnitt „Error responses“. Der Vertrag
gilt dort für alle Endpunkte. Ebenso entfallen die gleichlautenden Vermerke in `docs/COMMENTS.md`,
`docs/RECYCLE_BIN.md` und `docs/WORKFLOW_BYPASS_GUARD.md`. Die Spec `rest-endpoints` bekommt die Anforderung, dass
jeder Endpunkt ihm folgt. Ihr Purpose wird im Hauptspec auf alle Endpunkte angepasst. Die allgemeinen Anforderungen, die
bisher von einem „Endpunkt nach dem Muster“ sprechen, gelten per MODIFIED-Delta für jeden Endpunkt. Anforderungen zu einem
einzelnen Endpunkt, der „nach dem Muster antwortet“, bleiben unverändert, weil sie keine Ausnahme nahelegen.

## Risks / Trade-offs

- [Ein vergessener Aufruf über den alten Weg bricht erst im Browser] → Mit `pluginHttp.ts` entfallen `pluginGet` und
  `pluginPost`, der Typecheck findet jeden übrigen Aufruf. Direkte Aufrufe von Studios `get` findet die Restsuche.
