## 1. Werttyp

- [x] 1.1 `CurrentUser`: Konstruktor wirft `IllegalArgumentException` bei `id` null oder ≤ 0 und bei leerem `username`, speichert den getrimmten Namen. Doc nach der Plugin-`CLAUDE.md` nennt die Invariante
- [x] 1.2 `StudioUserSupport.getCurrentUser`: prüft weiterhin selbst und wirft `IllegalStateException` mit den bisherigen Meldungen, bevor es `CurrentUser` baut

## 2. Services

Für jede Methode gilt die Regel aus design.md: handelt sie für den angemeldeten Benutzer oder liest sie seine eigenen Daten, nimmt sie `CurrentUser currentUser` statt des Paars bzw. des einzelnen Werts. Docs und `@param` werden mitgezogen, `@author`/`@since` nach der Plugin-`CLAUDE.md` ergänzt, wo sie fehlen.

- [x] 2.1 `AuditLogService.record`, Prüfung des Namens entfällt, Prüfung auf `null`
- [x] 2.2 `CommentService`: `createComment`, `resolveComment`, `archiveComment`, `notifyMentionedUsers` (Autor). `mentionedUserIds` bleibt
- [x] 2.3 `NotificationService`: `listNotifications`, `countUnread`, `getPreferences`, `savePreferences`, `markRead`, `markAllRead`, `resolveNotification`, `archiveNotification`, `requireNotification`. `createNotification` und `requireUserId` bleiben für den Empfänger. `NotificationEmailService` bleibt unverändert
- [x] 2.4 `RecycleBinService`: `canAccess`, `listItems`, `binPaths`, `checkRestore`, `restoreItem`, `purgeItem`, `binSinglePath` und weitere private Methoden mit dem Handelnden. `requireActingUser` entfällt
- [x] 2.5 `RecycleBinPermissionSupport`: alle Methoden, die Rechte des Handelnden prüfen (`canAccessRecycleBin`, `canBinContent`, `canRestore`, `hasContentWritePermission`, `hasContentDeletePermission`, `hasAnyPermission`, `requireRecycleBinAccess`, `requireBinContent`, `isSiteOrSystemAdmin` und die `resolveFrom…`-Methoden), intern `currentUser.username` an Studio. `SiteGroupSupport` bleibt
- [x] 2.6 `WorkflowAdminService`: `saveWorkflowDefinition`. `createWorkflow` verliert den ungenutzten Benutzer-Parameter ganz, statt ihn umzustellen (Doc nannte ihn „not used yet“), Aufruf in `admin/workflow/create.get.groovy` anpassen, das Script liest den Benutzer dann nicht mehr
- [x] 2.7 `WorkflowBoardService.getBoard`
- [x] 2.8 `WorkflowContentEventService.processContentEvent`
- [x] 2.9 `WorkflowDefinitionService.saveWorkflowDefinition`, auch die Signatur der übergebenen Closure `reassignPackagesFn`, falls sie den Benutzer trägt
- [x] 2.10 `WorkflowPackageService`: `createPackage`, `createPackageInWorkflow`, `movePackage`, `runStepActionsIfNeeded`, `removePackage`, `updatePackageTitle`, `updatePackageDueOn`, `updatePackageDescription`, `enrollContentFromListener`, `attachContent`, `removeAttachment`
- [x] 2.11 `WorkflowStepActionService`: `onPackageEnteredStep`, `executeRemoveAction`, `failAndRevert`, `recordStepActionAudit` und weitere Methoden mit dem Handelnden
- [x] 2.12 Restsuche über `authoring/scripts/classes` nach Signaturen mit `userId`, `username`, `authorId`, `authorUsername`: übrig bleiben nur DAOs, Empfänger, Erwähnte, `SiteGroupSupport`, `NotificationEmailService` und `StudioUserSupport.findUserIdByUsername`. Das Ergebnis der Suche steht in der Abschlussmeldung

- [x] 2.13 Toten Code entfernen: `WorkflowPackageService.createPackageComment`, `CommentService.countComments`, `CommentDao.countByTarget` und `RecycleBinPermissionSupport.canRestore` haben keinen Aufrufer. Restsuche über `authoring` und `test` findet sie nicht mehr

## 3. Aufrufer

- [x] 3.1 Alle REST-Scripts: `currentUser` statt `currentUser.id`/`currentUser.username` an die Services. `grep -rnE "currentUser\.(id|username)" authoring/scripts/rest` findet nichts mehr
- [x] 3.2 `WorkflowContentLifecycleBridge`: `currentUser` an `processContentEvent`

## 4. Tests

- [x] 4.1 Neue `CurrentUserSpec`: gültige Werte, getrimmter Name, `IllegalArgumentException` für ID null, 0, negativ und leeren Namen
- [x] 4.2 Unit-Specs der geänderten Services auf `CurrentUser` umstellen. Features, die bisher einen fehlenden Benutzer über leere Werte prüften, prüfen `null`. `AuditLogServiceSpec` und das Feature zu `removePackage` ohne Benutzer in `WorkflowPackageServiceSpec` entsprechend anpassen
- [x] 4.3 `StudioUserSupportSpec` bleibt grün

## 5. Dokumentation

- [x] 5.1 `docs/` nach Service-Signaturen mit `userId`/`username` durchsuchen und anpassen, wo sie genannt sind

## 6. Gesamtprüfung

- [x] 6.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, mit `./gradlew compileGroovy` und `./gradlew test`
- [x] 6.2 Änderung nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen, ohne Frontend-Build
- [x] 6.3 `./gradlew integrationTest` vollständig grün, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`
