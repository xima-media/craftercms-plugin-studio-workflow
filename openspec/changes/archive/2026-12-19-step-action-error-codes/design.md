## Context

Baut auf `step-action-outcome` auf: Die Schritt-Aktion liefert `StepActionOutcome`, `movePackage` führt die Kette aus.
Fehlschläge tragen dort heute eine englische Meldung. `StepRuleService.blocked` liefert `reason` und `userMessage` mit
`CONTENT_BLOCKED_MESSAGE`, `movePackage` baut für einen nicht erlaubten Übergang eine Map mit `message`, die
`toMoveBlockedDto` nicht liest. Das Board ruft `getStepActionFailureMessage` und zeigt den Text an.

## Goals / Non-Goals

**Goals:**

- Fehlschläge der Schritt-Aktion und blockiertes Verschieben kommen als Code mit `params` beim Frontend an.
- Kein Feld der Antwort trägt Text für den Benutzer.

**Non-Goals:**

- Texte der Audit-Einträge, sie bleiben wie sie sind.
- Ein blockiertes Verschieben als HTTP-Fehler. Es bleibt eine Erfolgsantwort, wie die Spec es verlangt.

## Decisions

**Codes.** In `ApiErrorCode`, je Konstante mit Doc. Sie sind keine HTTP-Fehler, nutzen aber dieselbe Meldungstabelle.

| Code | Wann | `params` |
|---|---|---|
| `STEP_ACTION_STAGING_DISABLED` | Aktion braucht Staging, Staging ist aus | `workflowStepId` |
| `STEP_ACTION_NO_CONTENT` | Paket hat keine Inhalte | `workflowStepId` |
| `STEP_ACTION_PUBLISH_NOT_PERMITTED` | Studio lehnt das Veröffentlichen mangels Recht ab (`ActionDeniedException`, erkannt an der Klasse) | `workflowStepId` |
| `STEP_ACTION_PUBLISH_FAILED` | Studio wirft beim Veröffentlichen aus anderem Grund | `workflowStepId` |
| `STEP_ACTION_INVALID_SUCCESS_STEP` | Erfolgsschritt existiert nicht | `workflowStepId`, `successStepId` |
| `STEP_ACTION_REMOVE_FAILED` | Entfernen wirft | `workflowStepId` |
| `STEP_ACTION_LOOP` | Kreislaufschutz greift | `workflowStepId` |
| `STEP_ACTION_FAILED` | jeder andere Fehlschlag | `workflowStepId` |
| `MOVE_TRANSITION_NOT_ALLOWED` | Ziel nicht unter den Übergängen | `workflowStepId` (Ziel) |
| `MOVE_CONTENT_NOT_ALLOWED` | Inhaltsregel des Ziels verletzt | `workflowStepId` (Ziel), `contentPath` |

Von der Ausnahme von Studio beim Veröffentlichen nennt das Log nur noch die Klasse, weil ihre Meldung Inhaltspfade
enthält. In die Antwort geht sie nicht. Der Text im Audit-Eintrag eines Fehlschlags bleibt wie bisher.
`ActionDeniedException` erkennt die Schritt-Aktion an der Klasse der Ausnahme oder einer ihrer Ursachen.
`STEP_ACTION_FAILED` setzt heute nur der Zweig für eine unbekannte Aktion, den die Normalisierung von `actionType` schon
ausschließt. Er bleibt als Rückfall, damit jeder Fehlschlag einen Code trägt.

**Antwortform.** `toPackageDto` setzt bei einem Fehlschlag `stepActionError: [code, params]`, `reverted` und
`workflowStepId`. Ein blockiertes Verschieben liefert das Paket mit `moveBlocked: [code, params]`. Nach einem Entfernen
bleibt die Antwort `{ id, removed: true }`. `StepActionOutcome` trägt bei `FAILED` zusätzlich Code und `params`, die
Meldung geht nur noch in den Audit-Eintrag, den die Schleife `runStepActions` beim Verschieben und Anlegen über
`recordFailure` schreibt, außer bei `alreadyAudited`, also beim ungültigen Erfolgsschritt.
`STEP_ACTION_REMOVE_FAILED` und `STEP_ACTION_LOOP` setzt die Schleife selbst. `StepRuleService.validateMoveToStep` liefert
bei einem Verstoß `code` und `params` statt `reason` und `userMessage`, `CONTENT_BLOCKED_MESSAGE`, `blocked` und die
ungenutzten Angaben `ruleType`, `rule` und `contentType` entfallen, `validateContentRule` geht in `validateMoveToStep`
auf. Ein blockiertes Verschieben setzt kein `reverted`, weil das Paket seinen Schritt nie verlassen hat.

**Frontend.** `PackageActionResult` nennt nur noch `id`, `removed`, `reverted`, `workflowStepId`, `stepActionError` und
`moveBlocked`. `getStepActionFailureMessage` liefert die übersetzte Meldung zu `stepActionError` oder `moveBlocked`,
über `formatPluginErrorCode` aus `pluginErrorMessages.ts`, die Code und `params` statt eines `PluginApiError` nimmt und
dieselbe Tabelle nutzt. Die Schritte des geladenen Boards bekommt sie als Parameter. Die nie gesetzten Felder
`moveBlocked` und `moveBlockedMessage` am Schritt der Board-Ansicht entfallen mit ihrem Zweig in
`isListMoveBlockedForPackage`. Jeder neue Code bekommt seine Meldung mit deutschem Text in `de.json`, in verständlicher
Sprache, die sagt, was das Problem ist. Ist `reverted` gesetzt, ergänzt das Frontend, in welchem Schritt das Paket jetzt
liegt, mit dem Namen des Schritts zu `workflowStepId` aus dem geladenen Board, etwa „Das Paket liegt wieder im Schritt
„Prüfen“.“ Kennt das Board den Schritt nicht, sagt die Meldung, dass das Paket wieder im vorherigen Schritt liegt. Die
Antwort beschreibt dort der Typ `CodedFailure` mit `code` und `params`. Die Prüfungen des Boards beim Ziehen nutzen
dieselben Meldungen wie der Server: Ein nicht erlaubter Übergang zeigt die Meldung von `MOVE_TRANSITION_NOT_ALLOWED`,
eine verletzte Inhaltsregel die von `MOVE_CONTENT_NOT_ALLOWED` mit dem ersten abgelehnten Pfad, den das Board wie der
Server ermittelt. Die eigenen Schlüssel `workflowApi.transitionBlocked` und `stepRules.contentRuleBlocked` entfallen.
`STEP_ACTION_NO_CONTENT` sagt, dass das Paket keine veröffentlichbaren Inhalte enthält, weil auch Anhänge außerhalb von
`/site/` nicht veröffentlicht werden. Damit der Pfad stimmt, liefert `WorkflowBoardService` `contentPaths` und
`contentTypes` je Paket nach Position ausgerichtet: Nur Einträge ohne Pfad entfallen, ein fehlender Typ steht als leerer
Text. Ein leerer Typ passt wie auf dem Server zu keinem konfigurierten Typ. Einen nicht gespeicherten Typ löst nur der
Server über `ContentTypeSupport` auf, das Board prüft dann nur die Pfadmuster.

## Risks / Trade-offs

- [Benutzer sehen weniger Einzelheiten zu einem Fehler beim Veröffentlichen] → Die Einzelheiten stehen im Log und im
  Audit-Eintrag, der Benutzer erfährt, dass und wo es scheiterte.
