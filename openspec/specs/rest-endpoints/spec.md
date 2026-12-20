# rest-endpoints Specification

## Purpose

Legt den Vertrag der REST-Endpunkte des Plugins fest: wie Erfolg und Fehler beantwortet werden, welcher HTTP-Status und Fehlercode wofür steht, wie ein Fehler im Log auffindbar ist und wie das Frontend ihn dem Benutzer zeigt. Er gilt für jeden Endpunkt des Plugins.

## Requirements

### Requirement: Erfolgsantwort
Jeder Endpunkt SHALL bei Erfolg mit HTTP 200 antworten und sein Ergebnis unter `result` liefern. Das Ergebnis MUST keine Felder
enthalten, die einen Fehlschlag anzeigen. Ausgenommen sind `workflow-package/move` und `workflow-package/create`: Sie MUST einen
Fehlschlag der Schritt-Aktion in `result.stepActionError` und ein blockiertes Verschieben in `result.moveBlocked` melden, jeweils
mit `code` und `params`.

#### Scenario: Paket lesen
- **WHEN** `workflow-package/get` mit der ID eines bestehenden Pakets aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200
- **AND** `result.workflowPackage.id` ist die angefragte ID

### Requirement: Einheitlicher Fehler-Body
Schlägt ein Endpunkt fehl, SHALL die Antwort unter `result.error` die Felder `status`, `code`, `params`, `detail` und `requestId`
tragen. `status` MUST dem HTTP-Status der Antwort entsprechen, `code` ist ein flacher Code in Großbuchstaben, `params` ein Objekt
mit den Werten, die die Meldung braucht.

#### Scenario: Unbekanntes Paket
- **WHEN** `workflow-package/get` mit einer ID aufgerufen wird, zu der es kein Paket gibt
- **THEN** antwortet der Endpunkt mit HTTP 404
- **AND** `result.error.code` ist `PACKAGE_NOT_FOUND`
- **AND** `result.error.params.workflowPackageId` ist die angefragte ID
- **AND** `result.error.requestId` ist nicht leer

### Requirement: HTTP-Status nach Fehlerart
Jeder Endpunkt SHALL ungültige oder fehlende Eingaben mit 400, fehlende Berechtigung mit 403, eine nicht gefundene Ressource mit
404, eine am aktuellen Zustand scheiternde Änderung mit 409 und einen vorübergehend nicht verfügbaren Dienst mit 503 beantworten.
Jeder andere Fehler MUST mit 500 und dem Code `INTERNAL_ERROR` beantwortet werden.

#### Scenario: Fehlende Paket-ID
- **WHEN** `workflow-package/get` ohne `workflowPackageId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400
- **AND** `result.error.code` ist `MISSING_PARAMETER` und `result.error.params.name` ist `workflowPackageId`

#### Scenario: Schema nicht aktuell
- **GIVEN** das Schema des Plugins ist nicht aktuell
- **WHEN** `workflow-package/get` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 503
- **AND** `result.error.code` ist `SCHEMA_NOT_READY`

### Requirement: Unerwartete Fehler verraten keine Interna
Bei einem Fehler mit 500 SHALL `result.error.detail` leer bleiben. Meldung und Stacktrace der Ursache MUST nur im Log stehen.

#### Scenario: Datenbank nicht erreichbar
- **WHEN** ein Endpunkt wegen einer unerwarteten Exception fehlschlägt
- **THEN** antwortet er mit HTTP 500, `result.error.code` `INTERNAL_ERROR` und ohne `detail`
- **AND** das Log enthält die Exception mit Stacktrace und derselben `requestId`

### Requirement: Fehler-Log ohne personenbezogene Daten
Jeder Fehler eines Endpunkts SHALL genau einen Logeintrag mit dem Präfix `[crafterwf]`, der `requestId`, dem Endpunkt, der Site,
dem Code und dem Status erzeugen. Der Eintrag MUST weder Benutzername noch User-ID noch Werte aus Parametern oder Body der Anfrage
enthalten, abgesehen von der Site. Fehler mit 4xx werden als Warnung ohne Stacktrace geloggt, Fehler mit 500 als Fehler mit
Stacktrace.

#### Scenario: Fehler über die Request-ID finden
- **WHEN** `workflow-package/get` mit einer unbekannten ID fehlschlägt und die Antwort `requestId` `abc` trägt
- **THEN** findet `docker logs` mit `grep abc` genau einen Eintrag mit Endpunkt `workflow-package/get`, Code `PACKAGE_NOT_FOUND`
  und Status 404
- **AND** der Eintrag enthält weder den Benutzernamen des Aufrufers noch die angefragte Paket-ID

### Requirement: Benutzertexte entstehen im Frontend
Das Frontend SHALL einem Benutzer einen Fehler eines Endpunkts nur als übersetzte Meldung zum `code` mit eingesetzten `params`
zeigen. Für einen Code ohne eigene Meldung MUST eine allgemeine Meldung mit der `requestId` erscheinen. `detail` und Texte aus der
Antwort MUST NOT angezeigt werden.

#### Scenario: Bekannter Code
- **WHEN** das Frontend einen Fehler mit Code `PACKAGE_NOT_FOUND` erhält und die Oberfläche auf Deutsch steht
- **THEN** zeigt es die deutsche Meldung zu `PACKAGE_NOT_FOUND`

#### Scenario: Unbekannter Code
- **WHEN** das Frontend einen Fehler mit einem Code erhält, für den es keine Meldung kennt
- **THEN** zeigt es die allgemeine Fehlermeldung mit der `requestId` der Antwort

### Requirement: Ungültiger JSON-Body
Erhält ein Endpunkt, der einen JSON-Body erwartet, einen Body, der kein gültiges JSON ist, SHALL er mit HTTP 400,
`result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `body` antworten. Er MUST dabei nichts ändern.

