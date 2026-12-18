## Why

Das Plugin ermittelt die User-ID des angemeldeten Benutzers über `userService.getUserByIdOrUsername`. Diese Abfrage
ist für das Lesen beliebiger Benutzer gedacht und verlangt das globale Studio-Recht `read_users`, das im Standard nur
`system_admin` hat. Für Redakteure scheitert sie, der Fehler wird verschluckt und die ID wird `0` oder bleibt leer.
Studio liefert die eigenen Daten aber ohne jedes Recht über `userService.getCurrentUser()`. Der Fehler liegt also in
der Implementierung, nicht in fehlenden Rechten.

Die Folgen für Redakteure:

- Alle teilen sich die Benachrichtigungen des Benutzers `0`, also Liste, Zähler, Gelesen-Status und Einstellungen.
- Pakete, Kommentare, Anhänge, Audit-Einträge und Papierkorb-Aktionen tragen keine oder die falsche User-ID.
- Pakete, die ein Content-Listener beim Speichern anlegt, stehen ebenfalls auf `0`.

Ermittelt wurde das bei der Analyse, wie Klarnamen anderer Benutzer für Redakteure angezeigt werden können.

## What Changes

- Eine eigene Klasse `util/StudioUserSupport` liefert mit `getCurrentUser()` ID und Benutzernamen des angemeldeten
  Benutzers zusammen, beides aus `userService.getCurrentUser()`. Kann Studio den Benutzer nicht liefern, scheitert der
  Aufruf, statt mit der ID `0` oder dem Namen `unknown` weiterzurechnen.
- `resolveUserId` und `resolveUsername` entfallen, ebenso das Lesen von `request.remoteUser` und die deprecated
  v1-Aufrufe `securityService.getCurrentUser()` und `getAuthentication()`. Alle REST-Scripts rufen stattdessen einmal
  `StudioUserSupport.getCurrentUser` auf.
- Die Content-Lifecycle-Bridge nutzt ebenfalls `StudioUserSupport.getCurrentUser`. Der Lifecycle läuft synchron im
  Request des Speichernden, der Benutzer ist also bekannt. Der Ersatzname `system` und die ID `0` entfallen. Fehlt der
  Benutzer doch, wird kein Paket angelegt und eine Warnung geloggt.
- `WorkflowContext.resolveUserIdByUsername` wird nur noch für fremde Benutzer gebraucht, also für Erwähnungen in
  Kommentaren. Es zieht als `StudioUserSupport.findUserIdByUsername` um und wird als `@Deprecated` markiert, mit dem
  Grund: Es braucht `read_users` und funktioniert für Redakteure nicht. Abgelöst wird es, wenn über den Zugriff auf
  Daten fremder Benutzer entschieden ist.
- `WorkflowContext` verliert damit die Benutzerauflösung und bleibt Fabrik der Services. Seine Methode `create`
  verliert die ungenutzten Parameter `pluginConfig` und `ignoredAutoMigrate`, alle Aufrufe lauten
  `WorkflowContext.create(applicationContext)`.
- **BREAKING** Der Endpunkt `notification/create` entfällt. Er legte per GET eine Benachrichtigung für eine beliebige
  `userId` an, jeder angemeldete Benutzer konnte damit jedem anderen Benachrichtigungen schicken, schon über einen Link.
  Genutzt haben ihn nur die Integrationstests, die Frontend-Funktion `createNotification` ist toter Code und entfällt
  mit. Benachrichtigungen entstehen danach nur aus fachlichen Ereignissen, heute aus Erwähnungen.
- Die Integrationstests für Benachrichtigungen erzeugen ihre Benachrichtigung über eine Erwähnung: Der bisherige
  Token-Benutzer erwähnt einen zweiten Benutzer ohne `read_users`, der sie mit seinem eigenen Token prüft. Damit prüfen
  die Tests zugleich diesen Fix für Redakteure. Der zweite Token ist optional, weil ein Redakteur einen Token nur mit
  dem globalen Recht `manage_access_token` erzeugen kann, das im Standard fehlt. Ohne ihn werden diese Tests
  übersprungen.
