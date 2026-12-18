## Why

Der handelnde Benutzer wandert durch die Services als loses Paar `Long userId` und `String username`, in
manchen Signaturen auch als `authorId` und `authorUsername` oder nur mit einem der beiden Werte. Seit
`fix-current-user-id` gibt es dafür den Werttyp `CurrentUser`, die Services nutzen ihn aber nicht. Die Folgen:

- Jede Signatur kann ID und Name zweier verschiedener Benutzer mischen, der Compiler merkt es nicht.
- Mehrere Services prüfen dieselbe Bedingung selbst (`requireActingUser`, `requireUserId`, Prüfung des Namens im
  Audit-Log), statt dass der Typ sie garantiert.
- Ob ein `Long userId` den Handelnden meint oder einen anderen Benutzer, etwa den Empfänger einer Benachrichtigung,
  ist nur am Namen und am Doc zu erkennen.

## What Changes

- `CurrentUser` garantiert seine Werte im Konstruktor: positive ID und nicht leerer Benutzername.
- Jede Methode der Services und von `RecycleBinPermissionSupport`, die für den angemeldeten Benutzer handelt oder seine
  eigenen Daten liest, nimmt `CurrentUser currentUser` statt `userId` und `username`.
- Parameter, die einen anderen Benutzer meinen, bleiben, wie sie sind: Empfänger von Benachrichtigungen, Erwähnte,
  Benutzer, deren Gruppen oder E-Mail-Adresse gesucht werden.
- DAOs behalten ID und Benutzername als einzelne Werte, weil sie Spalten schreiben.
- Die eigenen Prüfungen auf fehlenden Benutzer in den Services entfallen, es bleibt eine Prüfung auf `null`.
- REST-Scripts und die Content-Lifecycle-Bridge reichen `currentUser` als Ganzes weiter.

- Toter Code entfällt: `WorkflowPackageService.createPackageComment`, `CommentService.countComments`,
  `CommentDao.countByTarget` und `RecycleBinPermissionSupport.canRestore` haben keinen Aufrufer.

Antworten, Statuscodes und Fehlerverhalten der Endpunkte ändern sich nicht.

## Capabilities

### New Capabilities

### Modified Capabilities

## Impact

- `model/CurrentUser.groovy`, `util/StudioUserSupport.groovy`.
- Services: `AuditLogService`, `CommentService`, `NotificationService`, `RecycleBinService`, `WorkflowAdminService`,
  `WorkflowBoardService`, `WorkflowContentEventService`, `WorkflowDefinitionService`, `WorkflowPackageService`,
  `WorkflowStepActionService`. Dazu `util/RecycleBinPermissionSupport`.
- Alle REST-Scripts, die heute `currentUser.id` oder `currentUser.username` weiterreichen, und
  `WorkflowContentLifecycleBridge`.
- Unit-Specs der betroffenen Services, `StudioUserSupportSpec`, neu `CurrentUserSpec`.
- Docs nur, wo sie Service-Signaturen nennen.
