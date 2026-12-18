## 1. Prüfen statt migrieren

- [x] 1.1 Neue `rest/ServiceUnavailableException` mit Status 503 nach dem Muster von `ConflictException`, Doc nach der Plugin-`CLAUDE.md`
- [x] 1.2 `ApiErrorCode`: `SCHEMA_NOT_READY`, `SCHEMA_PRIVILEGES_MISSING`, `SCHEMA_MIGRATION_LOCKED`, Doc je Konstante wie bei den bestehenden
- [x] 1.3 `SchemaMigrator`: statischer Merker `schemaReady` (`volatile`, nicht `final`, Kommentar zum Grund wie bei `RestEndpoint.logger`) und `requireReady()` nach design.md, wirft `ServiceUnavailableException(SCHEMA_NOT_READY, [:], …)`. Eine erfolgreiche Migration setzt den Merker. `isSchemaReady` wird für Specs überschreibbar (nicht `private`) und reicht technische Fehler der Datenbank durch, statt sie als nicht aktuell zu werten
- [x] 1.4 `SchemaMigrator.migrateIfNeeded`: wirft `ConflictException(SCHEMA_MIGRATION_LOCKED, [:], …)`, wenn der Lock nach allen Versuchen fehlt und `isSchemaReady` dann noch falsch ist. Doc mit `@throws`
- [x] 1.5 `SchemaMigrator.getStatus`: liefert `installed`, `upToDate`, `version`, `latestVersion`, `schemaName` nach design.md, nutzt `isSchemaReady`, wirft bei einem Lesefehler. Doc anpassen
- [x] 1.6 `WorkflowDb`: `installSchema` entfernen, `migrate` bleibt, neu `requireReady` delegiert an `SchemaMigrator`. Docs
- [x] 1.7 `WorkflowContext`: `create` ruft `db.requireReady()` statt `db.migrate()`. Neue `createForSchemaSetup(applicationContext)` ohne Prüfung, Doc nennt sie als einzige Ausnahme für die Schema-Endpunkte. Gemeinsamer Bau über den privaten Konstruktor
- [x] 1.8 `WorkflowAdminService.installSchema`: ruft `db.migrate()`, liefert danach `getSchemaStatus()`, übersetzt einen fehlenden Grant (MariaDB 1044 oder „access denied“ in einer Meldung der Ursachenkette) in `ConflictException(SCHEMA_PRIVILEGES_MISSING)`, lässt `ApiException` durch. `schemaInstallFailure` entfällt. Docs
- [x] 1.9 `WorkflowContentLifecycleBridge`: eigener `catch (ServiceUnavailableException)`, der `SCHEMA_NOT_READY` als Warnung ohne Stacktrace loggt, Doc ergänzen
- [x] 1.10 Restsuche: `grep -rnE "installSchema\(\)|\.migrate\(\)|remedialAction" authoring src` findet `migrate()` nur in `WorkflowAdminService`, `remedialAction` nicht mehr

## 2. REST-Endpunkte

- [x] 2.1 `admin/schema/status.get.groovy` nach dem Muster der Plugin-`CLAUDE.md`: `RestEndpoint.handle(response, params, 'admin/schema/status')`, `RequestInput.requireSiteId(params)`, `WorkflowContext.createForSchemaSetup`, Rückgabe `ctx.adminService.getSchemaStatus()`
- [x] 2.2 `admin/schema/install.get.groovy` löschen, neu `admin/schema/install.post.groovy` im Rahmen, `siteId` aus den Parametern, `createForSchemaSetup`, Rückgabe `ctx.adminService.installSchema()`
- [x] 2.3 `workflow-bypass/check.get.groovy` im Rahmen nach design.md: `contentPaths` über `RequestInput.optionalStringList`, leer → `InvalidInputException(MISSING_PARAMETER, [name: 'contentPaths'], …)`, `action` optional mit Vorgabe `publish`. `WorkflowBypassService` meldet eine unbekannte Aktion als `InvalidInputException(INVALID_PARAMETER, [name: 'action'], …)`

