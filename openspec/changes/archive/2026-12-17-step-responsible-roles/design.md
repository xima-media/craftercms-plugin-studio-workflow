# Design

## Context

Die Schritte eines Workflows stehen als JSON-Definition im Site-Repo, jeder mit einer `roleRule` (`mode`: `all` | `include` | `exclude`, `roles`). Ausgewertet wird sie an drei Stellen: serverseitig in `StepRuleService.validateRoleRule` für den **Ziel**-Schritt in `WorkflowPackageService.movePackage`, clientseitig in `evaluateRoleRule` (`stepRules.ts`) beim Ziehen und in `isOwnResponsibilityStep` (`boardFilters.ts`) für Filter und Spaltenmarkierung.

Verglichen wird dabei mit **Gruppen**: `SiteGroupSupport` liefert die Gruppen des Benutzers, das Board bekommt sie als `currentUser.groups`, und der Regeldialog lädt über `fetchAll` aus `studio-ui/services/groups` (`GET /studio/api/2/groups`) alle Gruppen der Instanz ohne Projektbezug.

Studio löst Rollen pro Projekt auf: `UserService.getUserSiteRoles(userId, username, siteId)` nimmt die Gruppen des Benutzers und bildet sie über `ConfigurationService.getRoleMappings(siteId)` (`config/studio/role-mappings-config.xml`) auf Rollen ab. Für einen System-Admin liefert es alle Rollen des Mappings. `getRoleMappings` liefert eine Map von Gruppe auf Rollenliste.

`workflow-package/move` folgt bereits dem REST-Vertrag, `workflow/board`, `admin/workflow/get` und `admin/workflow/save` noch nicht: sie werfen `IllegalArgumentException` bzw. `IllegalStateException`, das Frontend ruft sie über `pluginGet`, `get` und `post` auf. Altdaten werden nicht berücksichtigt, das Plugin läuft nur in der Entwicklungsumgebung.

## Goals / Non-Goals

**Goals:**
- `responsibleRoles` als einzige Quelle der Zuständigkeit, mit Rollen des Projekts, lesbar für Prüfung, Board und eine spätere Benachrichtigung.
- Bezeichner, die die Zuständigkeit benennen, in Daten, Groovy, TypeScript und Oberfläche.
- Rollen des Benutzers und des Projekts genau so, wie Studio sie auflöst.
- Eine serverseitige Prüfung beim Weiterbewegen aus einem Schritt, die das Board beim Ziehen spiegelt.
- Die drei berührten Endpunkte nach dem REST-Vertrag, ein neuer Endpunkt für die Rollen des Projekts.

**Non-Goals:**
- Benachrichtigung zuständiger Rollen.
- Zuständigkeit für andere Aktionen als das Weiterbewegen in einen anderen Schritt, etwa Entfernen, Titel ändern oder Inhalte anhängen.
- Gruppen als zusätzliche Zuständigkeit neben Rollen.
- Migration bestehender `roleRule`-Werte oder Bereinigung der Spalten `role_rule_*` aus V012.
- `RecycleBinPermissionSupport`, das weiter `SiteGroupSupport` nutzt.

## Decisions

### Flache Liste `responsibleRoles`
Ein Schritt trägt `responsibleRoles: string[]`, leer heißt „keine eigene Zuständigkeit“. Der Name sagt, was die Zuweisung bedeutet. Ein Modus wird nach dem Wegfall von `exclude` nicht mehr gebraucht und würde nur einen zweiten Weg für „keine Zuständigkeit“ eröffnen.

`StepRuleJson` verliert `parseRoleRule`, `normalizeRoleMode`, `normalizeRoleList` und `toRoleRuleDto` und bekommt `parseResponsibleRoles(step)`, das trimmt, Leere verwirft und dedupliziert. Die Schreibweise bleibt erhalten, verglichen wird ohne Groß- und Kleinschreibung. `WorkflowDefinitionSupport.toStepDto` und `WorkflowBoardService.toStepDto` liefern `responsibleRoles` statt `roleRule`. `WorkflowDefinitionService.saveWorkflowDefinition` normalisiert `responsibleRoles`, wirft `InvalidInputException` mit `name: steps`, wenn es vorhanden, aber keine Liste ist, und entfernt `roleRule` aus dem Schritt wie heute `isTerminal`, weil der Schritt aus dem Input kopiert wird. `defaultSteps()` setzt `responsibleRoles: []`.

