# Proposal

## Why

Ein Workflow-Schritt trägt heute eine `roleRule`, die festlegt, wer Pakete **in** den Schritt ziehen darf. Fachlich gefordert ist das Gegenteil: einem Schritt werden Rollen zugewiesen, und diese Zuweisung bedeutet Zuständigkeit für den Schritt. Nur zuständige Rollen bewegen Pakete aus dem Schritt über die konfigurierten Übergänge weiter. Dieselbe Zuständigkeit soll später bestimmen, wer benachrichtigt wird, wenn ein Paket in den Schritt wandert. Der Board-Filter „Meine Zuständigkeit“ zeigt heute, wo man Pakete hineinziehen darf, nicht, wofür man zuständig ist.

Zudem heißt die Regel zwar Rollenregel, ausgewählt und geprüft werden aber Studio-Gruppen. Gruppen sind in Studio global, der Dialog bietet deshalb alle Gruppen der Instanz an, auch solche aus anderen Projekten. Gruppen regeln außerdem die Zugehörigkeit, nicht die Funktion: eine Gruppe, die ihre Mitglieder auf ein bestimmtes Projekt beschränkt, sagt nicht, wer darin prüft oder publiziert. Zuständigkeit folgt der Funktion: ein Reviewer ist für die Prüfung zuständig, ein Publisher für die Veröffentlichung, ein Author für die Bearbeitung. Genau das bilden Studios Rollen ab, und zwar pro Projekt über dessen Role-Mapping.

## What Changes

- **BREAKING** `roleRule` entfällt. An ihre Stelle tritt `responsibleRoles`: die Liste der Studio-Rollen des Projekts, die für den Schritt zuständig sind. Eine leere Liste bedeutet, dass der Schritt keine eigene Zuständigkeit hat. Die Modi `all`, `include` und `exclude` entfallen. Bestehende Definitionen werden nicht migriert.
- Das Hineinziehen in einen Schritt ist nicht mehr an Rollen gebunden.
- Ein Paket aus einem Schritt mit zuständigen Rollen in einen anderen Schritt weiterzubewegen, ist nur Benutzern erlaubt, die im Projekt eine dieser Rollen haben. Auch sie bewegen Pakete nur über die konfigurierten Übergänge (`transitionStepIds`) weiter, die Inhaltsregel (`contentRule`) gilt unverändert. Die Rollen eines Benutzers ergeben sich wie in Studio aus seinen Gruppen und dem Role-Mapping des Projekts, System-Admins haben alle Rollen des Projekts. Umsortieren innerhalb des Schritts, die Folgeverschiebung einer Schritt-Aktion, das Zurücksetzen nach einer gescheiterten Schritt-Aktion und die Verschiebung durch einen Content-Listener bleiben frei. Ein Content-Listener verschiebt bearbeiteten Inhalt außerdem unabhängig von Übergängen und Inhaltsregel in seinen Schritt.
- **BREAKING** `workflow-package/move` beantwortet ein Weiterbewegen ohne Zuständigkeit mit HTTP 403 und dem neuen Fehlercode `NOT_RESPONSIBLE_FOR_STEP`, nicht mit `moveBlocked`.
- **BREAKING** `workflow/board` liefert die Rollen des Benutzers im Projekt als `currentUser.roles` statt seiner Gruppen als `currentUser.groups`.
- Das Board verhindert schon beim Ziehen, dass ein Paket ohne Zuständigkeit in einen anderen Schritt abgelegt wird, und nennt den Grund.
- Der Filter „Meine Zuständigkeit“ und die Markierung am Spaltenkopf treffen Schritte, deren `responsibleRoles` eine Rolle des angemeldeten Benutzers enthalten.
- Der Regeldialog zeigt eine Auswahl „Zuständige Rollen“ mit den Rollen aus dem Role-Mapping des Projekts, über den neuen Endpunkt `admin/site-roles/list`, statt aller Gruppen der Instanz. Sein Hinweistext sagt, dass nur Benutzer mit einer dieser Rollen Pakete über die konfigurierten Übergänge weiterbewegen. Der Flow-Editor kennzeichnet Schritte mit zuständigen Rollen. Deutsche Texte in `de.json`.
- Bezeichner in Groovy und TypeScript benennen die Zuständigkeit: aus `roleRule`, `StepRoleRule`, `evaluateRoleRule`, `hasConfiguredRoleRule`, `currentUserGroups` und Verwandten werden `responsibleRoles`, `isResponsibleForStep`, `hasResponsibleRoles`, `currentUserRoles` usw.
- **BREAKING** `workflow/board`, `admin/workflow/get` und `admin/workflow/save` werden auf den REST-Vertrag umgebaut (`RestEndpoint.handle`, Fehlercodes, Aufruf über `pluginApiGet`/`pluginApiPost`). Für `workflow/board` ohne jede Workflow-Definition kommt der Code `NO_WORKFLOW` hinzu.
- `docs/` (Workflow-Definitionen, API-Vertrag, Functional Spec, Autorisierung) beschreibt die Zuständigkeit statt der Rollenregel.

