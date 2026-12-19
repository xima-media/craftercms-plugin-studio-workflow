## Why

`WorkflowPackageService` und `WorkflowStepActionService` hängen gegenseitig voneinander ab. `movePackage` startet die
Aktion des betretenen Schritts, die Schritt-Aktion verschiebt das Paket danach selbst über `movePackage` weiter zum
Erfolgsschritt, zurück zum vorherigen Schritt oder entfernt es über `removePackage`. Deshalb wird die Abhängigkeit über
einen Setter nachgereicht, und der Ablauf einer Kette von Aktionen ist auf zwei Klassen und mehrere Rekursionsebenen
verteilt. Zeigen Erfolgsschritte im Kreis aufeinander und haben die Schritte Aktionen, rufen sich beide Services ohne
Ende auf, bis der Stack überläuft.

## What Changes

- Die Schritt-Aktion führt nur noch ihre Aktion aus und liefert ein Ergebnis: keine Folge, weiter zum Erfolgsschritt,
  Paket entfernen oder fehlgeschlagen. Sie verschiebt und entfernt nichts mehr selbst und kennt `WorkflowPackageService`
  nicht mehr.
- `WorkflowPackageService.movePackage` führt die Ergebnisse in einer Schleife aus: weiterschieben, entfernen oder zum
  vorherigen Schritt zurück. Die Abhängigkeit läuft nur noch vom Paket-Service zur Schritt-Aktion, der Setter entfällt.
- Neu: Betritt ein Paket innerhalb einer Kette denselben Schritt zum dritten Mal, bricht die Kette ab. Die Aktion
  dieses Schritts läuft nicht, das Paket geht zurück auf den Schritt davor, und der Benutzer erhält eine Fehlermeldung
  der Schritt-Aktion.
- Sonst bleibt das Verhalten gleich: Reihenfolge der Aktionen, Audit-Einträge, Rückführung bei Fehlern und die Antwort
  von `workflow-package/move` und `workflow-package/create`. Einzige Ausnahme: Die Rückführung prüft den vorherigen
  Schritt nicht mehr gegen die Definition. Fehlt er dort, antworten beide mit 200 und `reverted: true` statt mit 404.

## Capabilities

### New Capabilities

### Modified Capabilities

- `step-actions`: Eine Kette von Schritt-Aktionen bricht beim dritten Betreten desselben Schritts ab.

## Impact

- Groovy: `WorkflowStepActionService`, `WorkflowPackageService`, `WorkflowContext` (Verdrahtung), neuer Werttyp für das
  Ergebnis einer Schritt-Aktion unter `model/`.
- Tests: `WorkflowStepActionServiceSpec` bzw. die Specs, die heute `movePackage` mit Schritt-Aktionen prüfen, neue Fälle
  für Ketten und den Abbruch.
- Docs: Abschnitt zu Schritt-Aktionen in `docs/FUNCTIONAL_SPEC.md`, `docs/ARCHITECTURE_DIAGRAM.md`.