#### Scenario: Paket entfernen mit kaputtem Body
- **WHEN** `workflow-package/remove` per POST mit dem Body `{"workflowPackageId":` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `body`

### Requirement: Paket anlegen folgt dem Vertrag
`workflow-package/create` SHALL per POST mit JSON-Body aufgerufen werden und nach dem Muster antworten.

#### Scenario: Paket anlegen
- **WHEN** `workflow-package/create` per POST mit der ID eines Schritts, der das Anlegen erlaubt, und einem Titel im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält die ID des neuen Pakets

#### Scenario: Schritt erlaubt kein Anlegen
- **WHEN** `workflow-package/create` mit der ID eines Schritts aufgerufen wird, der das Anlegen nicht erlaubt
- **THEN** antwortet der Endpunkt mit HTTP 409, `result.error.code` `ADD_PACKAGE_NOT_ALLOWED` und `result.error.params.workflowStepId`
- **AND** es entsteht kein Paket

#### Scenario: Unbekannter Schritt beim Anlegen
- **WHEN** `workflow-package/create` mit einer `workflowStepId` aufgerufen wird, die in keinem Workflow der Site existiert
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `STEP_NOT_FOUND`

#### Scenario: Fehlender Schritt beim Anlegen
- **WHEN** `workflow-package/create` ohne `workflowStepId` im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400 und `result.error.code` `MISSING_PARAMETER`

#### Scenario: Anlegen in einem Entfernen-Schritt
- **WHEN** ein Paket in einem Schritt mit der Aktion `remove_package` angelegt wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.removed` `true`

### Requirement: Paket verschieben folgt dem Vertrag
`workflow-package/move` SHALL per POST mit JSON-Body aufgerufen werden und nach dem Muster antworten. Ein an Übergangs- oder Inhaltsregeln gescheitertes Verschieben MUST weiterhin eine Erfolgsantwort sein, mit `result.moveBlocked` aus `code` und `params`. Ein Verschieben in einen anderen Schritt ohne Zuständigkeit für den Quell-Schritt MUST vor Übergangs- und Inhaltsregel mit HTTP 403 und dem Code `NOT_RESPONSIBLE_FOR_STEP` abgelehnt werden.

#### Scenario: Paket verschieben
- **WHEN** `workflow-package/move` per POST mit Paket-ID, Ziel-Schritt und Index im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und das Paket steht im Ziel-Schritt

#### Scenario: Verschieben auf einen Entfernen-Schritt
- **WHEN** ein Paket per `workflow-package/move` auf einen Schritt mit der Aktion `remove_package` verschoben wird
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.removed` `true` und der Paket-ID

#### Scenario: Unbekanntes Paket beim Verschieben
- **WHEN** `workflow-package/move` mit einer Paket-ID aufgerufen wird, zu der es kein Paket gibt
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `PACKAGE_NOT_FOUND`

#### Scenario: Unbekannter Ziel-Schritt
- **WHEN** `workflow-package/move` mit einer `workflowStepId` aufgerufen wird, die im Workflow des Pakets nicht existiert
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `STEP_NOT_FOUND`
- **AND** das Paket bleibt in seinem Schritt