Nicht Teil dieses Changes: Benachrichtigungen an zuständige Rollen. Sie können später `responsibleRoles` über das Role-Mapping des Projekts auf Gruppen und Benutzer abbilden.

## Capabilities

### New Capabilities

- `step-responsibility`: Zuständigkeit von Studio-Rollen für einen Workflow-Schritt: wie sie zugewiesen wird, wer Pakete aus dem Schritt weiterbewegen darf, und wie das Board die eigene Zuständigkeit erkennbar macht und filtert.

### Modified Capabilities

- `rest-endpoints`: `workflow-package/move` antwortet auf fehlende Zuständigkeit mit 403 `NOT_RESPONSIBLE_FOR_STEP`. `workflow/board`, `admin/workflow/get` und `admin/workflow/save` folgen dem Vertrag, `admin/site-roles/list` kommt nach dem Vertrag hinzu.

## Impact

- Groovy: `StepRuleService`, `StepRuleJson`, `WorkflowPackageService` (`movePackage`, Listener-Verschiebung), `WorkflowStepActionService` (Zurücksetzen), `WorkflowBoardService`, `WorkflowDefinitionService` (Default-Schritte, Speichern), `WorkflowDefinitionSupport.toStepDto`, `WorkflowAdminService`, `ApiErrorCode`, neue Hilfsklasse `SiteRoleSupport`. `SiteGroupSupport` bleibt für `RecycleBinPermissionSupport`.
- REST-Scripts: `workflow/board.get.groovy`, `admin/workflow/get.get.groovy`, `admin/workflow/save.post.groovy`, neu `admin/site-roles/list.get.groovy`.
- Frontend (Widget-Bundle): `stepRules.ts`, `boardFilters.ts`, `api/workflowApi.ts`, `api/adminApi.ts`, `api/pluginErrorMessages.ts`, `Board.tsx`, `WorkflowStepRulesDialog.tsx`, `WorkflowStepFlowNode.tsx`, `WorkflowStepsFlowView.tsx`, `WorkflowEditorDialog.tsx`, `WorkflowsTab.tsx`, `utils/activeWorkflows.ts`, `de.json`.
- Tests: Spock-Unit-Specs zu `StepRuleJson`, `WorkflowDefinitionSupport`, neue Specs zu `SiteRoleSupport`, zur Zuständigkeitsprüfung und zu `WorkflowPackageService`, angepasst `WorkflowStepActionServiceSpec`, Vitest zu `stepRules`, `boardFilters`, `workflowApi`, `adminApi`, `pluginErrorMessages`, Integrationstests `WorkflowPackageApiSpec`, `WorkflowBoardApiSpec`, `AdminWorkflowApiSpec`.
- Bestehende Definitionen mit `roleRule` verlieren ihre Regel, die Zuständigkeit muss neu gepflegt werden. Die historischen Spalten `role_rule_*` der Migration V012 bleiben unberührt.
- Docs: `docs/WORKFLOW_DEFINITIONS.md`, `docs/API_CONTRACT.md`, `docs/FUNCTIONAL_SPEC.md`, `docs/AUTHORIZATION.md`, `docs/README.md`, `docs/GROOVY_SANDBOX.md`, `docs/CANONICAL_MODEL.md`, `docs/DATABASE_SCHEMA.md`, `docs/EXTENSIONS.md`.
