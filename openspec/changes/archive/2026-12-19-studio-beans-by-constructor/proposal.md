## Why

Elf Klassen bekommen Studios ganzen `applicationContext` und suchen sich Studio-Beans selbst über
`WorkflowBeanLookup`. Am Konstruktor ist nicht zu sehen, wovon eine Klasse abhängt, Tests müssen den Context
nachbauen. `WorkflowBeanLookup.resolve` liefert bei jedem Fehler still `null`, viele Aufrufer probieren danach
weitere Bean-Namen oder Methoden durch und rechnen bei Misserfolg mit Ersatzwerten weiter. Ein Abgleich mit der
Spring-Konfiguration von Studio 4.7.2 zeigt, dass `securityService`, `workflowService`, `servicesConfig`,
`permissionService`, `cstudioPermissionsService`, `cstudioGroupService`, `studioDataSource`, `cstudioDataSource`,
`contentStore` und `studio.publishService` dort nicht existieren. Die Ersatzwege dafür sind toter Code, darunter
`SiteGroupSupport`, das nur über `cstudioPermissionsService` erreichbar ist. Zusätzlich öffnet `WorkflowDb` bei jedem
Request eine Verbindung, nur um zu prüfen, ob eine Bean eine DataSource ist.

## What Changes

- Neue Klasse `StudioBeans`: holt jede Studio-Bean, die das Plugin braucht, genau einmal über ihren Namen in Studio
  4.7.2 und wirft mit dem Bean-Namen, wenn sie fehlt. Der Fehlertext nennt `studio.scripting.allowedBeans`.
- `WorkflowContext` baut `StudioBeans` aus dem `applicationContext` und gibt jeder Klasse genau die Beans, die sie
  braucht, über den Konstruktor. Keine Klasse außer `StudioBeans` und `WorkflowContext` kennt den `applicationContext`,
  `WorkflowContentLifecycleBridge` reicht ihn nur an `WorkflowContext.create` weiter.
- Ersatzwege entfallen: Bean-Namen, die es in Studio 4.7.2 nicht gibt, und Durchprobieren mehrerer Beans oder Methoden
  für dieselbe Aufgabe. Je Aufgabe bleibt der Weg, der in 4.7.2 funktioniert. Wo heute eine v1-Bean (`cstudio…`) der
  einzige Weg ist, bleibt sie, wird aber ebenfalls fest verlangt.
- `WorkflowBeanLookup` entfällt. `SiteGroupSupport` und der Weg über `cstudioPermissionsService` in
  `RecycleBinPermissionSupport` entfallen als toter Code.
- `WorkflowDb` bekommt die DataSource von `StudioBeans`, die Test-Verbindung entfällt.
- Ausnahme: Der Rückgriff auf `userServiceInternal` in `NotificationEmailService` bleibt, er hängt an der offenen
  Entscheidung zum Zugriff auf Daten fremder Benutzer.

Fachliches Verhalten und Antworten der Endpunkte ändern sich nicht.

## Capabilities

### New Capabilities

### Modified Capabilities

## Impact

- Neu `StudioBeans.groovy`, entfällt `util/WorkflowBeanLookup.groovy` und `util/SiteGroupSupport.groovy`.
- Konstruktoren und Bean-Zugriffe: `WorkflowDb`, `NotificationEmailService`, `PublishingEnvironmentSupport`,
  `RecycleBinService`, `StepRuleService`, `WorkflowAdminService`, `WorkflowBoardService`, `WorkflowContentEventService`,
  `WorkflowDefinitionService`, `WorkflowPackageService`, `WorkflowStepActionService`, `ContentTypeSupport`,
  `RecycleBinPermissionSupport`, `SiteRoleSupport`, `StudioUserSupport`, `WorkflowContext`.
- Unit-Specs, die einen `applicationContext` als Map nachbauen, bekommen die Beans direkt.
- `WorkflowContentLifecycleBridge` bleibt unverändert, sie ruft weiter `WorkflowContext.create`.
- REST-Script `admin/site-roles/list`, das `SiteRoleSupport` ohne `WorkflowContext` nutzt, holt die Beans über
  `StudioBeans`.
- Doku: `docs/GROOVY_SANDBOX.md` (Bean-Zugriff, `allowedBeans`), `docs/ARCHITECTURE_DIAGRAM.md`,
  `docs/API_CONTRACT.md`, `docs/WORKFLOW_DEFINITIONS.md` und die Plugin-`CLAUDE.md`.