#### Scenario: Fehlender Ziel-Schritt
- **WHEN** `workflow-package/move` ohne `workflowStepId` im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400 und `result.error.code` `MISSING_PARAMETER`

#### Scenario: Ohne Zuständigkeit aus dem Schritt
- **WHEN** `workflow-package/move` ein Paket in einen anderen Schritt verschieben soll und der Aufrufer keine der zuständigen Rollen des Schritts hat, in dem das Paket steht
- **THEN** antwortet der Endpunkt mit HTTP 403, `result.error.code` `NOT_RESPONSIBLE_FOR_STEP` und `result.error.params.workflowStepId` mit der ID dieses Schritts
- **AND** das Paket bleibt in seinem Schritt und es entsteht kein Audit-Eintrag

#### Scenario: Übergang nicht erlaubt
- **WHEN** `workflow-package/move` ein Paket auf einen Schritt verschieben soll, der nicht unter den erlaubten Übergängen seines Schritts steht
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.moveBlocked.code` `MOVE_TRANSITION_NOT_ALLOWED` und `result.moveBlocked.params.workflowStepId` mit dem Ziel-Schritt
- **AND** das Paket bleibt in seinem Schritt

#### Scenario: Inhaltsregel verletzt
- **WHEN** `workflow-package/move` ein Paket auf einen Schritt verschieben soll, dessen Inhaltsregel einen Inhalt des Pakets nicht annimmt
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.moveBlocked.code` `MOVE_CONTENT_NOT_ALLOWED`, `result.moveBlocked.params.workflowStepId` mit dem Ziel-Schritt und `result.moveBlocked.params.contentPath` mit dem Pfad dieses Inhalts
- **AND** das Paket bleibt in seinem Schritt

### Requirement: Board lesen folgt dem Vertrag
`workflow/board` SHALL per GET aufgerufen werden und nach dem Muster antworten. Jeder Schritt im Ergebnis MUST `responsibleRoles` tragen und MUST NOT `roleRule` tragen. `currentUser` MUST die Rollen des Aufrufers im Projekt als `roles` tragen und MUST NOT seine Gruppen enthalten.

#### Scenario: Board lesen
- **WHEN** `workflow/board` mit der ID eines bestehenden Workflows aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.workflowSteps` enthält jeden Schritt mit seiner Liste `responsibleRoles` und `result.currentUser.roles` ist eine Liste

#### Scenario: Unbekannter Workflow auf dem Board
- **WHEN** `workflow/board` mit einer `workflowId` aufgerufen wird, zu der es keinen Workflow gibt
- **THEN** antwortet der Endpunkt mit HTTP 404, `result.error.code` `WORKFLOW_NOT_FOUND` und `result.error.params.workflowId`

#### Scenario: Site ohne Workflow
- **WHEN** `workflow/board` ohne `workflowId` in einer Site aufgerufen wird, die keine Workflow-Definition hat
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `NO_WORKFLOW`

### Requirement: Workflow-Definition lesen folgt dem Vertrag
`admin/workflow/get` SHALL per GET aufgerufen werden und nach dem Muster antworten.

#### Scenario: Definition lesen
- **WHEN** `admin/workflow/get` mit der ID eines bestehenden Workflows aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.steps` enthält jeden Schritt mit `responsibleRoles`

