## Context

`movePackage(siteId, id, stepId, index, user…, executeStepActions, recordAudit, skipTransitionCheck)` verschiebt,
schreibt den Audit-Eintrag und ruft `stepActionService.onPackageEnteredStep(…, previousStepId)`. Diese führt die Aktion
aus und ruft für den Erfolgsschritt `movePackage(…, true, true, true)` (mit Aktion, mit Audit, ohne Prüfung von
Übergang und Zuständigkeit), für die Rückführung `movePackage(…, false, false, true)` und für `remove_package`
`removePackage(…, stepName)`. Das Ergebnis enthält `stepActionFailed`, `stepActionSucceeded`, `removed`, `message`,
`reverted` und `workflowStepId`, `movePackage` baut daraus das DTO. Die Rückführung bei einem Fehler in einem
Folgeschritt geht auf den Schritt, von dem das Paket in diesen Folgeschritt kam.

## Goals / Non-Goals

**Goals:**

- Die Abhängigkeit läuft nur noch in eine Richtung, der Ablauf einer Kette steht an einer Stelle.
- Kreisläufe enden mit einer Fehlermeldung statt mit einem Stack-Überlauf.

**Non-Goals:**

- Andere fachliche Änderungen an Schritt-Aktionen, Audit-Texten oder der Antwort von `move` und `create`. Einzige
  Ausnahme ist die Rückführung ohne Prüfung des Schritts (siehe Decisions): Fehlt der vorherige Schritt in der
  Definition, ist die Antwort 200 mit `reverted: true` statt 404.
- Prüfung von Kreisläufen beim Speichern eines Workflows.

## Decisions

**Ergebnis als Werttyp.** Neuer Werttyp `StepActionOutcome` unter `model/` mit der Art (`NONE`, `ADVANCE`, `REMOVE`,
`FAILED`), dem Zielschritt bei `ADVANCE`, der Meldung bei `FAILED` und der Angabe `alreadyAudited`, ob die
Schritt-Aktion für diesen Lauf schon einen Audit-Eintrag geschrieben hat. Die Arten sind String-Konstanten wie die
übrigen Werte unter `model/`. `WorkflowStepActionService.runEnteredStepAction(siteId, pkg, step, currentUser)` liefert
ihn. Sie protokolliert den Erfolg ihrer Aktion wie heute, verschiebt und entfernt aber nicht. Den Fehlschlag
protokolliert die Schleife über `WorkflowStepActionService.recordFailure`, weil erst sie weiß, ob das Paket
zurückgeführt wird, und die Meldung das wie heute nennt. Text und Form des Audit-Eintrags bleiben bei der
Schritt-Aktion. Ein ungültiger Erfolgsschritt ist `FAILED` mit `alreadyAudited`, wie heute ohne zweiten Audit-Eintrag.

**Schleife in `movePackage`.** Nach dem Verschieben durch den Benutzer und seinem Audit-Eintrag läuft eine Schleife:
Aktion des aktuellen Schritts holen, bei `NONE` enden, bei `ADVANCE` das Paket ohne Prüfung von Übergang und
Zuständigkeit verschieben, den Audit-Eintrag des Verschiebens wie heute schreiben und weiterlaufen, bei `REMOVE`
`removePackage` mit dem Schrittnamen aufrufen und enden, bei `FAILED` auf den Schritt zurückführen, von dem das Paket
kam, ohne Audit-Eintrag und ohne Aktion, und enden. Scheitert `removePackage`, gilt das als `FAILED` mit derselben
Rückführung und demselben Audit-Eintrag wie heute. `createPackageInWorkflow` nutzt dieselbe Schleife ohne vorherigen
Schritt, außer bei der Aufnahme durch einen Listener. Das interne Verschieben ist eine private Methode, die
`movePackage` und die Schleife gemeinsam nutzen. Die Felder des Ergebnisses im DTO bleiben dieselben. Die Parameter
`executeStepActions` und `recordAudit` von `movePackage` entfallen, weil nach dem Umbau kein Aufrufer sie mehr auf
`false` setzt.

**Rückführung ohne Prüfung des Schritts.** Die Rückführung nach einem Fehlschlag geht direkt über
`packageDao.moveIntoStepOrder`, ohne den vorherigen Schritt aus der Definition zu laden. Fehlt dieser Schritt in der
Definition, wird das Paket trotzdem zurückgeführt und die Antwort ist 200 mit `reverted: true`. Bisher endete dieser
Fall nach dem Audit-Eintrag des Fehlschlags mit 404 `STEP_NOT_FOUND`. Die kleine Änderung ist gewollt, weil der
Fehlschlag schon protokolliert ist und das Paket auf den Schritt gehört, von dem es kam.

**Kreislaufschutz.** Die Schleife zählt je Schritt, wie oft das Paket ihn in diesem Aufruf betreten hat, das
Verschieben durch den Benutzer oder das Anlegen eingeschlossen. Beim dritten Betreten desselben Schritts läuft dessen
Aktion nicht, die Schleife schreibt einen Audit-Eintrag für den Fehlschlag mit einer eigenen Meldung und führt das
Paket wie bei `FAILED` zurück. Die Grenze ist die Konstante `WorkflowPackageService.MAX_STEP_ENTRIES` mit dem Wert 2.
Zwei Durchläufe bleiben erlaubt, weil eine Kette einen Schritt gewollt zweimal betreten kann.

**Verdrahtung.** `WorkflowPackageService` bekommt `WorkflowStepActionService` im Konstruktor, `setStepActionService`
entfällt. `WorkflowStepActionService` verliert `packageService`.

## Risks / Trade-offs

- [Kleine Abweichungen in Reihenfolge von Audit-Einträgen oder Ergebnisfeldern] → Die bestehenden Specs zu
  `movePackage` mit Schritt-Aktionen laufen unverändert, neue Fälle prüfen Ketten über zwei Schritte, Fehler im
  Folgeschritt und Entfernen als Folgeschritt mit den erwarteten Audit-Einträgen.
- [Eine Kette mit Veröffentlichen veröffentlicht vor dem Abbruch mehrfach] → Hingenommen, der Abbruch verhindert den
  Absturz, nicht die doppelte Veröffentlichung.
