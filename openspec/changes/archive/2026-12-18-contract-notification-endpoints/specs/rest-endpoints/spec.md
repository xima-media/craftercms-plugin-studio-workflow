## ADDED Requirements

### Requirement: Benachrichtigungen lesen folgt dem Vertrag
`notification/list` und `notification/unread-count` SHALL nach dem Vertrag antworten und nur Benachrichtigungen des angemeldeten Benutzers liefern. `notification/list` MUST dabei nichts ändern, auch nicht den Gelesen-Status.

#### Scenario: Liste lesen
- **GIVEN** der angemeldete Benutzer hat eine ungelesene Benachrichtigung
- **WHEN** `notification/list` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.notifications` enthält sie
- **AND** sie ist danach weiterhin ungelesen

#### Scenario: Zähler lesen
- **WHEN** `notification/unread-count` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.unreadCount` ist eine Zahl

### Requirement: Benachrichtigungen als gelesen markieren folgt dem Vertrag
`notification/mark-read` SHALL als POST mit JSON-Body `notificationIds` die genannten Benachrichtigungen des angemeldeten Benutzers als gelesen markieren und den neuen Zähler unter `result.unreadCount` liefern. Ist eine ID keine Benachrichtigung dieses Benutzers, MUST der Endpunkt mit 404 `NOTIFICATION_NOT_FOUND` antworten und nichts ändern.

#### Scenario: Eigene Benachrichtigungen markieren
- **WHEN** `notification/mark-read` mit den IDs zweier eigener ungelesener Benachrichtigungen aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und beide sind gelesen

#### Scenario: Fremde Benachrichtigung
- **WHEN** `notification/mark-read` mit der ID einer Benachrichtigung eines anderen Benutzers aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404, `NOTIFICATION_NOT_FOUND` und `params.notificationId` ist diese ID

#### Scenario: Leere Liste
- **WHEN** `notification/mark-read` ohne `notificationIds` oder mit leerer Liste aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `notificationIds`

#### Scenario: Leerer Eintrag
- **WHEN** `notification/mark-read` mit einer Liste aufgerufen wird, die einen leeren Eintrag enthält
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `notificationIds`

### Requirement: Benachrichtigung erledigen und archivieren folgt dem Vertrag
`notification/resolve` und `notification/archive` SHALL als POST mit JSON-Body `notificationId` und dem Wahrheitswert `resolved` bzw. `archived` nach dem Vertrag antworten und die geänderte Benachrichtigung liefern. Gehört sie nicht dem angemeldeten Benutzer oder existiert sie nicht, MUST der Endpunkt mit 404 `NOTIFICATION_NOT_FOUND` antworten.

#### Scenario: Benachrichtigung archivieren
- **WHEN** `notification/archive` mit einer eigenen Benachrichtigung und `archived` `true` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und sie ist archiviert

#### Scenario: Unbekannte Benachrichtigung
- **WHEN** `notification/resolve` mit einer unbekannten `notificationId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `NOTIFICATION_NOT_FOUND`

#### Scenario: Fehlender Wahrheitswert
- **WHEN** `notification/archive` ohne `archived` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `archived`

### Requirement: Benachrichtigungs-Einstellungen folgen dem Vertrag
`notification/preferences/get` SHALL die Einstellungen des angemeldeten Benutzers liefern. `notification/preferences/save` SHALL als POST mit JSON-Body `deliveryMode`, `summaryTime` und `emailEnabled` speichern und die gespeicherten Einstellungen liefern. `deliveryMode` MUST `immediate` oder `daily_summary` sein, `emailEnabled` ist Pflicht.

#### Scenario: Einstellungen speichern
- **WHEN** `notification/preferences/save` mit `deliveryMode` `immediate` und `emailEnabled` `false` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `notification/preferences/get` liefert danach dieselben Werte

#### Scenario: Unbekannter Versandmodus
- **WHEN** `notification/preferences/save` mit `deliveryMode` `weekly` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `deliveryMode`

#### Scenario: E-Mail-Schalter fehlt
- **WHEN** `notification/preferences/save` ohne `emailEnabled` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `emailEnabled`
