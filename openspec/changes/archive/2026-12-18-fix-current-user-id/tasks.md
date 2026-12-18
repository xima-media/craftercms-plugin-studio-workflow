## 1. Studio-Benutzer in eigener Klasse

- [x] 1.1 Neuer Werttyp `model/CurrentUser.groovy` mit `id` (`Long`) und `username` (`String`), unveränderlich, Doc nach der Plugin-`CLAUDE.md`
- [x] 1.2 Neue Klasse `util/StudioUserSupport.groovy` nach dem Muster von `SiteRoleSupport`. `getCurrentUser()`: einmal `userService.getCurrentUser()`, Rückgabe `CurrentUser`, `IllegalStateException` bei fehlender Bean, fehlendem Benutzer, fehlender ID oder leerem Namen
- [x] 1.3 `WorkflowContext.resolveUserIdByUsername` als `StudioUserSupport.findUserIdByUsername` übernehmen, Verhalten unverändert, `@Deprecated`. Der Doc-Block nennt `read_users` als Grund, das fehlende Ergebnis für Redakteure und die Ablösung mit der Entscheidung über Daten fremder Benutzer. `CommentService.notifyMentionedUsers` ruft die neue Methode auf
- [x] 1.4 Aus `WorkflowContext` entfernen: `resolveUserId`, `resolveUsername` samt `request.remoteUser`, v1-Aufrufen und Ersatz `unknown`, sowie `resolveUserIdByUsername`
- [x] 1.5 `WorkflowContext.create(applicationContext)`: Parameter `pluginConfig` und `ignoredAutoMigrate` entfernen, Doc ergänzen
- [x] 1.6 Docs der geänderten Einheiten nach der Plugin-`CLAUDE.md`, `@author` und `@since` der Dateien prüfen
- [x] 1.7 `WorkflowContext` erzeugt `StudioUserSupport` wie jeden anderen Baustein und stellt die Instanz als Feld `studioUserSupport` bereit. `CommentService` bekommt dieselbe Instanz über den Konstruktor statt des `applicationContext`
- [x] 1.8 Logzeilen in `CommentService` ohne Benutzername, User-ID und andere Werte aus dem Request, nach der Logging-Regel der Plugin-`CLAUDE.md`
- [x] 1.9 Stille Ersatzwerte für den Benutzer entfernen: `AuditLogService.record` lehnt einen leeren Benutzernamen ab, `RecycleBinDao.insert` ohne `0` und `unknown`, `RecycleBinService` lehnt in `binPaths`, `restoreItem` und `purgeItem` einen fehlenden Benutzer ab, bevor sich Inhalt ändert, `WorkflowPackageService.removePackage` ohne `system` und mit Pflicht-Benutzernamen, geprüft vor dem Löschen. `CommentService.createComment` verlangt den Autor, der Ersatz `Someone` entfällt. `NotificationService` lehnt eine User-ID kleiner oder gleich 0 ab
- [x] 1.10 Logzeilen ohne Benutzername, User-ID, E-Mail-Adresse und Werte aus dem Request auch in `NotificationService`, `NotificationEmailService`, `RecycleBinService`, `RecycleBinPermissionSupport`, `WorkflowStepActionService`, `WorkflowContentEventService` und `WorkflowContentLifecycleBridge`. `executeAction` verliert den nur fürs Log genutzten Parameter `workflowPackageId`

## 2. REST-Scripts

- [x] 2.1 Alle Scripts unter `authoring/scripts/rest/plugins/de/xima/craftercms/plugin/crafterwf/`, die `resolveUserId` oder `resolveUsername` aufrufen: einmal `def currentUser = ctx.studioUserSupport.getCurrentUser()` nach `WorkflowContext.create`, danach `currentUser.id` und `currentUser.username`. Sonst keine Änderung an den Scripts
- [x] 2.2 Alle Aufrufe von `WorkflowContext.create` auf `WorkflowContext.create(applicationContext)` umstellen
- [x] 2.3 Restsuche: `grep -rnE "resolveUserId\b|resolveUsername|resolveUserIdByUsername|WorkflowContext.create\([^)]*," authoring test` findet nichts mehr

## 3. Content-Lifecycle-Bridge

- [x] 3.1 `WorkflowContentLifecycleBridge.handle`: ID und Name aus `ctx.studioUserSupport.getCurrentUser()`, `resolveUsername(user)` mit `system` und der Ersatz `0` entfallen, `WorkflowContext.create(applicationContext)`. Ein Fehler läuft in den bestehenden `catch` und wird als Warnung geloggt, ohne Benutzername oder User-ID. Parameter `user` bleibt als Teil des Bridge-Vertrags in der Signatur, das Doc nennt, dass das Plugin stattdessen den angemeldeten Benutzer nutzt
- [x] 3.2 Die Datei unter `authoring/default-site/` bleibt unberührt