#### Scenario: Fehlende Workflow-ID beim Lesen
- **WHEN** `admin/workflow/get` ohne `workflowId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `MISSING_PARAMETER` und `result.error.params.name` `workflowId`

#### Scenario: Unbekannter Workflow beim Lesen
- **WHEN** `admin/workflow/get` mit einer `workflowId` aufgerufen wird, zu der es keinen Workflow gibt
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `WORKFLOW_NOT_FOUND`

### Requirement: Workflow-Definition speichern folgt dem Vertrag
`admin/workflow/save` SHALL per POST mit JSON-Body aufgerufen werden und nach dem Muster antworten. Fehlende oder ungültige Schritte MUST mit 400 abgelehnt werden, ohne die Definition zu ändern.

#### Scenario: Definition speichern
- **WHEN** `admin/workflow/save` mit `workflowId` und einer Liste benannter Schritte im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `admin/workflow/get` liefert danach die gespeicherten Schritte

#### Scenario: Fehlende Workflow-ID beim Speichern
- **WHEN** `admin/workflow/save` ohne `workflowId` im Body aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `MISSING_PARAMETER` und `result.error.params.name` `workflowId`

#### Scenario: Keine Schritte
- **WHEN** `admin/workflow/save` mit fehlender, leerer oder nicht als Liste gesendeter `steps` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `steps`

#### Scenario: Schritt ohne Namen
- **WHEN** `admin/workflow/save` mit einem Schritt ohne Namen aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `steps`
- **AND** die gespeicherte Definition bleibt unverändert

#### Scenario: Zuständige Rollen keine Liste
- **WHEN** `admin/workflow/save` mit einem Schritt aufgerufen wird, dessen `responsibleRoles` vorhanden, aber keine Liste ist
- **THEN** antwortet der Endpunkt mit HTTP 400, `result.error.code` `INVALID_PARAMETER` und `result.error.params.name` `steps`

#### Scenario: Unbekannter Workflow beim Speichern
- **WHEN** `admin/workflow/save` mit einer `workflowId` aufgerufen wird, zu der es keinen Workflow gibt
- **THEN** antwortet der Endpunkt mit HTTP 404 und `result.error.code` `WORKFLOW_NOT_FOUND`

### Requirement: Rollen des Projekts auflisten
`admin/site-roles/list` SHALL per GET nach dem Muster antworten und unter `result.roles` die Rollen liefern, die das Role-Mapping des Projekts nennt, jede genau einmal und alphabetisch sortiert.

#### Scenario: Standard-Role-Mapping
- **WHEN** `admin/site-roles/list` für ein Projekt mit dem Standard-Role-Mapping aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.roles` ist `["admin", "author", "developer", "publisher", "reviewer"]`

### Requirement: Schema-Status folgt dem Vertrag
`admin/schema/status` SHALL nach dem Vertrag antworten. Kann der Status nicht gelesen werden, MUST er mit HTTP 500 und `INTERNAL_ERROR` antworten.

#### Scenario: Status lesen
- **WHEN** `admin/schema/status` mit `siteId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `installed`, `upToDate`, `version`, `latestVersion` und `schemaName`

### Requirement: Schema-Installation folgt dem Vertrag
`admin/schema/install` SHALL als POST nach dem Vertrag antworten und bei Erfolg den Status wie `admin/schema/status` liefern. Fehlt dem Datenbankbenutzer das Recht auf das Schema, MUST er mit 409 und `SCHEMA_PRIVILEGES_MISSING` antworten. Hält ein anderer Aufruf den Migrations-Lock, MUST er mit 409 und `SCHEMA_MIGRATION_LOCKED` antworten.

#### Scenario: Installation gelingt
- **WHEN** `admin/schema/install` per POST mit `siteId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.upToDate` ist `true`

#### Scenario: Grant fehlt
- **GIVEN** der Datenbankbenutzer von Studio hat kein Recht auf das Schema `crafter-workflow`
- **WHEN** `admin/schema/install` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 409 und `SCHEMA_PRIVILEGES_MISSING`
- **AND** das Frontend zeigt eine Meldung, die den fehlenden Datenbank-Grant nennt

#### Scenario: Migration läuft bereits
- **GIVEN** ein anderer Aufruf hält den Migrations-Lock
- **WHEN** `admin/schema/install` aufgerufen wird und den Lock nicht bekommt
- **THEN** antwortet der Endpunkt mit HTTP 409 und `SCHEMA_MIGRATION_LOCKED`

### Requirement: Bypass-Prüfung folgt dem Vertrag
`workflow-bypass/check` SHALL nach dem Vertrag antworten und die zu prüfenden Inhalte aus `contentPaths` lesen, als wiederholten oder kommagetrennten Parameter. Fehlt `contentPaths` oder enthält er keinen Pfad, MUST er mit 400 `MISSING_PARAMETER` und `params.name` `contentPaths` antworten. Ist `action` keine von `publish`, `request_publish` und `reject`, MUST er mit 400 `INVALID_PARAMETER` und `params.name` `action` antworten.

#### Scenario: Inhalte prüfen
- **WHEN** `workflow-bypass/check` mit `siteId`, `contentPaths` und `action` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `action`, `blocked` und `violations`

#### Scenario: Keine Inhalte
- **WHEN** `workflow-bypass/check` ohne `contentPaths` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `contentPaths`

#### Scenario: Unbekannte Aktion
- **WHEN** `workflow-bypass/check` mit `contentPaths` und `action` `delete` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `action`

### Requirement: Kommentare lesen folgt dem Vertrag
`comment/list` SHALL nach dem Vertrag antworten und die Kommentare eines Ziels aus `targetType` und `targetId` unter `result.comments` liefern. `targetType` MUST `workflow_package` oder `content` sein. Ist das Ziel ein Paket, das es nicht gibt, MUST der Endpunkt mit 404 `PACKAGE_NOT_FOUND` antworten.

#### Scenario: Kommentare eines Pakets
- **WHEN** `comment/list` mit `targetType` `workflow_package` und der ID eines bestehenden Pakets aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.comments` ist eine Liste

