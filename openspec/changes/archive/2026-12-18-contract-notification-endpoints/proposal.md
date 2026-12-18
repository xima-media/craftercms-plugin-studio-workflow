## Why

Die Endpunkte für Benachrichtigungen folgen noch nicht dem Antwort- und Fehlervertrag. Jeder Fehler endet als Studios
allgemeiner HTTP 500. Erledigen, Archivieren, Gelesen-Markieren und das Speichern der Einstellungen ändern Daten per
GET, die Einstellungen sogar über zwei Scripts mit unterschiedlicher Eingabe. `notification/list` markiert die
gelieferten Benachrichtigungen standardmäßig als gelesen, ein lesender Aufruf ändert also Daten. Der Badge pollt bei
veraltetem Schema weiter alle 30 Sekunden einen Fehler.

## What Changes

- `notification/list`, `unread-count`, `mark-read`, `resolve`, `archive`, `preferences/get` und `preferences/save`
  laufen im Rahmen `RestEndpoint.handle` nach dem Vertrag.
- **BREAKING** `mark-read`, `resolve`, `archive` und `preferences/save` werden zu POST mit JSON-Body. Die
  `*.get.groovy` entfallen, auch `preferences/save.get.groovy`.
- **BREAKING** `notification/list` ändert nichts mehr. Der Parameter `markDisplayedAsRead` entfällt. Das Panel markiert
  die angezeigten ungelesenen Benachrichtigungen danach ausdrücklich über `mark-read`.
- **BREAKING** `mark-read` nimmt eine Liste `notificationIds` und markiert sie als gelesen. `markAll` und das
  Zurücksetzen auf ungelesen entfallen, die Oberfläche nutzt beides nicht.
- Neuer Fehlercode `NOTIFICATION_NOT_FOUND` (404). Eine Benachrichtigung eines anderen Benutzers gilt als nicht
  vorhanden.
- `preferences/save` prüft `deliveryMode` gegen `immediate` und `daily_summary` statt einen unbekannten Wert still als
  `immediate` zu speichern.
- Das Frontend ruft die Endpunkte über `pluginApiGet` und `pluginApiPost` auf. Der Badge hört bei `SCHEMA_NOT_READY`
  auf zu pollen.

## Capabilities

### New Capabilities

### Modified Capabilities

- `rest-endpoints`: Die Benachrichtigungs-Endpunkte folgen dem Vertrag, mit dem neuen Code `NOTIFICATION_NOT_FOUND`.

## Impact

- REST: alle Scripts unter `notification/`, `mark-read`, `resolve`, `archive` und `preferences/save` als
  `*.post.groovy`.
- Groovy: `NotificationService` (Fehler, `listNotifications` ohne Markieren, `markRead` für eine Liste, `markAllRead`
  entfällt), `NotificationDao` (`markAllRead` und `setRead` entfallen, falls ohne Aufrufer),
  `NotificationPreferenceDao` (keine stille Umdeutung), `ApiErrorCode`, `RequestInput` (`requireStringList`), neue
  `model.NotificationDeliveryMode`, genutzt auch von `NotificationEmailService`.
- Frontend: `notificationApi.ts`, `NotificationsPanel.tsx`, `NotificationsToolbarButton.tsx`, `pluginErrorMessages.ts`,
  `de.json`.
- Tests: `NotificationApiSpec`, `TestFixtures` (Cleanup markiert als gelesen), neue Unit-Spec zu `NotificationService`,
  Frontend-Tests.
- Docs: `docs/API_CONTRACT.md` (auch der Satz zum doppelten `preferences/save`), `docs/NOTIFICATIONS.md`.
