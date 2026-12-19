## 1. Zugang zu Studio-Beans

- [x] 1.1 Neue Klasse `StudioBeans` nach design.md, Doc nach der Plugin-`CLAUDE.md`
- [x] 1.2 Für jede heutige Bean-Abfrage über `WorkflowBeanLookup` und jede Liste von Bean-Namen bzw. `respondsTo`-Prüfung den in
  Studio 4.7.2 wirksamen Weg bestimmen (Spring-Konfiguration und Klassen unter `build/studio/WEB-INF`) und als Tabelle für die
  Abschlussmeldung festhalten: Klasse, Aufgabe, bisherige Wege, verbleibender Weg, Beleg

## 2. Klassen umstellen

Jede Klasse bekommt ihre Beans über den Konstruktor, Docs und `@param` werden mitgezogen.

- [x] 2.1 `WorkflowDb`: DataSource im Konstruktor, Suche und Test-Verbindung entfallen
- [x] 2.2 `StudioUserSupport`, `SiteRoleSupport`, `ContentTypeSupport`: Beans statt `applicationContext`, Ersatzwege nach 1.2
- [x] 2.3 `RecycleBinPermissionSupport`: Beans statt `applicationContext`, `resolveFromLegacyPermissions` und alle Wege über nicht
  existierende Beans entfallen. `util/SiteGroupSupport.groovy` löschen
- [x] 2.4 `PublishingEnvironmentSupport` als Instanz mit ihren Beans, Aufrufer in `WorkflowAdminService` und
  `WorkflowStepActionService` anpassen
- [x] 2.5 `NotificationEmailService`, `RecycleBinService`, `StepRuleService`, `WorkflowAdminService`, `WorkflowBoardService`,
  `WorkflowContentEventService`, `WorkflowDefinitionService`, `WorkflowPackageService`, `WorkflowStepActionService`: Beans bzw.
  Hilfsklassen statt `applicationContext`, Ersatzwege nach 1.2. Optionale Konstruktor-Parameter für den Context (`= null`)
  entfallen
- [x] 2.6 `WorkflowContext`: baut `StudioBeans` und verdrahtet alles darüber. `WorkflowContentLifecycleBridge` unverändert bis auf
  die Fabrik
- [x] 2.7 `util/WorkflowBeanLookup.groovy` löschen. Restsuche: `grep -rn "applicationContext" authoring/scripts/classes` trifft
  nur `StudioBeans`, `WorkflowContext` und die Bridge, `WorkflowBeanLookup` und `SiteGroupSupport` kommen nirgends mehr vor, auch
  nicht in `docs/` und Tests
- [x] 2.8 REST-Script `admin/site-roles/list` baut `SiteRoleSupport` über `StudioBeans`, ohne Schema-Prüfung wie bisher

## 3. Tests

- [x] 3.1 Neue `StudioBeansSpec` nach design.md
- [x] 3.2 Unit-Specs, die einen Context nachbauen (`SiteRoleSupportSpec`, `StudioUserSupportSpec`, `ContentTypeSupportSpec`,
  Service-Specs), auf direkte Beans umstellen

## 4. Dokumentation

- [x] 4.1 `docs/ARCHITECTURE_DIAGRAM.md` und Service-Diagramm in `docs/API_CONTRACT.md`: `StudioBeans` als Baustein von
  `WorkflowContext`, `WorkflowBeanLookup` entfällt. `docs/FUNCTIONAL_SPEC.md`, Tabelle zur Studio-Integration, nach den
  verbleibenden Beans prüfen
- [x] 4.2 `docs/GROOVY_SANDBOX.md` (Bean-Zugriff, `allowedBeans`), `docs/WORKFLOW_DEFINITIONS.md` (Beans der Definitionen)
  und Plugin-`CLAUDE.md` (Regel zu `StudioBeans`) nachziehen
- [x] 4.3 Nebenbei: `docs/ARCHITECTURE_DIAGRAM.md` beschreibt den E-Mail-Versand wie umgesetzt (sofortiger Versand, nur der
  Digest fehlt), ebenso `docs/CANONICAL_MODEL.md` in der Tabelle „Out of scope“. `docs/WORKFLOW_DEFINITIONS.md`
  benennt den Link auf `GROOVY_SANDBOX.md` nach dessen Inhalt

## 5. Gesamtprüfung

- [x] 5.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, mit `./gradlew compileGroovy` und
  `./gradlew test`
- [x] 5.2 Änderung nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen, ohne Frontend-Build
- [x] 5.3 `./gradlew integrationTest` vollständig grün, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`
- [x] 5.4 Die Tabelle aus 1.2 steht in der Abschlussmeldung