#### Scenario: Unbekannter Zieltyp
- **WHEN** `comment/list` mit `targetType` `folder` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `targetType`

#### Scenario: Fehlende Ziel-ID
- **WHEN** `comment/list` ohne `targetId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `targetId`

#### Scenario: Unbekanntes Paket als Ziel
- **WHEN** `comment/list` mit `targetType` `workflow_package` und einer unbekannten ID aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `PACKAGE_NOT_FOUND`

### Requirement: Kommentar anlegen folgt dem Vertrag
`comment/create` SHALL als POST mit JSON-Body `targetType`, `targetId`, `body` und optional `mentionedUserIds` nach dem Vertrag antworten und den angelegten Kommentar liefern. `mentionedUserIds` MUST eine Liste positiver Ganzzahlen sein.

#### Scenario: Kommentar an einem Paket
- **WHEN** `comment/create` mit einem bestehenden Paket als Ziel und einem Text aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.id` ist gesetzt

#### Scenario: Leerer Text
- **WHEN** `comment/create` mit `body` aus Leerzeichen aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `body`

#### Scenario: Ungültige Erwähnung
- **WHEN** `comment/create` mit `mentionedUserIds` `["abc"]` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `mentionedUserIds`

#### Scenario: Unbekanntes Paket als Ziel beim Anlegen
- **WHEN** `comment/create` mit einer unbekannten Paket-ID als Ziel aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `PACKAGE_NOT_FOUND`

### Requirement: Kommentar erledigen und archivieren folgt dem Vertrag
`comment/resolve` und `comment/archive` SHALL als POST mit JSON-Body `commentId` und dem Wahrheitswert `resolved` bzw. `archived` nach dem Vertrag antworten und den geänderten Kommentar liefern. Gibt es den Kommentar in der Site nicht, MUST der Endpunkt mit 404 `COMMENT_NOT_FOUND` und `params.commentId` antworten.

#### Scenario: Kommentar erledigen
- **WHEN** `comment/resolve` mit der ID eines bestehenden Kommentars und `resolved` `true` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und der Kommentar ist erledigt

#### Scenario: Unbekannter Kommentar
- **WHEN** `comment/archive` mit einer unbekannten `commentId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404, `COMMENT_NOT_FOUND` und `params.commentId` ist die angefragte ID

#### Scenario: Fehlender Wahrheitswert
- **WHEN** `comment/resolve` ohne `resolved` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `resolved`

### Requirement: Pakete und Kommentare zu einem Inhalt folgen dem Vertrag
`workflow-package/packages-by-content` SHALL nach dem Vertrag antworten und zu `contentPath` die Kommentare des Inhalts und die Pakete mit ihren Kommentaren liefern.

#### Scenario: Inhalt abfragen
- **WHEN** `workflow-package/packages-by-content` mit einem `contentPath` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `contentPath`, `contentComments` und `packages`

#### Scenario: Fehlender Pfad
- **WHEN** `workflow-package/packages-by-content` ohne `contentPath` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `contentPath`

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

### Requirement: Paketfelder ändern folgt dem Vertrag
`workflow-package/update-title`, `update-description` und `update-due-on` SHALL als POST mit JSON-Body `workflowPackageId` und dem neuen Wert nach dem Vertrag antworten und das geänderte Paket liefern. Der Titel MUST nicht leer und höchstens 512 Zeichen lang sein, die Beschreibung höchstens 10.000 Zeichen. `description` und `dueOn` MUST im Body stehen, ein leerer Text oder `null` leert das jeweilige Feld. Ein unbekanntes Paket MUST mit 404 `PACKAGE_NOT_FOUND` beantwortet werden.

#### Scenario: Titel ändern
- **WHEN** `workflow-package/update-title` mit einem bestehenden Paket und einem neuen Titel aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.title` ist der neue Titel

#### Scenario: Zu langer Titel
- **WHEN** `workflow-package/update-title` mit einem Titel aus 513 Zeichen aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `title`

