# Spec Delta

## ADDED Requirements

### Requirement: Verschieben wird vor dem Ergebnis der Schritt-Aktion protokolliert
Verschiebt ein Benutzer ein Paket in einen anderen Schritt, SHALL das Plugin den Eintrag `package_step_changed` vor dem Eintrag zum Ergebnis der Schritt-Aktion schreiben. Die Anzeige des Audit-Logs sortiert nach Zeitstempeln in ganzen Sekunden, Einträge derselben Sekunde haben dort keine feste Reihenfolge. Der Eintrag MUST auch geschrieben werden, wenn die Schritt-Aktion danach fehlschlägt oder das Paket entfernt.

#### Scenario: Schritt-Aktion schlägt fehl
- **WHEN** ein Paket auf einen Schritt mit `publish_live` verschoben wird und das Veröffentlichen fehlschlägt
- **THEN** schreibt das Plugin zuerst `package_step_changed` in den Publish-Schritt und danach `package_step_action` mit dem Fehlschlag
- **AND** die Notiz des Fehlschlags nennt, dass das Paket zurückverschoben wurde

#### Scenario: Entfernen-Schritt
- **WHEN** ein Paket auf einen Schritt mit `remove_package` verschoben wird
- **THEN** schreibt das Plugin zuerst `package_step_changed` in diesen Schritt und danach `package_removed`