### Rollenauflösung über Studios Dienste
Eine neue Hilfsklasse `SiteRoleSupport` im Paket `util` kapselt beides:

- `getCurrentUserRoleNames(siteId)`: Rollennamen des angemeldeten Benutzers über den Bean `userService` und `getCurrentUserSiteRoles(siteId)`. Die Methode löst intern über `getUserSiteRoles` auf, braucht aber anders als diese nicht das Recht `read_users`, das nur Admins haben, weil sie keinen fremden Benutzer abfragt. Alle Aufrufer meinen den angemeldeten Benutzer. System-Admins bekommen damit alle Rollen des Projekts, wie in Studio.
- `getSiteRoleNames(siteId)`: alle Rollen aus `getRoleMappings(siteId)` des Beans `configurationService`, eindeutig und sortiert.

Anders als `SiteGroupSupport` gibt es keinen Fallback über SQL oder Legacy-Dienste: die Rollenauflösung braucht das Role-Mapping aus der Konfiguration, das nur Studios Dienste kennen. Ist ein Bean nicht verfügbar oder schlägt ein Aufruf fehl, wird das als unerwarteter Fehler durchgereicht und nicht als leere Rollenliste behandelt, damit eine fehlende Rolle nie stillschweigend den Zugriff verweigert oder freigibt. Ob die Beans unter diesen Namen die v2-Dienste sind, prüft ein eigener Task gegen das laufende Studio.

`StepRuleService` und `WorkflowBoardService` nutzen `SiteRoleSupport` statt `SiteGroupSupport`.

### Prüfung beim Weiterbewegen in `StepRuleService`, Abbruch per `AccessDeniedException`
`StepRuleService` verliert `validateRoleRule`, `ROLE_BLOCKED_MESSAGE` und `SiteGroupSupport` und bekommt `requireResponsibleForStep(siteId, step)`: hat der Schritt zuständige Rollen und hat der Benutzer keine davon, wirft sie `AccessDeniedException` mit `NOT_RESPONSIBLE_FOR_STEP` und `params.workflowStepId`. Die Rollen des Benutzers werden nur geladen, wenn der Schritt zuständige Rollen hat. `validateMoveToStep` prüft danach nur noch die Inhaltsregel.

`movePackage` ruft die Prüfung mit dem **Quell**-Schritt auf, nur bei einem Schrittwechsel und nicht bei `skipTransitionCheck`, und vor Übergangs- und Inhaltsprüfung. Wer nicht zuständig ist, bekommt damit immer die Antwort zur Zuständigkeit, wer zuständig ist, läuft danach durch die konfigurierten Übergänge und die Inhaltsregel. Umsortieren, Folgeverschiebungen der Schritt-Aktionen und Verschiebungen durch Content-Listener bleiben frei, Listener laufen mit `skipTransitionCheck`, weil bearbeiteter Inhalt immer in den Schritt des Listeners zurückkehren muss, auch gegen Übergänge und Inhaltsregel. Auch das Zurücksetzen nach einer gescheiterten Schritt-Aktion in `WorkflowStepActionService.failAndRevert` läuft mit `skipTransitionCheck`, weil es die Bewegung des Benutzers rückgängig macht und sonst an der Zuständigkeit für den Aktionsschritt hängen bliebe. Eine 403 statt `moveBlocked` folgt der Tabelle in der Plugin-`CLAUDE.md` (fehlende Berechtigung) und gibt dem Frontend einen festen Code statt eines Servertexts. Übergangs- und Inhaltssperre bleiben beim `moveBlocked`, ihr Umbau ist nicht Teil dieses Changes. Die Prüfung liegt in `StepRuleService`, weil der Dienst die Schrittregeln schon auswertet und `movePackage` ihn schon aufruft.