#### Scenario: Fälligkeit leeren
- **WHEN** `workflow-package/update-due-on` mit `dueOn` `null` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und das Paket hat keine Fälligkeit

#### Scenario: Beschreibung leeren
- **WHEN** `workflow-package/update-description` mit `description` `null` oder einem leeren Text aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und das Paket hat keine Beschreibung

#### Scenario: Ungültiges Datum
- **WHEN** `workflow-package/update-due-on` mit `dueOn` `morgen` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `dueOn`

#### Scenario: Beschreibung fehlt
- **WHEN** `workflow-package/update-description` ohne den Schlüssel `description` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `description`

#### Scenario: Unbekanntes Paket beim Ändern
- **WHEN** `workflow-package/update-title` mit einer unbekannten `workflowPackageId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `PACKAGE_NOT_FOUND`

### Requirement: Anhänge lesen folgt dem Vertrag
`workflow-package/details` SHALL nach dem Vertrag antworten und die Anhänge eines Pakets unter `result.attachments` liefern. Ein unbekanntes Paket MUST mit 404 `PACKAGE_NOT_FOUND` beantwortet werden.

#### Scenario: Anhänge lesen
- **WHEN** `workflow-package/details` mit einem bestehenden Paket aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.attachments` ist eine Liste

#### Scenario: Unbekanntes Paket beim Lesen der Anhänge
- **WHEN** `workflow-package/details` mit einer unbekannten `workflowPackageId` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `PACKAGE_NOT_FOUND`

### Requirement: Inhalt anhängen folgt dem Vertrag
`workflow-package/attach-content` SHALL als POST mit JSON-Body `workflowPackageId`, `contentPath` und optional `displayName` nach dem Vertrag antworten und den Anhang liefern. Ist der Inhalt schon angehängt, MUST der bestehende Anhang unverändert geliefert werden.

#### Scenario: Inhalt anhängen
- **WHEN** `workflow-package/attach-content` mit einem bestehenden Paket und einem Inhaltspfad aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.id` ist gesetzt

#### Scenario: Pfad fehlt
- **WHEN** `workflow-package/attach-content` ohne `contentPath` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `contentPath`

### Requirement: Anhang entfernen folgt dem Vertrag
`workflow-package/remove-attachment` SHALL als POST mit JSON-Body `workflowPackageId` und `attachmentId` den Anhang dieses Pakets entfernen und `{ removed: true, attachmentId }` liefern. Gehört der Anhang nicht zu diesem Paket oder existiert er nicht, MUST der Endpunkt mit 404 `ATTACHMENT_NOT_FOUND` und `params.attachmentId` antworten und weder etwas löschen noch protokollieren.

#### Scenario: Anhang entfernen
- **WHEN** `workflow-package/remove-attachment` mit einem Anhang des genannten Pakets aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und der Anhang ist entfernt

#### Scenario: Anhang eines anderen Pakets
- **WHEN** `workflow-package/remove-attachment` mit Paket A und der ID eines Anhangs von Paket B aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `ATTACHMENT_NOT_FOUND`
- **AND** der Anhang von Paket B besteht weiter und das Audit-Log enthält keinen neuen Eintrag

### Requirement: Textfelder nehmen nur Text an
Jeder Endpunkt SHALL in einem Textfeld, das er direkt aus dem JSON-Body liest, IDs eingeschlossen, nur einen JSON-String
annehmen. Enthält es eine Zahl, ein JSON-Objekt, eine Liste oder einen Boolean, MUST der Endpunkt mit HTTP 400,
`INVALID_PARAMETER` und dem Feld in `params.name` antworten. Die Workflow-Definition in `admin/workflow/save` fällt nicht
darunter, ihre Textwerte MUST der Endpunkt als ihren Text lesen, wie `docs/API_CONTRACT.md` es für diesen Endpunkt beschreibt.

#### Scenario: Titel als Objekt
- **WHEN** `workflow-package/update-title` mit `title` `{"text": "x"}` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `title`

#### Scenario: Paket-ID als Zahl
- **WHEN** `workflow-package/update-title` mit `workflowPackageId` als JSON-Zahl aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `workflowPackageId`

### Requirement: Papierkorb lesen folgt dem Vertrag
`recycle-bin/can-access`, `recycle-bin/list` und `recycle-bin/check-restore` SHALL nach dem Vertrag antworten. `list` und
`check-restore` MUST einem Benutzer ohne Zugang zum Papierkorb mit 403 `RECYCLE_BIN_ACCESS_DENIED` antworten. `list` MUST `state`,
`sortBy`, `sortOrder`, `page` und `pageSize` prüfen, `pageSize` zwischen 1 und 100, und einen ungültigen Wert mit 400
`INVALID_PARAMETER` beantworten.

#### Scenario: Zugang abfragen
- **WHEN** `recycle-bin/can-access` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.allowed` ist ein Wahrheitswert

