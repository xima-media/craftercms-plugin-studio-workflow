## Context

`WorkflowBeanLookup.resolve(applicationContext, name)` versucht `applicationContext.get(name)` (Script-Binding) und
`getBean(name)` (echter `ApplicationContext` aus der Lifecycle-Bridge) und liefert bei jedem Fehler `null`. Rund 30
Stellen nutzen es, teils mit Listen von Bean-Namen und mit `respondsTo`-Prüfungen auf mehrere Methoden. Die Spring-
Konfiguration von Studio 4.7.2 liegt nach dem Gradle-Build unter `build/studio/WEB-INF/classes/crafter/studio/`, die
Klassen unter `build/studio/WEB-INF/classes` und `build/studio/WEB-INF/lib`. `studio.scripting.restrictBeans` ist im
Standard `false`.

Vorhanden in 4.7.2: `dataSource`, `contentService`, `configurationService`, `groupService`, `userService`,
`publishService`, `studio.workflowService`, `studio.securityService`, `studioConfiguration`, `mailSender`,
`mailSenderNoAuth`, `userServiceInternal`, `contentRepository` sowie die v1-Beans `cstudioContentService`,
`cstudioSecurityService` und `cstudioServicesConfig`. Nicht vorhanden: `securityService`, `workflowService`,
`servicesConfig`, `permissionService`, `cstudioPermissionsService`, `cstudioGroupService`, `studioDataSource`,
`cstudioDataSource`, `contentStore`, `studio.publishService`. Eine Annotation-Konfiguration für Studio-Beans gibt es
nicht, auch die Extension-Konfiguration im Container definiert keine weiteren.

## Goals / Non-Goals

**Goals:**

- Jede Abhängigkeit einer Klasse steht an ihrem Konstruktor.
- Eine fehlende Bean ist ein sofortiger, benannter Fehler statt eines stillen Ersatzwerts.
- Kein Code für Beans oder Methoden, die es in Studio 4.7.2 nicht gibt.

**Non-Goals:**

- Umstieg von v1- auf v2-Beans, wo v1 der einzige Weg ist. Das wäre eine fachliche Änderung.
- Lebensdauer der Fabrik (Change `shared-workflow-context`).
- Der Rückgriff auf `userServiceInternal`.

## Decisions

**`StudioBeans` als einziger Zugang.** Eine Klasse im Paket des Plugins-Roots neben `WorkflowContext`. Konstruktor mit
dem `applicationContext` (Binding oder `ApplicationContext`), je Bean ein Getter, der sie beim ersten Zugriff holt und
dann behält. Gibt es sie nicht, wirft er `IllegalStateException` mit Bean-Namen und Hinweis auf
`studio.scripting.allowedBeans`. Das Binding liefert eine nicht erlaubte Bean als `null`, auch das ist dieser Fehler.
`WorkflowContext` holt die Beans beim Verdrahten und reicht sie in die Konstruktoren, eine fehlende Bean lässt also
schon das Erzeugen scheitern. Nur `userServiceInternal` hat einen Getter, der `null` liefern darf, mit Kommentar zum
Grund. Hilfsklassen wie `SiteRoleSupport` und `ContentTypeSupport` entstehen einmal in `WorkflowContext` und gehen an
alle Services, die sie brauchen.

**Je Aufgabe ein Weg.** Für jede Stelle, die heute mehrere Beans oder Methoden durchprobiert, bestimmt die Umsetzung
anhand der Klassen in `build/studio/WEB-INF/lib` (etwa mit `javap`), welche Bean mit welcher Methode in 4.7.2 die
Aufgabe erfüllt. Nur dieser Weg bleibt, `respondsTo`-Prüfungen dafür entfallen. Ist der verbleibende Weg ein anderer als
der, den der Code heute zuerst nimmt, und lässt sich nicht belegen, dass er dasselbe liefert, bleibt der heutige erste
Weg und die Abweichung wird in der Abschlussmeldung genannt. Die Entscheidung je Stelle steht als Tabelle in der
Abschlussmeldung.

**Toter Code.** `SiteGroupSupport` ist nur über `resolveFromLegacyPermissions` erreichbar, das ohne
`cstudioPermissionsService` sofort `null` liefert. Beides entfällt. Ebenso entfallen Wege, die in 4.7.2 nie ein Ergebnis
liefern und deren Ergebnis heute schon der Ersatzwert ist:

- `RecycleBinPermissionSupport`: die Admin-Prüfung über `securityService` und `hasPermission` auf mehreren Beans. Es
  bleibt `cstudioSecurityService.getUserPermissions`, der einzige Weg, der heute antwortet. Er liefert Namen als
  `Set<String>`, die rekursive Suche in Maps entfällt.
- `NotificationEmailService`: die E-Mail aus dem Profil über `securityService.getUserProfile`.
- `ContentTypeSupport`: die Abfrage über `contentService`, `cstudioContentService`, `contentRepository` und
  `contentStore`. v2 hat kein `getContent(String, String)`, v1 und `contentRepository` liefern dort einen
  `InputStream` ohne Typ.
- `WorkflowPackageService`: der interne Name über `contentService.getContent`, das es in v2 nicht gibt.
- `RecycleBinService`: die Metadaten über `cstudioContentService.getContent`, das einen `InputStream` liefert. Gespeichert
  wird wie bisher nur der Name aus dem Pfad.