### Frontend: eine Prüfung für Ziehen, Filter und Markierung
`WorkflowBoardService.getBoard` liefert `currentUser: { username, roles }`. Im Frontend wird `currentUserGroups` in `BoardView`, `Board.tsx` und `boardFilters.ts` zu `currentUserRoles`.

`stepRules.ts` verliert `StepRoleRule`, `StepRoleRuleMode`, `evaluateRoleRule`, `defaultRoleRule`, `hasConfiguredRoleRule` und `ROLE_RULE_BLOCKED_MESSAGE` und bekommt `hasResponsibleRoles(responsibleRoles)` und `isResponsibleForStep(responsibleRoles, userRoles)` (leer ergibt `false`, Vergleich ohne Groß- und Kleinschreibung). `evaluateStepMove` prüft nur noch die Inhaltsregel.

- `isListDropAllowedForDraggedPackage` prüft zuerst, ob der Quell-Schritt zuständige Rollen hat und der Benutzer für ihn nicht zuständig ist, und meldet dann `NOT_RESPONSIBLE_FOR_STEP`. Erst danach folgen Übergänge und Inhaltsregel, in derselben Reihenfolge wie auf dem Server. Der Text kommt aus derselben Meldung, die `pluginErrorMessages.ts` dem Code zuordnet, damit Ziehen und Serverantwort denselben Wortlaut haben.
- `isOwnResponsibilityStep` ruft `isResponsibleForStep` mit `step.responsibleRoles`. Filter und Spaltenmarkierung zeigen damit ohne weitere Änderung die Zuständigkeit. Der Tooltip `roleSatisfiesStepRule` wird durch `responsibleRoleTooltip` mit einem Zuständigkeitstext ersetzt.
- Das Board behandelt einen `PluginApiError` mit `NOT_RESPONSIBLE_FOR_STEP` beim Verschieben wie jeden Vertragsfehler: Karte zurücksetzen, Meldung über `formatPluginApiError`.

### Regeldialog mit Rollen des Projekts
Neuer Endpunkt `admin/site-roles/list` (GET, nach dem Vertrag) liefert `{ roles: [...] }` aus `SiteRoleSupport.getSiteRoleNames`. Der Name grenzt sich von den in `docs/API_CONTRACT.md` zurückgestellten `admin/roles/*` für workflow-eigene Rollen ab. `adminApi.ts` bekommt `listSiteRoles(siteId)` über `pluginApiGet`.

`WorkflowStepRulesDialog.tsx` lädt beim Öffnen diese Rollen statt `fetchAllGroups`. Die Radio-Auswahl entfällt. Es bleibt eine Mehrfachauswahl „Zuständige Rollen“, deren leere Auswahl „keine eigene Zuständigkeit“ bedeutet. Ein Schalter „Alle Rollen“ würde nahelegen, dass alle Rollen zuständig sind, was für Filter und Benachrichtigung das Gegenteil bedeutete. Die Optionen sind die Rollen des Projekts plus die gespeicherten Rollen, die darin fehlen, damit eine verwaiste Rolle sichtbar und entfernbar bleibt. Bei einem Ladefehler der Rollenliste bleibt die Auswahl auf die gespeicherten Rollen beschränkt. `onSave` übergibt `(responsibleRoles, contentRule)`.

Der Dialog wird dabei auf Studios Bausteine umgestellt statt auf `Dialog`, `DialogTitle`, `DialogContent` und `DialogActions` von MUI: `EnhancedDialog` mit dem Zustand aus `useEnhancedDialogState`, `DialogBody` und `DialogFooter` mit `SecondaryButton` für Abbrechen und `PrimaryButton` für Übernehmen. Der Ladefehler der Rollenliste erscheint über `ApiResponseErrorState` mit dem Text aus `formatPluginApiError`, wie im Board. Für die Mehrfachauswahl bringt Studio keine eigene Komponente mit, sie bleibt beim `Autocomplete` von MUI, das Studio selbst verwendet.