#### Scenario: Liste lesen
- **WHEN** ein Benutzer mit Zugang `recycle-bin/list` aufruft
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `items`, `total`, `page`, `pageSize` und `totalPages`

#### Scenario: Unbekannter Status
- **WHEN** `recycle-bin/list` mit `state` `deleted` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `state`

#### Scenario: Zu große Seite
- **WHEN** `recycle-bin/list` mit `pageSize` `101` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `pageSize`

#### Scenario: Kein Zugang
- **WHEN** ein Benutzer ohne Zugang zum Papierkorb `recycle-bin/list` aufruft
- **THEN** antwortet der Endpunkt mit HTTP 403 und `RECYCLE_BIN_ACCESS_DENIED`

#### Scenario: Unbekannter Eintrag bei der Prüfung
- **WHEN** `recycle-bin/check-restore` mit einer unbekannten `id` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404, `RECYCLE_BIN_ITEM_NOT_FOUND` und `params.id` ist die angefragte ID

### Requirement: In den Papierkorb verschieben folgt dem Vertrag
`recycle-bin/bin` SHALL als POST mit JSON-Body `paths` jeden Pfad einzeln verschieben und `{ items, errors }` liefern. Jeder
Eintrag in `errors` MUST `path`, `code` und `params` tragen. Scheitert jeder Pfad, MUST der Endpunkt mit Status und Code des
ersten Fehlers antworten. Ein Benutzer ohne Zugang zum Papierkorb MUST 403 `RECYCLE_BIN_ACCESS_DENIED` erhalten.

#### Scenario: Pfade fehlen
- **WHEN** `recycle-bin/bin` ohne `paths` oder mit leerer Liste aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `paths`

#### Scenario: Nur unbekannte Inhalte
- **WHEN** `recycle-bin/bin` mit einem Pfad aufgerufen wird, unter dem es keinen Inhalt gibt
- **THEN** antwortet der Endpunkt mit HTTP 404, `CONTENT_NOT_FOUND` und `params.path` ist dieser Pfad

#### Scenario: Pfad im Papierkorb
- **WHEN** `recycle-bin/bin` nur mit einem Pfad unter `/recyclebin` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 409, `RECYCLE_BIN_ALREADY_BINNED` und `params.path` ist dieser Pfad

#### Scenario: Teilweise erfolgreich
- **WHEN** `recycle-bin/bin` mit einem verschiebbaren und einem unbekannten Pfad aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.items` enthält den verschobenen Inhalt
- **AND** `result.errors` enthält den unbekannten Pfad mit `code` `CONTENT_NOT_FOUND`

### Requirement: Wiederherstellen und endgültig löschen folgt dem Vertrag
`recycle-bin/restore` SHALL als POST mit JSON-Body `id` und optional `confirmCollision`, `recycle-bin/purge` als POST mit `id`
nach dem Vertrag antworten und den geänderten Eintrag unter `result.item` liefern. Ein unbekannter Eintrag MUST mit 404
`RECYCLE_BIN_ITEM_NOT_FOUND` beantwortet werden, ein nicht mehr im Papierkorb liegender mit 409 `RECYCLE_BIN_ITEM_NOT_BINNED`. Ist
der Originalpfad belegt und `confirmCollision` nicht wahr, MUST `restore` mit 409 `RESTORE_PATH_TAKEN` antworten.

#### Scenario: Unbekannter Eintrag beim Wiederherstellen
- **WHEN** `recycle-bin/restore` mit einer unbekannten `id` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 404 und `RECYCLE_BIN_ITEM_NOT_FOUND`

#### Scenario: Belegter Originalpfad
- **GIVEN** am Originalpfad eines Eintrags liegt inzwischen neuer Inhalt
- **WHEN** `recycle-bin/restore` ohne `confirmCollision` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 409, `RESTORE_PATH_TAKEN` und `params.originalPath`

#### Scenario: Id fehlt beim endgültigen Löschen
- **WHEN** `recycle-bin/purge` ohne `id` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `MISSING_PARAMETER` und `params.name` `id`

#### Scenario: Kein Zugang beim endgültigen Löschen
- **WHEN** ein Benutzer ohne Zugang zum Papierkorb `recycle-bin/purge` aufruft
- **THEN** antwortet der Endpunkt mit HTTP 403 und `RECYCLE_BIN_ACCESS_DENIED`

### Requirement: Jeder Endpunkt folgt dem Vertrag
Jeder REST-Endpunkt des Plugins SHALL nach dem Vertrag antworten. Ein Endpunkt, der Daten ändert, MUST per POST mit JSON-Body
aufgerufen werden, ein lesender per GET.

#### Scenario: Ändernder Aufruf per POST
- **WHEN** ein Workflow über `admin/workflow/create` angelegt wird
- **THEN** geschieht das per POST mit JSON-Body und `siteId` als Query-Parameter

### Requirement: Workflows auflisten und anlegen folgt dem Vertrag
`admin/workflow/list` SHALL die Workflows der Site unter `result.workflows` liefern. `admin/workflow/create` SHALL als POST mit
JSON-Body, optional `name` und `withDefaultSteps` (Vorgabe `true`), einen Workflow anlegen und ihn so liefern, wie
`admin/workflow/get` ihn liefert. Ein fehlender oder leerer Name MUST durch einen Standardnamen ersetzt werden.

#### Scenario: Workflow anlegen
- **WHEN** `admin/workflow/create` mit `name` `Redaktion` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.workflow.name` ist `Redaktion` und `result.steps` enthält die
  Standardschritte