## 3. Frontend

- [x] 3.1 `adminApi.ts`: `SchemaStatus` mit `installed`, `upToDate`, `version`, `latestVersion`, `schemaName`. `getSchemaStatus` über `pluginApiGet`, `installSchema` über `pluginApiPost` mit `{}`, typisiert, TSDoc nennt die Fehlercodes
- [x] 3.2 `bypassApi.ts`: `checkWorkflowBypass` über `pluginApiGet` mit `contentPaths` und `action`, typisiertes Ergebnis statt `AjaxResponse`. Aufrufer im Guard anpassen
- [x] 3.3 `pluginErrorMessages.ts`: Meldungen für `SCHEMA_NOT_READY` (ein Administrator muss die Workflow-Datenbank unter Project Tools → Crafter Workflow installieren oder aktualisieren), `SCHEMA_PRIVILEGES_MISSING` (Datenbankbenutzer von Studio braucht Rechte auf das Schema, ein Systemadministrator muss sie einrichten, ohne Dateinamen) und `SCHEMA_MIGRATION_LOCKED` (Migration läuft bereits, später erneut versuchen). Deutsche Texte in `de.json`
- [x] 3.4 `GeneralTab.tsx`: drei Zustände nach design.md, Aktion „Installieren“ bzw. „Aktualisieren“ öffnet `SchemaInstallDialog`, Fehler des Status über `formatPluginApiError`. `onSchemaReady` nur bei `upToDate`. Der Sonderfall ohne Status mit Bootstrap-Button entfällt
- [x] 3.5 `SchemaInstallDialog.tsx`: Ergebnis direkt als `SchemaStatus`, Erfolg bei `upToDate`, Fehler über `formatPluginApiError`. Texte nennen auch das Aktualisieren
- [x] 3.6 `ProjectToolsConfiguration.tsx`: Tabs Workflows und Audit hängen an `upToDate`
- [x] 3.7 `WorkflowBypassGuard.tsx` und `WorkflowBypassDialog.tsx`: bei `SCHEMA_NOT_READY` Dialog mit dem Hinweis aus `formatPluginApiError`, Studios Dialog wird nicht wiederhergestellt. Jeder andere Fehler wie bisher
- [x] 3.8 `Board.tsx`: prüfen, dass `SCHEMA_NOT_READY` aus `workflow/board` über den bestehenden Fehlerweg mit der Meldung erscheint, sonst nichts ändern
- [x] 3.9 Alle geänderten Dateien: TSDoc nach der Plugin-`CLAUDE.md`, neue Texte in `de.json`, ungenutzte Imports entfernt (`pluginGet`/`pluginPost` nur dort, wo sie noch gebraucht werden)

## 4. `update.sh`

- [x] 4.1 `CRAFTER_API_TOKEN` bleibt optional. Fehlt er, wird die Migration nach dem Reload mit einem Hinweis übersprungen, der die Variable nennt, und das Skript endet erfolgreich
- [x] 4.2 Ist der Token gesetzt, nach erfolgreichem Reload POST auf `admin/schema/install` mit Bearer-Token und `{}`, Status und `result.error.code` auswerten, bei Fehler abbrechen, ebenso bei 200 ohne `upToDate: true`. Token nie ausgeben. Erfolgsmeldung nennt die Schema-Version
- [x] 4.3 Kommentare im Skript für den neuen Schritt nach den Regeln der Plugin-`CLAUDE.md`

## 5. Tests

