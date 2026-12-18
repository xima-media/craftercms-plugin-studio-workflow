## Context

Alle REST-Scripts holen den Benutzer über zwei statische Helfer in `WorkflowContext`: `resolveUserId` für die ID,
`resolveUsername` für den Namen. `resolveUsername` liest `request.remoteUser`, danach die deprecated v1-Aufrufe
`securityService.getCurrentUser()` und `getAuthentication()`, zuletzt `unknown`. `resolveUserId` sucht über diesen
Namen mit `resolveUserIdByUsername`, das `userService.getUserByIdOrUsername(-1L, username)` nutzt. Fehler werden
verschluckt, `resolveUserId` macht daraus `0`. Die Content-Lifecycle-Bridge (`WorkflowContentLifecycleBridge`) ruft
`resolveUserIdByUsername` direkt mit dem Benutzer des Events auf, ebenfalls mit Ersatz `0`, und setzt ohne Benutzer
den Namen `system`.

Den Lifecycle startet Studios `ContentLifeCycleProcessor` als Schritt der Pipeline, die einen Inhalt schreibt. Er
läuft synchron im Request des Speichernden. Das ist aus dem Bytecode von Studio 4.7.2 abgeleitet, nicht live geprüft.

Studios v2 `UserService.getCurrentUser()` liefert ohne Rechteprüfung einen `AuthenticatedUser` mit `id` und
`username`. Dasselbe Muster nutzt `SiteRoleSupport` schon für die Rollen mit `getCurrentUserSiteRoles`.

## Goals / Non-Goals

**Goals:**

- Eigene ID und eigener Name für jeden angemeldeten Benutzer korrekt, ohne `read_users`.
- Keine stillen Ersatzwerte mehr für den angemeldeten Benutzer.
- Die verbleibende Abfrage fremder Benutzer ist im Code als Altlast erkennbar.

**Non-Goals:**

- Erwähnungen und E-Mails an fremde Benutzer. Sie hängen an der Entscheidung über den Zugriff auf Daten fremder
  Benutzer.
- Bereinigung vorhandener Datensätze mit der ID `0` oder ohne ID.
- Umbau der betroffenen REST-Scripts auf den Antwort- und Fehlervertrag.

## Decisions

**Eine Quelle für ID und Namen: `StudioUserSupport.getCurrentUser`.** `ctx.studioUserSupport.getCurrentUser()` ruft
einmal `userService.getCurrentUser()` auf und gibt ID und Benutzernamen als `CurrentUser` zurück. `request.remoteUser`
und `getCurrentUser()` lesen beide aus Studios `SecurityContext`. Zwei Wege für denselben Wert brächten nur die
Möglichkeit, dass ID und Name auseinanderlaufen, und einen zweiten Bean-Aufruf pro Request. `CurrentUser` ist ein
eigener Werttyp mit `id` und `username`, damit die Scripts nicht Studios `AuthenticatedUser` weiterreichen und die
Services nur sehen, was sie speichern.

**Eigene Klasse statt `WorkflowContext`.** `WorkflowContext` ist heute Fabrik der Services, Sammlung von
Request-Helfern und Benutzerauflösung zugleich. Der Benutzer zieht in `util/StudioUserSupport`, nach dem Muster von
`SiteRoleSupport`: Instanz mit dem `applicationContext`, Bean über eine eigene `requireBean`, Fehler werden geworfen.
Erzeugt wird sie wie jeder andere Baustein in `WorkflowContext`, der Fabrik aller Services. Sie steht dort als Feld
`studioUserSupport` bereit und bekommt dieselbe Instanz, die auch `CommentService` erhält. `WorkflowContext` erzeugt
die Instanz nur und enthält selbst keine Logik zum Benutzer. Die Klasse bündelt alles, was das Plugin über
Studio-Benutzer wissen muss. Heute sind das der angemeldete Benutzer
und, deprecated, die ID eines fremden Benutzers. Die Lösung für fremde Benutzer bekommt damit später ihren Platz, ohne
dass `WorkflowContext` wieder wächst. Die Request-Helfer `requireSiteId`, `requireJsonBody` und `parseJsonBody`
bleiben, wo sie sind. Sie gehören zu `RestParams` und werden mit der Architektur-Analyse betrachtet.