**Publishing-Ziele.** `PublishingEnvironmentSupport` wird eine Instanz mit `publishService` statt statischer Methoden
mit `applicationContext`. `publishService.getAvailablePublishingTargets` liest Live und Staging selbst aus
`cstudioServicesConfig`, der Rückgriff darauf entfällt. Gleichwertig ist das nicht ganz: die Methode verlangt
`@HasAnyPermissions(publish, content_read)`, `cstudioServicesConfig` prüft nichts. Ein Benutzer ohne diese Rechte bekommt
jetzt den Standardwert (Live `live`, kein Staging) statt der konfigurierten Ziele. Das wird bewusst hingenommen,
denn ohne diese Rechte kann er ohnehin nicht publizieren. `studio.workflowService` bekommt `WorkflowStepActionService`
direkt, er hat mit den Zielen nichts zu tun.

**Doppelte Wege.** Wo v2 und v1 dieselbe Aufgabe erfüllen, entscheidet die Berechtigungsprüfung der Studio-Methode
(per `javap -v` geprüft), welcher Weg bleibt. Ziel ist dasselbe Ergebnis wie bisher, auch für Benutzer mit wenig Rechten.

- `contentExists` trägt in v2 `@HasPermission(content_read)`, in v1 keine Prüfung. `RecycleBinService` fiel bisher bei
  einem Fehler von v2 auf v1 zurück und nutzt jetzt direkt v1. So hängt die Kollisionsprüfung beim Wiederherstellen
  nicht vom Leserecht ab. `ContentTypeSupport` übergeht einen Fehler der Prüfung wie bisher und liest trotzdem.
- `getContentAsResource` hat in v2 keine Berechtigungsprüfung. Der Rückgriff auf `cstudioContentService.getContentAsString`
  in `ContentTypeSupport` und `WorkflowDefinitionService` fängt also keinen Fall ab, den v2 ablehnt, und entfällt.
- `deleteContent` in `RecycleBinService` lief schon bisher allein über v2 (`@HasPermission(content_delete)`), ein
  Rückgriff griff nur, wenn die Methode fehlte. Unverändert.
- `publishService.getAvailablePublishingTargets` siehe Publishing-Ziele, die Abweichung ist hingenommen.
- Bei SMTP ohne Anmeldung gibt es `mailSenderNoAuth` immer, der Rückgriff auf `mailSender` entfällt.

**Nebenbei.** Die Doku zum E-Mail-Versand in `docs/ARCHITECTURE_DIAGRAM.md` und `docs/CANONICAL_MODEL.md` und ein Linktext in
`docs/WORKFLOW_DEFINITIONS.md` werden dem tatsächlichen Stand angeglichen, das Verhalten bleibt gleich.

**Logs.** Neue und geänderte Logzeilen nennen bei einem Fehler nur die Exception-Klasse, nie deren Text oder einen Pfad.

**DataSource.** `WorkflowDb` bekommt die DataSource im Konstruktor. Die Suche über drei Namen und die Test-Verbindung
entfallen, `StudioBeans` liefert `dataSource`.

**Tests.** Specs, die heute eine Map als `applicationContext` bauen, übergeben die gemockten Beans direkt. Eine neue
`StudioBeansSpec` prüft Binding und `ApplicationContext`, das Behalten nach dem ersten Zugriff und den Fehler mit Namen.

## Risks / Trade-offs

- [Ein bisher genutzter Ersatzweg war im Betrieb doch der wirksame] → Die Bestimmung je Stelle stützt sich auf die
  Klassen von 4.7.2, die Integrationstests laufen vollständig. Unklare Fälle behalten den heutigen ersten Weg.
- [Mit `restrictBeans` scheitert das Plugin früher und vollständig] → Gewollt, die Meldung nennt die fehlende Bean.
- [Der Rückgriff auf `userServiceInternal` greift nur ohne `userService`, das `StudioBeans` aber schon verlangt] → Er
  bleibt unverändert, bis über den Zugriff auf Daten fremder Benutzer entschieden ist. Ein Fehlschlag von `userService`
  wegen fehlendem `read_users` führt wie bisher nicht zum Rückgriff.
- [Die Metadaten im Papierkorb und der interne Name eines Pakets aus einem Listener kamen nie aus Studio] → Das Entfernen
  der toten Abfragen ändert nichts daran. Ob sie über `cstudioContentService.getContentItem` gelesen werden sollen, ist
  eine fachliche Frage für einen eigenen Change.

## Bekannte Lücken, nicht Teil dieses Changes

Die folgenden Punkte bestehen schon vor diesem Change. Er ändert das Verhalten dort nicht, die Doku beschreibt weiter das
gewollte Verhalten.

- Papierkorb: Eine Ausnahme für Site-Admins gibt es nicht. Sie hing an `securityService`, das in 4.7.2 fehlt. Ob ein
  Admin den Papierkorb nutzen darf, entscheidet allein die Permission-Mapping über `getUserPermissions`.
- Papierkorb und Listener: Die Metadaten eines Eintrags (letzter Bearbeiter, Ersteller, Datumsfelder, Sandbox-Zustand)
  und der interne Name eines Pakets aus einem Listener wurden nie aus Studio befüllt. Name und Titel kommen aus dem Pfad.
- `NotificationEmailService`: Der Rückgriff auf `userServiceInternal` bleibt unverändert, greift aber nur ohne
  `userService`, das `StudioBeans` schon verlangt.