- [x] 5.1 `SchemaApiSpec`: Status liefert alle fünf Felder, aktuelles Schema hat `version == latestVersion`, Installation per POST erfolgreich mit `upToDate` und unveränderter Version. `SCHEMA_NOT_READY`, fehlender Grant und belegter Lock sind gegen das laufende Crafter nicht herstellbar, sie prüfen die Unit-Specs
- [x] 5.2 `WorkflowBypassApiSpec`: bestehende Features auf das Ergebnis nach dem Vertrag umstellen, neues Feature ohne `contentPaths` → 400 `MISSING_PARAMETER` mit `params.name` `contentPaths`, neues Feature mit unbekannter `action` → 400 `INVALID_PARAMETER` mit `params.name` `action`. `WorkflowBypassServiceSpec` erwartet `INVALID_PARAMETER` statt `IllegalArgumentException`
- [x] 5.3 Neue Unit-Spec zu `SchemaMigrator.requireReady`: aktuelles Schema setzt den Merker und prüft danach nicht erneut, nicht aktuelles Schema (fehlendes Schema, zu niedrige Version) wirft 503 `SCHEMA_NOT_READY` und prüft beim nächsten Aufruf erneut, ein Fehler der Datenbank wird in `requireReady` und `getStatus` durchgereicht und setzt den Merker nicht. Merker in `setup`/`cleanup` zurücksetzen
- [x] 5.4 Neue Unit-Spec `WorkflowAdminServiceSpec`: `installSchema` übersetzt 1044 und „access denied“ in der Ursachenkette in `SCHEMA_PRIVILEGES_MISSING` mit 409, reicht `SCHEMA_MIGRATION_LOCKED` durch, jede andere Exception bleibt unverändert
- [x] 5.5 `RestEndpointSpec`: `ServiceUnavailableException` ergibt 503 mit Code und wird als Warnung ohne Stacktrace geloggt
- [x] 5.6 Frontend: `adminApi.test.ts` für Status per GET und Installation per POST, neuer Test für `checkWorkflowBypass` nach dem Muster von `adminApi.test.ts`, `pluginErrorMessages.test.ts` für die drei neuen Codes. Übersetzungstest bleibt grün

## 6. Dokumentation

- [x] 6.1 Plugin-`CLAUDE.md`: Tabelle der Exceptions um `ServiceUnavailableException` (503) ergänzen. „Änderung ins laufende Crafter bringen“ nennt, dass `update.sh` mit `CRAFTER_API_TOKEN` das Schema migriert, der Punkt zum MariaDB-Schema unter „Nicht abgedeckt“ beschränkt sich auf die Erstinstallation samt Grant. „Lokale Umgebung und Tokens“: `update.sh` nutzt `CRAFTER_API_TOKEN` optional für die Migration. `.env.example` anpassen, falls sie die Zuordnung nennt
- [x] 6.2 `docs/API_CONTRACT.md`: 503 und `SCHEMA_NOT_READY` im Abschnitt zum Vertrag, Abschnitte zu `admin/schema/status`, `admin/schema/install` und `workflow-bypass/check` mit Methode, Feldern und Fehlercodes, alle drei in der Liste der Endpunkte nach dem Vertrag
- [x] 6.3 `docs/DATABASE_SCHEMA.md`: Abschnitt zur Migration ohne „Lazy migrate on first API call“, Installation und Update nur über Project Tools bzw. `admin/schema/install` per POST, Sperre mit `SCHEMA_NOT_READY`, Diagramm anpassen. `docs/README.md` nennt die aktuelle Version statt V019, `docs/ARCHITECTURE_DIAGRAM.md` prüfen
- [x] 6.4 `docs/WORKFLOW_BYPASS_GUARD.md`: Verhalten bei `SCHEMA_NOT_READY` und Parameter `contentPaths`
- [x] 6.5 `README.md`: Abschnitt Installation ohne die Warnung zum Lock, Abschnitt „Install the schema“ nennt auch das Aktualisieren nach einem Plugin-Update und dass das Plugin bis dahin mit einem Hinweis den Dienst verweigert

## 7. Gesamtprüfung

- [x] 7.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, Frontend nach „Frontend-Build“
- [x] 7.2 Frontend bauen und nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen, `update.sh` meldet den Schema-Stand
- [x] 7.3 `./gradlew integrationTest` vollständig grün
- [x] 7.4 Per `curl` nach der Plugin-`CLAUDE.md` prüfen: `admin/schema/status` meldet `upToDate: true`, ein Aufruf eines fachlichen Endpunkts erzeugt im Log keine Migrationszeile