**`create` ohne tote Parameter.** `WorkflowContext.create(applicationContext, pluginConfig, ignoredAutoMigrate)`
nutzt die beiden letzten Parameter nicht. Da die meisten Scripts ohnehin angefasst werden, verliert `create` sie, und
alle Aufrufe lauten `WorkflowContext.create(applicationContext)`. Dass `create` bei jedem Request migriert, bleibt.

**Fehler statt Ersatzwerten.** Fehlt die Bean, liefert Studio keinen Benutzer oder fehlen ID oder Name, wirft
`getCurrentUser` eine `IllegalStateException`. Ein Ersatz `0` würde Benachrichtigungen und Daten mehrerer
Benutzer zusammenlegen, ein Fehler ist sichtbar und harmlos. Studio lässt Plugin-Scripts nur mit gültiger Session
laufen, der Fall tritt im Betrieb nicht auf. Die Endpunkte nach dem Vertrag antworten dann mit 500 `INTERNAL_ERROR`, die
übrigen wie bei jedem Fehler mit 500. Dasselbe Vorgehen hat `SiteRoleSupport` für die Rollen.

Dasselbe gilt in Services und DAOs. `AuditLogService.record` lehnt einen leeren Benutzernamen ab, die Spalte `username`
des Audit-Logs ist `NOT NULL`. `RecycleBinDao.insert` schreibt keine `0` und kein `unknown` mehr, beide Spalten sind
`NOT NULL`. `RecycleBinService` prüft den Benutzer in `binPaths`, `restoreItem` und `purgeItem` vorher, damit sich kein
Inhalt ändert, zu dem kein Eintrag entstehen kann. `WorkflowPackageService.removePackage` verlangt den Benutzernamen und
prüft ihn vor dem Löschen, der Ersatz `system` entfällt. `CommentService.createComment` verlangt den Autor, der Ersatz
`Someone` im Text der Benachrichtigung entfällt. `NotificationService` lehnt eine User-ID kleiner oder gleich 0 ab. Die
User-ID des Audit-Logs bleibt nullable, das Plugin setzt sie aber immer.

**Logs ohne Benutzerdaten.** Die Logging-Regel der Plugin-`CLAUDE.md` gilt für alle Services, die dieser Change
anfasst: kein Benutzername, keine User-ID, keine E-Mail-Adresse und keine Werte aus dem Request wie Paket-IDs,
Inhaltspfade oder Titel. Stehen bleiben Site, vom Plugin erzeugte IDs wie die der Benachrichtigung und Werte aus der
Konfiguration wie Step-Namen.

**`resolveUserId` und `resolveUsername` entfallen.** Alle 28 REST-Scripts, die den Benutzer brauchen, rufen
`ctx.studioUserSupport.getCurrentUser()` genau einmal auf. Ein eigenes `new` brauchen sie dafür nicht, die Fabrik
verdrahtet `StudioUserSupport` wie jeden anderen Baustein. Die Scripts reichen `currentUser.id` und
`currentUser.username` an die Services weiter. Die Services behalten ihre Signaturen mit `Long userId` und `String
username`. Die Scripts ändern sich nur in diesen Zeilen, Antworten und Fehlerverhalten bleiben gleich. Einen Umbau auf
den Antwort- und Fehlervertrag löst das bewusst nicht aus.

**Bridge über `StudioUserSupport`, ohne Benutzer kein Paket.** Die Bridge übernimmt ID und Namen aus
`ctx.studioUserSupport.getCurrentUser()` ihres `WorkflowContext`. Der Ersatzname `system` und die ID `0` entfallen.
Wirft `getCurrentUser`, fängt die bestehende Fehlerbehandlung der Bridge das ab, loggt eine Warnung und legt nichts an.
Das Speichern des Inhalts bleibt davon unberührt. Ein Paket ohne Benutzer anzulegen, hieße wieder mit `0` zu rechnen.
Der Parameter `user` bleibt in der Signatur von `handle`. Er gehört zum Vertrag der Lifecycle-Bridge, die weitergibt,
was Studio im Event liefert. Das Plugin nutzt stattdessen den angemeldeten Benutzer, das Doc von `handle` nennt das.