- Auch Services und DAOs setzen keinen Ersatz mehr für den Benutzer ein. Audit-Log, Papierkorb, Kommentare und das
  Entfernen eines Pakets lehnen einen fehlenden Benutzer ab, bevor sie etwas ändern, statt `0`, `unknown`, `system`
  oder `Someone` einzutragen. Benachrichtigungen verlangen eine positive User-ID.
- Logzeilen enthalten keine Benutzernamen, User-IDs, E-Mail-Adressen und Werte aus dem Request mehr, nach der
  Logging-Regel der Plugin-`CLAUDE.md`. Das betrifft die Services zu Kommentaren, Benachrichtigungen, E-Mails,
  Papierkorb, Step-Aktionen und Content-Events sowie die Bridge.
- Nicht enthalten: Erwähnungen und E-Mails an andere Benutzer, soweit sie `read_users` brauchen. Beides betrifft fremde
  Benutzer und hängt an derselben offenen Entscheidung.

## Capabilities

### New Capabilities

- `acting-user`: Wie das Plugin den angemeldeten Benutzer erkennt, dessen ID und Namen es an Daten und
  Benachrichtigungen schreibt, ohne dafür Rechte zu brauchen, die Redakteure nicht haben.
- `notifications`: Wie Benachrichtigungen entstehen und wem sie gehören, soweit dieser Change sie festlegt.

### Modified Capabilities

## Impact

- `WorkflowContext.groovy`: entfernt `resolveUserId`, `resolveUsername` und `resolveUserIdByUsername`, `create` ohne
  `pluginConfig` und `ignoredAutoMigrate`.
- Neu `util/StudioUserSupport.groovy` und der Werttyp `model/CurrentUser.groovy`.
- `CommentService.groovy`: Erwähnte über `StudioUserSupport.findUserIdByUsername`.
- Alle REST-Scripts, die `resolveUserId`, `resolveUsername` oder `WorkflowContext.create` aufrufen. Antworten und
  Fehlerverhalten der Endpunkte ändern sich dadurch nicht, ein Umbau auf den Antwort- und Fehlervertrag ist nicht Teil
  des Changes.
- Entfernt: `notification/create.get.groovy` und `createNotification` in
  `src/crafterwf-widget-bundle/src/api/notificationApi.ts`.
- `WorkflowContentLifecycleBridge.groovy`: Benutzer über `StudioUserSupport`, `WorkflowContext.create` ohne die
  ungenutzten Parameter. Die Datei in `authoring/default-site/` bleibt unberührt, es braucht keine Neuinstallation.
- `AuditLogService`, `RecycleBinDao`, `RecycleBinService`, `WorkflowPackageService`, `CommentService` und
  `NotificationService`: fehlender Benutzer wird abgelehnt statt ersetzt.
- Logzeilen in `CommentService`, `NotificationService`, `NotificationEmailService`, `RecycleBinService`,
  `RecycleBinPermissionSupport`, `WorkflowStepActionService`, `WorkflowContentEventService` und der Bridge.
  `WorkflowStepActionService.executeAction` verliert den nur fürs Log genutzten Parameter `workflowPackageId`.
- Unit-Tests: neu `StudioUserSupportSpec` und `AuditLogServiceSpec`, ein neues Feature in `WorkflowPackageServiceSpec`.
- Integrationstests: `StudioApi`, `ApiSpecification`, `TestFixtures`, `NotificationApiSpec`, `WorkflowPackageApiSpec`.
- Neue optionale Variable `CRAFTER_API_TOKEN_AUTHOR` in `.env.example`, der Plugin-`CLAUDE.md` und `README.md`.
- `docs/FUNCTIONAL_SPEC.md` (Zeile zu `userService`), `docs/API_CONTRACT.md` und `docs/NOTIFICATIONS.md` (Endpunkt
  `notification/create`).
- `docs/ARCHITECTURE_DIAGRAM.md` und das Service-Diagramm in `docs/API_CONTRACT.md`: `StudioUserSupport` als Baustein
  von `WorkflowContext`.
- Vorhandene Datensätze mit der ID `0` oder ohne ID werden nicht angepasst.
