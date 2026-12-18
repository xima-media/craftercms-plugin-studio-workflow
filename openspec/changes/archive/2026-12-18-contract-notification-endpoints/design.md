## Context

Die Scripts unter `notification/` laufen ohne Rahmen. `NotificationService` wirft `IllegalArgumentException` für eine
unbekannte Benachrichtigung und einen fehlenden E-Mail-Schalter. Benachrichtigungen werden immer über `siteId`,
`userId` und ID gesucht, eine fremde ist damit unbekannt. `listNotifications` markiert mit `markDisplayedAsRead` die
gelieferten ungelesenen als gelesen, das Panel ruft es immer so auf. `markNotificationRead` und
`markAllNotificationsRead` im Frontend haben keinen Aufrufer, `mark-read` nutzen nur die Integrationstests.
`NotificationPreferenceDao.save` speichert jeden unbekannten `deliveryMode` als `immediate`. Die Einstellungen
speichert das Frontend über `save.get.groovy`, `save.post.groovy` nutzen nur die Tests.

Change `current-user-in-services` stellt die Service-Methoden für den eigenen Benutzer schon auf `CurrentUser` um.

## Goals / Non-Goals

**Goals:**

- Die Endpunkte folgen dem Vertrag, lesende Endpunkte ändern nichts.
- Ein Weg pro Aktion, ohne ungenutzte Varianten.

**Non-Goals:**

- Versand als tägliche Zusammenfassung. `daily_summary` bleibt speicherbar und wird wie heute nicht versendet.
- Neue Auslöser für Benachrichtigungen.

## Decisions

**Lesen ohne Seiteneffekt.** `listNotifications` verliert `markDisplayedAsRead`. Das Panel ruft nach dem Laden
`mark-read` mit den IDs der angezeigten ungelesenen Benachrichtigungen auf, sofern es welche gibt, und meldet danach
`NOTIFICATIONS_UPDATED_EVENT` wie heute, damit der Badge seinen Zähler aktualisiert. Die angezeigten Einträge bleiben
in dieser Ansicht so, wie das Panel sie heute nach dem Laden zeigt.

**`mark-read` für eine Liste.** Body `{ notificationIds: [...] }`, nur Markieren als gelesen. Der Service prüft zuerst,
dass jede ID eine Benachrichtigung des Benutzers ist, und wirft sonst `NOT_FOUND` für die erste unbekannte, bevor er
etwas ändert. Danach markiert er alle mit `NotificationDao.markReadByIds` und liefert `{ unreadCount }`. `markAllRead`
und das Zurücksetzen auf ungelesen entfallen samt DAO-Methoden, wenn sie danach keinen Aufrufer haben. Doppelte IDs
werden einmal behandelt.

**Fehler.** Unbekannte oder fremde Benachrichtigung: `NotFoundException(NOTIFICATION_NOT_FOUND, [notificationId: …])`.
Pflichtwerte liest das Script mit `RequestInput`: `notificationId` mit `requireString`, `resolved`, `archived` und
`emailEnabled` mit `requireBoolean` aus Change `contract-comment-endpoints`, `notificationIds` mit dem neuen
`requireStringList`: fehlt die Liste oder ist sie leer, folgt `MISSING_PARAMETER`, ist sie keine Liste oder ein Eintrag
kein Text oder leer, folgt `INVALID_PARAMETER`, jeweils mit `params.name` `notificationIds`. Optionale Filter von `list`
(`unreadOnly`, `includeResolved`, `includeArchived`) bleiben Query-Parameter mit den heutigen Vorgaben.

**Einstellungen.** `preferences/save.get.groovy` entfällt, `save.post.groovy` läuft im Rahmen. `deliveryMode` ist
optional mit Vorgabe `immediate`. Ein Wert außerhalb von `immediate` und `daily_summary` ergibt `INVALID_PARAMETER`,
geprüft im Service. Die Werte stehen in der neuen Klasse `model.NotificationDeliveryMode` nach dem Muster von
`CommentTargetType`, die auch `NotificationPreferenceDao` und `NotificationEmailService` statt eigener Konstanten
nutzen. Geprüft wird genau, ohne Umwandlung in Kleinbuchstaben. `NotificationPreferenceDao` deutet nichts mehr um.
`summaryTime` bleibt ein optionaler Text ohne Prüfung, weil die Zusammenfassung noch nicht versendet wird.

**Frontend.** Alle Funktionen in `notificationApi.ts` über `pluginApiGet`/`pluginApiPost`, typisiert.
`markNotificationRead` und `markAllNotificationsRead` werden durch `markNotificationsRead(siteId, ids)` ersetzt. Das
Panel zeigt Fehler über `formatPluginApiError`, bei `SCHEMA_NOT_READY` den Hinweis: Lade- und Speicherfehler an der
Stelle der Liste bzw. der Einstellungen wie heute, die eigenen Texte „Unable to load …“ und „Unable to save …“
entfallen. Fehler beim Erledigen, Archivieren und Markieren erscheinen als Studio-Snackbar wie im Kommentar-Panel. Der
Badge beendet sein Polling bei `SCHEMA_NOT_READY` wie in Change `contract-comment-endpoints`.

## Risks / Trade-offs

- [Zwischen Laden und Markieren erscheint eine neue Benachrichtigung] → Markiert werden nur die IDs, die das Panel
  angezeigt hat, eine neue bleibt ungelesen. Heute ist das genauso.
- [Die Integrationstests markieren im Cleanup alle Benachrichtigungen des Redakteurs] → Sie lesen die Liste und
  markieren deren IDs über `mark-read`.
