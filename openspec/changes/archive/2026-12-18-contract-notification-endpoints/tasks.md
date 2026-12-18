## 1. Backend

- [x] 1.1 `ApiErrorCode.NOTIFICATION_NOT_FOUND`, Doc wie bei den bestehenden Konstanten
- [x] 1.2 `NotificationService`: `requireNotification` wirft `NotFoundException(NOTIFICATION_NOT_FOUND, [notificationId: …])`. `listNotifications` ohne `markDisplayedAsRead`. Neues `markRead(siteId, currentUser, List<String> notificationIds)` nach design.md, liefert `[unreadCount: …]`. `markAllRead` und die bisherige Einzel-Variante entfallen. `savePreferences` prüft `deliveryMode` gegen die neue `model.NotificationDeliveryMode` (`INVALID_PARAMETER`, `params.name` `deliveryMode`), die Prüfung auf `emailEnabled == null` übernimmt das Script. Docs mit `@throws`
- [x] 1.3 `NotificationDao`: `markAllRead` und `setRead` entfernen, wenn sie keinen Aufrufer mehr haben. `NotificationPreferenceDao.save`: `deliveryMode` unverändert speichern, Normalisierung entfällt
- [x] 1.4 `RequestInput.requireStringList` für `notificationIds` nach design.md, mit Fällen in `RequestInputSpec`
- [x] 1.5 Restsuche: `grep -rnE "markDisplayedAsRead|markAllRead|markAll\b" authoring src test` findet nichts mehr

## 2. REST-Endpunkte

Alle nach dem Muster der Plugin-`CLAUDE.md` in `RestEndpoint.handle`, `siteId` über `RequestInput.requireSiteId`, Benutzer über `ctx.studioUserSupport.getCurrentUser()`.

- [x] 2.1 `notification/list.get.groovy`: `unreadOnly` (Vorgabe `false`), `includeResolved` (`true`), `includeArchived` (`false`), Rückgabe `[notifications: …]`
- [x] 2.2 `notification/unread-count.get.groovy`: Rückgabe `[unreadCount: …]`
- [x] 2.3 `notification/mark-read.get.groovy` löschen, neu `mark-read.post.groovy` mit `notificationIds`
- [x] 2.4 `notification/resolve.get.groovy` und `archive.get.groovy` löschen, neu als `*.post.groovy` mit `notificationId` und `resolved` bzw. `archived`
- [x] 2.5 `notification/preferences/get.get.groovy` im Rahmen
- [x] 2.6 `notification/preferences/save.get.groovy` löschen, `save.post.groovy` im Rahmen mit Body `deliveryMode` (optional), `summaryTime` (optional), `emailEnabled` (Pflicht, `requireBoolean`), ohne Rückgriff auf Query-Parameter

## 3. Frontend

- [x] 3.1 `notificationApi.ts`: alle Funktionen über `pluginApiGet`/`pluginApiPost`, typisiert, TSDoc mit Fehlercodes. `listNotifications` ohne `markDisplayedAsRead`. `markNotificationsRead(siteId, ids)` ersetzt `markNotificationRead` und `markAllNotificationsRead`. `saveNotificationPreferences` sendet JSON
- [x] 3.2 `NotificationsPanel.tsx`: Ergebnis direkt lesen, nach dem Laden die angezeigten ungelesenen über `markNotificationsRead` markieren und `NOTIFICATIONS_UPDATED_EVENT` melden, Fehler über `formatPluginApiError`
- [x] 3.3 `NotificationsToolbarButton.tsx`: Ergebnis direkt lesen, Polling bei `SCHEMA_NOT_READY` beenden
- [x] 3.4 `pluginErrorMessages.ts`: Meldung für `NOTIFICATION_NOT_FOUND`, deutscher Text in `de.json`
- [x] 3.5 Ungenutzte Imports von `pluginGet`/`pluginPost` entfernen

## 4. Tests

- [x] 4.1 `NotificationApiSpec`: Erfolg je Endpunkt, jeder Fehlerfall aus der Spec-Delta mit Status, Code und `params`. Neues Feature: `list` lässt eine ungelesene Benachrichtigung ungelesen. Features als Redakteur behalten ihr `@Requires`
- [x] 4.2 `TestFixtures` und andere Specs: Benachrichtigungen über `list` und `mark-read` mit IDs markieren, Einstellungen über POST speichern und wiederherstellen
- [x] 4.3 Neue `NotificationServiceSpec`: unbekannte und fremde ID werfen `NOTIFICATION_NOT_FOUND` ohne Änderung, unbekannter `deliveryMode`, `listNotifications` ändert nichts
- [x] 4.4 Frontend: Test zu `notificationApi.ts` (Methode, Pfad, Body), `pluginErrorMessages.test.ts` für `NOTIFICATION_NOT_FOUND`

## 5. Dokumentation

- [x] 5.1 `docs/API_CONTRACT.md`: Abschnitte aller Benachrichtigungs-Endpunkte nach dem neuen Stand, alle in die Liste der Endpunkte nach dem Vertrag. Den Halbsatz zum zusätzlichen `save.post.groovy` im Abschnitt zu den HTTP-Methoden streichen
- [x] 5.2 `docs/NOTIFICATIONS.md`: Abschnitt API und UI nach dem neuen Stand (Markieren nach dem Anzeigen)

## 6. Gesamtprüfung

- [x] 6.1 Prüfungen ohne Crafter nach Abschnitt „Änderung prüfen“ der Plugin-`CLAUDE.md`, Frontend nach „Frontend-Build“
- [x] 6.2 Frontend bauen und nach Abschnitt „Änderung ins laufende Crafter bringen“ übertragen
- [x] 6.3 `./gradlew integrationTest` vollständig grün, einmal mit und einmal ohne `CRAFTER_API_TOKEN_AUTHOR`