#### Scenario: Workflow ohne Schritte
- **WHEN** `admin/workflow/create` mit `withDefaultSteps` `false` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.steps` ist leer

#### Scenario: Ungültiger Schalter
- **WHEN** `admin/workflow/create` mit `withDefaultSteps` `"ja"` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `withDefaultSteps`

### Requirement: Publishing-Ziele folgen dem Vertrag
`admin/publishing/targets` SHALL nach dem Vertrag antworten und `stagingEnabled`, `targets`, `live` und `staging` liefern.

#### Scenario: Ziele lesen
- **WHEN** `admin/publishing/targets` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result.targets` enthält mindestens das Live-Ziel

### Requirement: Audit-Log durchsuchen folgt dem Vertrag
`audit/list` SHALL nach dem Vertrag antworten und die Einträge seitenweise liefern. `page` MUST mindestens 1 sein, `pageSize`
zwischen 1 und 200, `sortBy`, `sortOrder`, `operation` und `targetType` aus ihren bekannten Werten, `from` und `to` gültige
Zeitangaben. Ein ungültiger Wert MUST mit 400 `INVALID_PARAMETER` und seinem Namen beantwortet werden.

#### Scenario: Einträge lesen
- **WHEN** `audit/list` ohne Filter aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 200 und `result` enthält `entries`, `total`, `page`, `pageSize`, `totalPages`,
  `hasNextPage` und `hasPreviousPage`

#### Scenario: Zu große Seite
- **WHEN** `audit/list` mit `pageSize` `500` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `pageSize`

#### Scenario: Unbekannte Operation
- **WHEN** `audit/list` mit `operation` `package_exploded` aufgerufen wird
- **THEN** antwortet der Endpunkt mit HTTP 400, `INVALID_PARAMETER` und `params.name` `operation`

### Requirement: Fehlschlag der Schritt-Aktion als Code
`workflow-package/move` und `workflow-package/create` SHALL einen Fehlschlag der Schritt-Aktion als `result.stepActionError` aus `code` und `params` melden, zusammen mit `reverted` und `workflowStepId`. Die Antwort MUST keinen Text vom Server zum Fehlschlag enthalten.

#### Scenario: Schritt-Aktion schlägt fehl
- **WHEN** ein Paket auf einen Schritt verschoben wird, dessen Aktion fehlschlägt
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.stepActionError.code` nennt den Grund, `result.reverted` und `result.workflowStepId` nennen den Stand danach
- **AND** die Antwort enthält keinen Text vom Server zum Fehlschlag

#### Scenario: Schritt-Aktion beim Anlegen schlägt fehl
- **WHEN** ein Paket auf einem Schritt angelegt wird, dessen Aktion fehlschlägt
- **THEN** antwortet der Endpunkt mit HTTP 200, `result.stepActionError.code` nennt den Grund, `result.reverted` ist `false` und das Paket steht auf diesem Schritt
