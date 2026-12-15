# Proposal

## Why

Die Anforderung war, Inhalte archivieren zu können, nicht Pakete. Die heutige Schritt-Aktion „Paket archivieren“ setzt nur `status = archived` und lässt Paket, Referenzen, Kommentare und Benachrichtigungen in der Datenbank liegen. Bei Installationen mit vielen Projekten wächst so ein Datenbestand, den niemand mehr nutzt. Ein Paket, das seinen Workflow durchlaufen hat, soll deshalb aus Workflow und Datenbank verschwinden.

## What Changes

- **BREAKING** Die Schritt-Aktion `archive_package` („Paket archivieren“) wird durch `remove_package` („Paket entfernen“) ersetzt. Betritt ein Paket einen Schritt mit dieser Aktion, wird es endgültig aus der Datenbank gelöscht.
- Mit dem Paket werden seine Content-Referenzen, die Kommentare am Paket und die Benachrichtigungen gelöscht, die auf das Paket zeigen. Die Inhalte der Site selbst bleiben unberührt.
- Die Audit-Log-Einträge des Pakets bleiben erhalten. Das Entfernen wird als eigener Eintrag mit dem Paket-Titel protokolliert.
- **BREAKING** Der Endpunkt `workflow-package/archive` entfällt, an seine Stelle tritt `workflow-package/remove`. Der neue Endpunkt nimmt nur POST mit JSON-Body an.
- **BREAKING** `admin/workflow/delete` wird auf den Endpunkt-Vertrag aus `rest-endpoint-contract` umgebaut: nur noch POST mit JSON-Body, 409 `WORKFLOW_HAS_PACKAGES` bei verbliebenen Paketen, 404 `WORKFLOW_NOT_FOUND` bei unbekanntem Workflow, 400 bei fehlender ID. Für den Admin ändert sich nichts.
- **BREAKING** `workflow-package/create` und `workflow-package/move` werden ebenfalls auf den Endpunkt-Vertrag umgebaut, weil ihre Antwort ein entferntes Paket melden muss: nur noch POST mit JSON-Body, 404 `STEP_NOT_FOUND` bei unbekanntem Schritt, 404 `PACKAGE_NOT_FOUND` bei unbekanntem Paket, 409 `ADD_PACKAGE_NOT_ALLOWED`, wenn der Schritt kein Anlegen erlaubt. Die Aliase `cardId`, `listId` und `color` entfallen.
- Ein Body, der kein gültiges JSON ist, wird bei allen Endpunkten dieses Changes mit 400 `INVALID_PARAMETER` abgelehnt.
- **BREAKING** Pakete kennen keinen Status mehr. Das Feld `status` entfällt aus Datenbank und API, ebenso `closed_on`.
- Eine Schema-Migration löscht Pakete, die bereits `status = archived` haben, samt ihren abhängigen Daten und entfernt die Spalten.
- Der gespeicherte Wert `archive_package` wird nicht weiter unterstützt. 1.0.0 ist nicht ausgeliefert, eine Abbildung alter Werte würde nur ungenutzten Code hinterlassen. Ein Schritt mit diesem Wert gilt als Schritt ohne Aktion und wird im Editor neu auf „Paket entfernen“ gesetzt.
- Das Audit-Log hält ein Verschieben in einen anderen Schritt fest, bevor die Schritt-Aktion läuft, auch wenn sie danach fehlschlägt oder das Paket entfernt. So steht der Verlauf in der Reihenfolge, in der er passiert ist.
- Der Button zum Löschen eines Workflows ist immer bedienbar. Hält der Workflow noch Pakete, erklärt ein Dialog, warum er nicht gelöscht werden kann, statt dass der Button stumm deaktiviert ist.
- In der Oberfläche ist an keiner Stelle mehr von Paket-Archivierung die Rede: Workflow-Editor, Ablaufansicht, Bestätigungsdialog beim Verschieben auf dem Board und Hinweis beim Löschen eines Workflows sprechen vom Entfernen.
- Der Menüpunkt im Paket-Aktionsmenü heißt „Paket entfernen“, löscht das Paket nach einer Bestätigung und bleibt wie das ganze Menü ausgeblendet (`SHOW_PACKAGE_ACTIONS = false`).
- Das Archivieren von Kommentaren und Benachrichtigungen ist nicht betroffen.
- Nebenbei behoben: Im Workflow-Editor verliert ein Schritt seine Farbe, sobald er angeklickt wird.

## Capabilities

### New Capabilities

- `package-removal`: Endgültiges Entfernen eines Pakets aus Workflow und Datenbank, manuell oder über eine Schritt-Aktion, mit Umfang der gelöschten Daten, Protokollierung und Bereinigung des Altbestands.

### Modified Capabilities

- `step-actions`: Die erlaubten Aktionen eines Schritts ändern sich von `archive_package` zu `remove_package`.
- `audit-log`: Das Verschieben eines Pakets wird vor dem Ergebnis der Schritt-Aktion protokolliert.
- `rest-endpoints`: `workflow-package/create` und `workflow-package/move` folgen dem Vertrag, Endpunkte mit JSON-Body lehnen ungültiges JSON mit 400 ab.

## Impact

- Groovy: `StepActionType`, `WorkflowStepActionService`, `WorkflowPackageService`, `WorkflowPackageDao`, `WorkflowPackageAttachmentDao`, `WorkflowDefinitionService`, `WorkflowAdminService`, `WorkflowContext`, `ApiErrorCode`, `AuditOperation`, `RecycleBinService` (tote Methode), `SchemaMigrator` (neue Version 21), dazu die DAOs für Kommentare und Benachrichtigungen.
- REST: `workflow-package/archive.get.groovy` entfällt, `workflow-package/remove.post.groovy` kommt hinzu. `admin/workflow/delete.get.groovy`, `workflow-package/create.get.groovy` und `workflow-package/move.get.groovy` werden zu `*.post.groovy`. Die Paket-DTOs verlieren `status`.
- Frontend: `stepActions.ts`, `Board.tsx`, `CardActions.tsx`, `WorkflowEditorDialog.tsx`, `WorkflowStepsFlowView.tsx`, `WorkflowsTab.tsx` (Löschdialog), `WorkflowStepFlowNode.tsx` (Farbfehler), `utils/activeWorkflows.ts`, `components/activeWorkflows/ActiveWorkflowsToolbarButton.tsx`, `api/workflowApi.ts`, `api/adminApi.ts`, `api/pluginHttp.ts` (deprecated), `api/pluginErrorMessages.ts`, `i18n/translations/de.json`.
- Tests: Unit-Specs zu `StepActionType`, `WorkflowStepActionService`, `WorkflowDefinitionSupport`, Vitest zu `stepActions`, `workflowApi`, `adminApi` und `pluginErrorMessages`, Integrations-Specs `WorkflowPackageApiSpec`, `AdminWorkflowApiSpec`, `SchemaApiSpec` und `TestFixtures`.
- Doku: `docs/API_CONTRACT.md`, `docs/WORKFLOW_DEFINITIONS.md`, `docs/FUNCTIONAL_SPEC.md`, `docs/DATABASE_SCHEMA.md`, `docs/CANONICAL_MODEL.md`, `docs/AUDIT_LOG.md`, `docs/AUTHORIZATION.md`, `docs/WORKFLOW_BYPASS_GUARD.md`, `docs/ARCHITECTURE_DIAGRAM.md`.
- Daten: Bereits archivierte Pakete gehen bei der Migration unwiederbringlich verloren.
