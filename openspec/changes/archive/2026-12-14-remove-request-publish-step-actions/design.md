# Design

## Context

Die Workflow-Definitionen liegen als JSON in der Site-Config. Jeder Wert für `actionType` läuft durch `StepActionType.normalize`, beim Speichern in `WorkflowDefinitionService` wie beim Lesen in `WorkflowDefinitionSupport.resolveActionType`. Ein unbekannter Wert wird dort zu `null` und gilt als keine Aktion. Dieser Change setzt auf `remove-legacy-workflow-tables` auf, das die Legacy-Flags, die DAOs und die Tabellen `wf_workflow` und `wf_workflow_step` vorher entfernt.

Der Bypass Guard besteht aus zwei Teilen. Der Client (`WorkflowBypassGuard.tsx`) fängt Studios Publish- und Reject-Dialog im Redux-Store ab, stuft die Aktion ein (`resolvePublishAction`) und fragt `workflow-bypass/check`. Der Server (`WorkflowBypassService.evaluatePackage`) meldet einen Verstoß, wenn der Workflow Publish-Schritte hat und das Paket auf keinem davon steht. Die Studio-Aktion fließt heute nicht in diese Entscheidung ein.

Studio entscheidet erst im Dialog, ob eingereicht wird: bei fehlendem Publish-Recht auf einem der Items (`availableActionsMap.publish`) oder bei gesetzter Checkbox „Request approval“. Geprüft gegen `@craftercms/studio-ui` 4.3.0 aus dem Workspace.

## Goals / Non-Goals

**Goals:**
- Die Einstufung als Einreichen beruht auf denselben Daten, aus denen Studio sie ableitet, soweit sie beim Öffnen des Dialogs vorliegen.
- Die Regel „Einreichen auf jedem Schritt abfangen“ sitzt auf dem Server, neben den übrigen Guard-Regeln.

**Non-Goals:**
- Die Checkbox „Request approval“ abfangen. Sie ist lokaler Zustand des Studio-Dialogs, siehe Risiken.
- Den Bestätigungsmodus ändern oder seinen HTTP-400-Fehler beheben.
- Das Aktionsmenü der Paketkarte ändern. Es entfällt in einem Folge-Change.

## Decisions

### Request-Werte fallen aus der Menge der gültigen Aktionen

`StepActionType` verliert `REQUEST_PUBLISH_STAGING` und `REQUEST_PUBLISH_LIVE`. Ein alter Wert in einer Definition wird damit von `normalize` zu `null` und gilt als keine Aktion. Gelesen wie gespeichert, ohne eigene Migrationslogik. Eine Umschreibung auf `publish_*` scheidet aus, weil sie aus einem Einreichen ein direktes Veröffentlichen machen würde.

Im Frontend fallen die Werte aus dem Union-Typ `StepActionType`, aus `messages` und aus `PUBLISH_ACTION_OPTIONS`. `normalizeStepActionType` liefert für sie dann `none`.

### Server fängt Einreichen unabhängig vom Schritt ab

`evaluatePackage` meldet bei `studioAction == 'request_publish'` einen Verstoß, sobald der Workflow Publish-Schritte hat, auch wenn das Paket auf einem davon steht. Für `publish` und `reject` bleibt die heutige Prüfung. `actionStepIds` im Verstoß bleibt unverändert, der Dialog nennt also weiter die Publish-Schritte.

Die Alternative, das allein im Client zu entscheiden, verworfen: Die Check-API ist die eine Stelle, an der die Guard-Regeln stehen, und sie ist über die curl-Suiten prüfbar.

### Client stuft über `availableActionsMap` ein

`resolvePublishAction` liefert zusätzlich `request_publish`, sobald ein Item im Dialog-Payload `availableActionsMap.publish` nicht gesetzt hat. Das ist dieselbe Bedingung wie Studios `hasPublishPermission`. Die Prüfung auf `isRequestPublish` bleibt, weil die Kartenaktion „Prüfung anfordern“ das Feld setzt. Die Prüfung `scheduling === 'now' && requestApproval` entfällt: weder Studio noch die Kartenaktion setzen `requestApproval` im Payload, die Checkbox ist lokaler Zustand des Dialogs. Die Kartenaktion bleibt bis zum Folge-Change bestehen, der das Aktionsmenü entfernt, und wird durch die neue Server-Regel auf jedem Schritt abgefangen.

Fehlen im Payload die Items, bleibt es bei `publish`. Studio selbst kann ohne Items keinen Dialog öffnen, der Fall tritt also nur bei unvollständigen Payloads auf.

## Risks / Trade-offs

- [Ein Publisher setzt im Studio-Dialog „Request approval“, während das Paket auf einem Publish-Schritt steht. Der Guard hat den Dialog als Publish durchgelassen, eingereicht wird trotzdem.] → Bekannte Lücke, in der Analyse festgehalten und nicht Teil dieses Changes.
- [Studio 4.7.2 befüllt `availableActionsMap` im Dialog-Payload anders als 4.3.0.] → Beim Prüfen im Browser mit einem Nutzer ohne Publish-Recht kontrollieren, dass der Guard als Einreichen prüft.
- [Bestehende Site-Whitelists behalten die Zeile für `requestPublish`.] → Unschädlich, die Methode wird nicht mehr aufgerufen. Entfernt wird nur die Vorlage für neue Installationen.

## Migration Plan

Keine Datenmigration. Definitionen mit altem Wert verhalten sich nach dem Update wie Schritte ohne Aktion und verlieren den Wert beim nächsten Speichern im Editor. Die Site-Definition `new-workflow` nutzt die Werte nicht.