Texte und Message-IDs:
- `rolesHeading` → `responsibleRolesHeading` („Zuständige Rollen“).
- `rolesHint` → `responsibleRolesHint`: „Nur Benutzer mit einer dieser Rollen können Pakete aus diesem Schritt über die konfigurierten Übergänge weiterbewegen. Ohne Auswahl kann das jeder.“
- `allowedRoles` → `responsibleRoles` (Feldbeschriftung), `selectGroups` → `selectRoles`.
- `allRoles`, `includeRoles`, `excludeRoles` und `excludedRoles` entfallen.
- `workflowStepFlowNode.roleRules` → `workflowStepFlowNode.responsibleRoles` („Zuständige Rollen“), Prop `hasRoleRules` → `hasResponsibleRoles`.

### Umbau der drei Endpunkte
Die Scripts laufen in `RestEndpoint.handle`. Eingaben prüfen `RestParams` und `WorkflowContext.requireJsonBody`.

- `workflow/board`: 404 `WORKFLOW_NOT_FOUND` bei unbekannter `workflowId` (kommt schon aus `loadDefinition`), 404 `NO_WORKFLOW` ohne jede Definition statt `IllegalStateException`.
- `admin/workflow/get`: 400 `MISSING_PARAMETER` `workflowId`, 404 `WORKFLOW_NOT_FOUND`.
- `admin/workflow/save`: 400 `MISSING_PARAMETER` `workflowId`, 400 `INVALID_PARAMETER` `steps` für fehlende, leere oder ungültige Schritte, 404 `WORKFLOW_NOT_FOUND`.

`siteId` kommt bei `save` wie bei den anderen POST-Endpunkten aus der Query, nicht mehr aus dem Body. Die `IllegalArgumentException` in `WorkflowAdminService` und `WorkflowDefinitionService.saveWorkflowDefinition` werden zu `InvalidInputException`. Die Body-Form mit den doppelten Listener-Feldern bleibt.

`NO_WORKFLOW` ist ein eigener Code, weil „Der Workflow existiert nicht mehr“ für eine Site ohne Workflow die falsche Meldung wäre. Das Frontend ruft `workflow/board` und `admin/workflow/get` über `pluginApiGet`, `admin/workflow/save` über `pluginApiPost` auf. Board, `WorkflowsTab.tsx`, `WorkflowEditorDialog.tsx` und `activeWorkflows.ts` lesen das ungewrappte Ergebnis und zeigen Fehler über `formatPluginApiError`. Neue Codes bekommen Meldungen in `pluginErrorMessages.ts` und `de.json`.

## Risks / Trade-offs

- [Zwei Teams mit derselben Funktion in einem Projekt lassen sich nicht trennen] → Dafür braucht es eigene Rollen im Role-Mapping und in den Permission-Mappings des Projekts. Akzeptiert, Gruppen als zweite Achse sind Non-Goal.
- [System-Admins sind für jeden Schritt mit zuständigen Rollen zuständig, der Filter zeigt ihnen fast alles] → Bewusst so, das Plugin folgt Studios Rollenmodell.
- [Eine Rolle wird aus dem Role-Mapping entfernt] → Niemand hat sie mehr, auch kein System-Admin, Pakete hängen in Schritten, die nur diese Rolle nennen. Der Dialog zeigt die verwaiste Rolle, ein Administrator pflegt die Zuständigkeit neu.
- [Board und Server bewerten Rollen unterschiedlich] → Beide nutzen dieselben Rollen aus `SiteRoleSupport` (das Board über `currentUser.roles`) und denselben Vergleich, Unit-Tests decken beide Seiten ab. Bei Abweichung entscheidet der Server, das Board setzt die Karte zurück.
- [Fehlerantwort statt `moveBlocked` ist für Aufrufer ein Bruch] → Einziger Aufrufer ist das eigene Board, `docs/API_CONTRACT.md` wird nachgezogen.

## Migration Plan

Keine Datenmigration. Nach `vp run build` und `./update.sh` gelten die neuen Regeln. Schritte aus bestehenden Definitionen haben danach keine zuständigen Rollen, bis die Zuständigkeit im Editor gepflegt und gespeichert wird. Dabei verschwindet `roleRule` aus der Definition.
