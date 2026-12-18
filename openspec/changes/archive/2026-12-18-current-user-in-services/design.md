## Context

`StudioUserSupport.getCurrentUser()` liefert für jeden Request ein `CurrentUser` mit `id` und `username` und wirft,
wenn Studio keinen vollständigen Benutzer liefert. Die REST-Scripts zerlegen es sofort wieder in `currentUser.id` und
`currentUser.username`. In den Services stehen rund 30 öffentliche und private Methoden mit dem Paar oder einem Teil
davon. `RecycleBinPermissionSupport` prüft Rechte über den Benutzernamen des Handelnden. `CurrentUser` selbst ist ein
einfacher Werttyp ohne Prüfung.

Daneben gibt es `Long userId`-Parameter, die nicht den Handelnden meinen: `NotificationService.createNotification`
(Empfänger), `NotificationEmailService` (Empfänger), `CommentService` mit `mentionedUserIds`, `SiteGroupSupport` und
`StudioUserSupport.findUserIdByUsername` (beliebiger Benutzer).

## Goals / Non-Goals

**Goals:**

- Der Handelnde ist in jeder Service-Signatur als `CurrentUser` erkennbar und nicht zu verwechseln.
- Die Gültigkeit von ID und Name ist an einer Stelle garantiert.

**Non-Goals:**

- Woher die Scripts den Benutzer bekommen. Das ändert der Umbau der Endpunkte auf den Vertrag.
- Änderungen an DAOs, Tabellen oder gespeicherten Werten.
- Umbau von Endpunkten auf den Vertrag.

## Decisions

**Invariante im Konstruktor.** `CurrentUser(Long id, String username)` wirft `IllegalArgumentException`, wenn `id`
null oder nicht positiv oder `username` leer ist, und speichert den getrimmten Namen. `StudioUserSupport.getCurrentUser`
behält seine `IllegalStateException` mit eigener Meldung, indem es vor dem Bau prüft wie heute. So bleibt der Fehler
„Studio liefert keinen Benutzer“ von einem Programmierfehler unterscheidbar.

**Wer `CurrentUser` bekommt.** Jede Methode, die für den angemeldeten Benutzer handelt oder seine eigenen Daten liest,
öffentlich wie privat, nimmt `CurrentUser currentUser` an der Stelle des bisherigen Paars. Enthielt die Signatur nur
einen der Werte, ersetzt `currentUser` diesen. Das betrifft auch `NotificationService` für Liste, Zähler, Gelesen,
Erledigt, Archiv und Einstellungen, weil sie nur die eigenen Benachrichtigungen betreffen, und
`RecycleBinPermissionSupport` mit seinen Prüfungen für den Handelnden. Der Parametername ist immer `currentUser`, auch
wo er bisher `authorId`/`authorUsername` hieß. Das Doc-Tag nennt die Rolle, etwa „the user who writes the comment“.

**Was einzelne Werte behält.** Empfänger, Erwähnte und gesuchte Benutzer bleiben `Long` oder `String`, weil sie nicht
der Handelnde sind. DAOs behalten `userId` und `username`, sie bilden Spalten ab und kennen keine Request-Begriffe. Der
Service zerlegt `currentUser` erst beim Aufruf des DAO.

**Prüfungen entfallen.** `RecycleBinService.requireActingUser`, `NotificationService.requireUserId` für den eigenen
Benutzer und die Prüfung des Namens in `AuditLogService.record` entfallen. Jede öffentliche Methode der Services, die
`currentUser` nimmt, prüft nur noch auf `null` mit `IllegalArgumentException`, bevor sie etwas liest oder ändert.
`RecycleBinPermissionSupport` wirft nicht, sondern verweigert einem fehlenden Benutzer jedes Recht. `requireUserId` bleibt für
`createNotification`, wo der Empfänger geprüft wird.

**Aufrufer.** Die REST-Scripts übergeben `currentUser` statt `currentUser.id, currentUser.username`. Die
Content-Lifecycle-Bridge übergibt `currentUser` an `processContentEvent`. Interne Aufrufe zwischen Services reichen das
Objekt durch.

## Risks / Trade-offs

- [Ein vertauschter Aufruf in einem nicht kompilierten REST-Script fällt erst zur Laufzeit auf] → Restsuche per `grep`
  und vollständiger Lauf der Integrationstests.
- [Specs bauen heute Services mit beliebigen IDs wie `0`] → Sie bekommen ein gültiges `CurrentUser`. Fälle, die einen
  fehlenden Benutzer prüfen, prüfen künftig `null`.