**`resolveUserIdByUsername` wird `StudioUserSupport.findUserIdByUsername`, als `@Deprecated`.**
`CommentService.notifyMentionedUsers` braucht es für die Erwähnten. Verhalten wie bisher: Fehler ergeben `null`. Für
Admins funktioniert es, für Redakteure nicht. Entfernen würde Erwähnungen auch für Admins abschalten.
Der Doc-Block nennt den Grund (`read_users`, für Redakteure ohne Ergebnis) und dass es mit der Entscheidung über Daten
fremder Benutzer abgelöst wird. Die IDE markiert jede weitere Nutzung.

**`notification/create` entfällt ersatzlos.** Der Endpunkt erlaubte jedem angemeldeten Benutzer, per GET einem
beliebigen anderen Benachrichtigungen zu schicken. Ihn auf den eigenen Benutzer und POST einzuschränken, hätte einen
Produktiv-Endpunkt nur für Tests erhalten. Benachrichtigungen entstehen fachlich, also müssen auch Tests sie fachlich
erzeugen. Die Frontend-Funktion `createNotification` hat keinen Aufrufer und entfällt mit.

**Zweiter Testbenutzer über `CRAFTER_API_TOKEN_AUTHOR`.** Mit einem Token entsteht keine Benachrichtigung, weil eine
Erwähnung den Autor selbst überspringt. Die Tests bekommen deshalb einen zweiten Benutzer: ein Redakteur mit Zugang
zum Projekt und ohne `read_users`, dessen Token in `CRAFTER_API_TOKEN_AUTHOR` steht. `CRAFTER_API_TOKEN` behält
seinen Namen, weil Site-README und `knowledge/` ihn so kennen. Der Name des zweiten nennt die
Studio-Rolle, die er voraussetzt. Der Ablauf:

- `StudioApi.fromEnvironment` bekommt den Namen der Token-Variablen als Parameter, Standard `CRAFTER_API_TOKEN`. Die
  User-ID des Redakteurs liest der Test über `/studio/api/2/users/me` mit seinem eigenen Token, ohne `read_users`.
- Der Admin legt einen Kommentar mit `mentionedUserIds` auf die ID des Redakteurs an, wie es das Frontend tut. Der
  Weg über `@username` im Text bliebe für Redakteure ohne `read_users` ohne Ergebnis und wird nicht genutzt.
- Der Redakteur prüft mit seinem Token Liste, Zähler, Gelesen, Erledigt und Archiv. Dass er die Benachrichtigung
  sieht, belegt zugleich, dass seine eigene User-ID ohne `read_users` stimmt. Der Admin prüft, dass sie in seiner Liste
  fehlt.
- `TestFixtures` archiviert die Benachrichtigungen des Redakteurs mit dessen Token.

**Optional über Spock `@Requires`.** Ein Redakteur kann sich einen Token nur mit dem globalen Recht
`manage_access_token` erzeugen, das im Standard fehlt. Fehlt `CRAFTER_API_TOKEN_AUTHOR`, überspringt Spock die
betroffenen Features sichtbar als ignoriert, statt sie scheitern zu lassen. Aus dem Test zum Löschen eines Pakets wird
der Teil zu Benachrichtigungen ein eigenes Feature, damit der Rest auch ohne zweiten Token läuft.

## Risks / Trade-offs

- **Altdaten:** Benachrichtigungen, die schon für `0` angelegt wurden, sieht nach dem Fix niemand mehr. Pakete ohne
  `created_by` bleiben ohne ID. Vor 1.0.0 gibt es keine Produktivdaten, eine Bereinigung ist nicht Teil des Changes.
- **Nachweis nur mit zweitem Token:** Ohne `CRAFTER_API_TOKEN_AUTHOR` laufen die Integrationstests nur mit dem
  Admin-Token und zeigen den Fehler nicht. Der Nachweis für Redakteure kommt dann nur aus dem Browser.
- **Tests verlieren den Direktweg:** Ohne zweiten Token prüft kein Integrationstest mehr Liste, Zähler, Gelesen,
  Erledigt und Archiv der Benachrichtigungen, und das Löschen eines Pakets wird ohne seine Benachrichtigungen geprüft.
