# package-removal Specification

## Purpose

Legt fest, wie ein Paket, das seinen Workflow durchlaufen hat, endgültig aus Workflow und Datenbank entfernt wird, welche Daten dabei mitgelöscht werden und was protokolliert bleibt.

## Requirements

### Requirement: Entfernen löscht das Paket endgültig
Wird ein Paket entfernt, SHALL das Plugin es aus der Datenbank löschen. Danach MUST es weder auf dem Board noch über einen Endpunkt abrufbar sein. Ein Zwischenzustand wie „archiviert“ existiert nicht.

#### Scenario: Paket über den Endpunkt entfernen
- **WHEN** `workflow-package/remove` per POST mit der ID eines bestehenden Pakets im JSON-Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit `removed: true` und der Paket-ID
- **AND** `workflow-package/get` mit dieser ID antwortet mit HTTP 404 und `result.error.code` `PACKAGE_NOT_FOUND`

#### Scenario: Entferntes Paket fehlt auf dem Board
- **WHEN** ein Paket entfernt wurde und das Board seines Workflows geladen wird
- **THEN** enthält kein Schritt das Paket

#### Scenario: Unbekannte Paket-ID
- **WHEN** `workflow-package/remove` mit einer ID aufgerufen wird, zu der es kein Paket gibt
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `PACKAGE_NOT_FOUND`

#### Scenario: Fehlende Paket-ID
- **WHEN** `workflow-package/remove` ohne `workflowPackageId` im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400 und `result.error.code` `MISSING_PARAMETER`

### Requirement: Abhängige Daten werden mitgelöscht
Beim Entfernen eines Pakets SHALL das Plugin in einem Zug auch seine Content-Referenzen, die Kommentare am Paket und die Benachrichtigungen löschen, deren Ziel das Paket ist. Inhalte der Site MUST unverändert bleiben. Schlägt einer der Löschschritte fehl, MUST das Paket mit allen Daten erhalten bleiben.

#### Scenario: Paket mit Inhalten, Kommentar und Benachrichtigung
- **WHEN** ein Paket mit einem angehängten Inhalt, einem Kommentar am Paket und einer Benachrichtigung auf das Paket entfernt wird
- **THEN** antwortet `comment/archive` mit der ID des Kommentars mit HTTP 404 und `result.error.code` `COMMENT_NOT_FOUND`
- **AND** `notification/list` mit `includeArchived=true` enthält keine Benachrichtigung mit dem Paket als Ziel
- **AND** der angehängte Inhalt existiert in der Site unverändert weiter

#### Scenario: Kommentar am Inhalt bleibt
- **WHEN** ein Paket entfernt wird, dessen angehängter Inhalt selbst einen Kommentar trägt
- **THEN** bleibt der Kommentar am Inhalt erhalten

### Requirement: Entfernen wird im Audit-Log protokolliert
Das Entfernen eines Pakets SHALL einen Audit-Eintrag mit dem Vorgang `package_removed`, dem Paket als Ziel und dem Paket-Titel in der Notiz erzeugen. Die bestehenden Audit-Einträge des Pakets MUST erhalten bleiben.

#### Scenario: Audit nach manuellem Entfernen
- **WHEN** ein Paket mit dem Titel „Frühjahrskampagne“ über `workflow-package/remove` entfernt wird
- **THEN** liefert `audit/list` für dieses Paket einen Eintrag mit `operation` `package_removed`, dessen Notiz „Frühjahrskampagne“ enthält
- **AND** der Eintrag `package_created` des Pakets ist weiterhin vorhanden

#### Scenario: Audit nach Entfernen durch Schritt-Aktion
- **WHEN** ein Paket einen Schritt mit der Aktion `remove_package` betritt
- **THEN** enthält das Audit-Log einen Eintrag `package_removed` für das Paket, dessen Notiz den Namen des Schritts nennt

### Requirement: Altbestand archivierter Pakete wird bereinigt
Die Schema-Migration SHALL Pakete, die vor der Umstellung archiviert wurden, mit ihren abhängigen Daten nach denselben Regeln löschen wie ein entferntes Paket. Ihre Audit-Einträge MUST erhalten bleiben.

#### Scenario: Migration einer Datenbank mit archiviertem Paket
- **WHEN** das Schema über Project Tools → Crafter Workflow aktualisiert wird und die Datenbank ein Paket mit `status = archived` samt Kommentar enthält
- **THEN** existieren danach weder das Paket noch sein Kommentar
- **AND** die übrigen Pakete sind unverändert vorhanden

### Requirement: Workflow löschen setzt leeren Workflow voraus
Ein Workflow SHALL sich nur löschen lassen, wenn er keine Pakete mehr enthält. Der Hinweis an den Admin MUST auf Entfernen oder Verschieben der Pakete verweisen, nicht auf Archivieren.

#### Scenario: Workflow mit Paket löschen
- **WHEN** ein Admin in Project Tools einen Workflow löschen will, der noch ein Paket enthält
- **THEN** wird das Löschen abgelehnt
- **AND** der Hinweis fordert auf, die Pakete zu entfernen oder zu verschieben

#### Scenario: Workflow mit Paket über die API löschen
- **WHEN** `admin/workflow/delete` per POST für einen Workflow aufgerufen wird, der noch ein Paket enthält
- **THEN** antwortet der Endpunkt mit HTTP 409 und `result.error.code` `WORKFLOW_HAS_PACKAGES`
- **AND** `result.error.params.packageCount` ist die Zahl der Pakete
- **AND** der Workflow besteht weiter

#### Scenario: Leeren Workflow über die API löschen
- **WHEN** `admin/workflow/delete` per POST für einen Workflow ohne Pakete aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` `{deleted: true, workflowId: …}`

#### Scenario: Unbekannten Workflow löschen
- **WHEN** `admin/workflow/delete` per POST mit einer `workflowId` aufgerufen wird, zu der es keine Definition gibt
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `WORKFLOW_NOT_FOUND`

### Requirement: Paket-Aktionsmenü bietet Entfernen an
Das Paket-Aktionsmenü SHALL den Eintrag „Paket entfernen“ anbieten, der das Paket erst nach einer Bestätigung entfernt. Das Menü MUST für Version 1.0.0 ausgeblendet bleiben.

#### Scenario: Menüpunkt bei eingeblendetem Menü
- **WHEN** das Menü eingeblendet ist und ein Benutzer „Paket entfernen“ wählt
- **THEN** erscheint ein Bestätigungsdialog, der nennt, dass das Paket endgültig entfernt wird
- **AND** erst nach Bestätigung wird das Paket entfernt und das Board neu geladen

#### Scenario: Menü in Version 1.0.0
- **WHEN** ein Benutzer ein Paket auf dem Board öffnet
- **THEN** wird kein Paket-Aktionsmenü angezeigt

### Requirement: Workflow mit Paketen erklärt, warum er nicht gelöscht wird
Der Button zum Löschen eines Workflows in Project Tools SHALL bedienbar sein, auch wenn der Workflow Pakete hält. Ein Klick MUST dann einen Dialog zeigen, der die Zahl der Pakete nennt und erklärt, dass sie vorher entfernt oder verschoben werden müssen.

#### Scenario: Workflow mit Paketen löschen
- **WHEN** ein Admin in Project Tools bei einem Workflow mit drei Paketen auf Löschen klickt
- **THEN** zeigt ein Dialog „Workflow kann nicht gelöscht werden“ mit dem Hinweis auf 3 Pakete
- **AND** der Workflow bleibt bestehen