## 4. Endpunkt `notification/create` entfernen

- [x] 4.1 `authoring/scripts/rest/plugins/de/xima/craftercms/plugin/crafterwf/notification/create.get.groovy` löschen
- [x] 4.2 `createNotification` aus `src/crafterwf-widget-bundle/src/api/notificationApi.ts` entfernen, samt nicht mehr genutzter Imports. `(cd src && vp check && vp test && vp run build)` grün

## 5. Tests

- [x] 5.1 Neue `StudioUserSupportSpec`: `getCurrentUser` liefert ID und Namen aus `getCurrentUser()` und ruft `getUserByIdOrUsername` nie auf. Wirft ohne Bean, ohne Benutzer, ohne ID und mit leerem Namen. Mock von `UserService` über eine Map als `applicationContext` wie in `SiteRoleSupportSpec`
- [x] 5.2 `StudioApi.fromEnvironment(String tokenVariable = 'CRAFTER_API_TOKEN')`, Doc angepasst. Neue Methode für die eigene User-ID über `/studio/api/2/users/me`
- [x] 5.3 `ApiSpecification`: zweiter Client `authorApi` aus `CRAFTER_API_TOKEN_AUTHOR`, nur wenn die Variable gesetzt ist. `TestFixtures` legt eine Benachrichtigung für den Redakteur über einen Kommentar mit `mentionedUserIds` an und archiviert sie im Cleanup mit dessen Token
- [x] 5.4 `NotificationApiSpec`: die vier Features zu Liste und Zähler, einzeln gelesen, alle gelesen sowie Erledigt und Archiv laufen über den Redakteur, mit `@Requires` auf `CRAFTER_API_TOKEN_AUTHOR`. Neues Feature: Die Benachrichtigung des Redakteurs fehlt in der Liste des Admins. Die Features zu Einstellungen bleiben beim Admin und ohne Bedingung
- [x] 5.5 `WorkflowPackageApiSpec`: Der Teil zu Benachrichtigungen im Test zum Löschen eines Pakets wird ein eigenes Feature mit `@Requires`, der Rest bleibt ohne Bedingung. `notification/create` kommt in keiner Spec mehr vor
- [x] 5.6 Unit-Tests: neue `AuditLogServiceSpec` für einen fehlenden Benutzernamen, in `WorkflowPackageServiceSpec` ein Feature, dass `removePackage` ohne Benutzernamen nichts löscht
- [x] 5.7 Neue `CommentServiceSpec`: `createComment` lehnt einen fehlenden Autor ab und schreibt nichts, Erwähnte per Benutzername über `StudioUserSupport`, keine Benachrichtigung an den Autor selbst, der Text nennt den Autor beim Benutzernamen

## 6. Dokumentation und Umgebung

- [x] 6.1 `docs/FUNCTIONAL_SPEC.md`, Tabelle „CrafterCMS integration“: `userService` liefert ID, Namen und Rollen des angemeldeten Benutzers ohne `read_users`. Die Auflösung Erwähnter per Benutzername braucht `read_users` und funktioniert nur für Admins
- [x] 6.2 `docs/API_CONTRACT.md` und `docs/NOTIFICATIONS.md`: `notification/create` entfernen, in `NOTIFICATIONS.md` Erwähnungen als einzige Quelle nennen
- [x] 6.3 `.env.example`, Plugin-`CLAUDE.md` (Tabelle der Variablen, Absatz zu den Integrationstests) und `README.md`: `CRAFTER_API_TOKEN_AUTHOR` als optionaler Token eines Redakteurs ohne `read_users`, mit dem Hinweis auf `manage_access_token` und dass die Features dazu ohne ihn übersprungen werden. Die Beschreibung von `CRAFTER_API_TOKEN` nennt den Admin. In der Plugin-`CLAUDE.md` außerdem den Abschnitt „Lokale Umgebung und Tokens“ an die eigenständige `.env` anpassen: kein Symlink auf die `.env` der Site, nur die Variablen des Plugins, `CRAFTER_PREVIEW_TOKEN` aus der Tabelle entfernen, weil das Plugin die Engine nicht aufruft. `CRAFTER_CONTAINER_NAME` als optionale Variable in `.env.example` aufnehmen und in der Tabelle als optional kennzeichnen, die Beispiele mit `docker logs` bleiben

## 7. Gesamtprüfung

- [x] 7.1 `./gradlew compileGroovy` und `./gradlew test` grün, danach `./update.sh` erfolgreich
- [x] 7.2 `./gradlew integrationTest` vollständig grün gegen das laufende Crafter, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`. Ohne ihn erscheinen die betroffenen Features als übersprungen
- [x] 7.3 Dem Entwickler melden, was im Browser mit einem Account ohne `read_users` zu prüfen ist: Ersteller eines neuen Pakets gesetzt, Paket aus einem Content-Listener mit eigener User-ID und eigenem Namen im Audit
