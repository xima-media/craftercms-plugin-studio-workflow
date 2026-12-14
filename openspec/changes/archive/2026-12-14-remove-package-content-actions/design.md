# Design

## Context

`CardActions` ist das Aktionsmenü eines Pakets. `BoardCard` bindet es zweimal ein: als Icon im Kartenkopf und als Button in der Toolbar des Paketdialogs. Die drei Einträge „Prüfung anfordern“, „Einreichung ablehnen“ und „Veröffentlichen“ öffnen über `showPublishDialog` und `showRejectDialog` Studios Dialoge mit den angehängten Inhalten. Sichtbar sind sie abhängig von `availableActionsMap` der Inhalte, ein zweiter `Divider` vor „Paket archivieren“ erscheint, sobald das Paket Inhalte hat.

Der `WorkflowBypassGuard` beobachtet Studios Redux-State und prüft jeden geöffneten Publish- oder Reject-Dialog, auch die aus dem Aktionsmenü. `resolvePublishAction` stuft einen Publish-Dialog als Einreichen ein, wenn `isRequestPublish` im Payload gesetzt ist oder einem Item `availableActionsMap.publish` fehlt. `isRequestPublish` setzt nur „Prüfung anfordern“. Studio berechnet das Feld erst im `PublishDialogContainer` aus Publish-Recht und Checkbox und legt es nicht im Payload ab (geprüft gegen `@craftercms/studio-ui` aus dem Workspace). Motivation und Umfang stehen in `proposal.md`.

## Goals / Non-Goals

**Goals:**

- Nach dem Change gibt es im Aktionsmenü, im Guard, in den Übersetzungen und in den Docs keine Spur der drei Einträge mehr.

**Non-Goals:**

- Keine Änderung an Studios eigenen Dialogen und an den Regeln, nach denen der Guard sie abfängt.
- Keine Änderung an den verbleibenden Menüeinträgen. `BoardCard` ändert sich nur durch das Ausblenden.
- Keine Änderung daran, wie `BoardCard` die angehängten Inhalte samt `availableActionsMap` lädt. Die Inhaltszeilen in `CardDetails` nutzen dieselben Items.

## Decisions

### Menü mit einem Trenner

Ohne die drei Einträge stünden zwei `Divider` direkt hintereinander. Der zweite, an `hasItems` gekoppelte entfällt mit `hasItems`, `hasItemsForReview`, `hasItemsInReview` und `hasItemsForPublish`. Das Menü zeigt die drei Einträge zum Hinzufügen von Inhalten, einen Trenner und „Paket archivieren“. Die Imports `showPublishDialog`, `closePublishDialog`, `showRejectDialog` und `closeRejectDialog` sowie die Messages `requestReview`, `rejectSubmission` und `publish` fallen weg. Das Doc der Komponente nennt nur noch Hinzufügen und Archivieren.

### Guard ohne `isRequestPublish`

`resolvePublishAction` prüft nur noch `availableActionsMap.publish` der Items. Das ist dieselbe Bedingung wie Studios `hasPublishPermission`. `dialogFingerprint` verliert das Segment für `isRequestPublish`, `PublishDialogState` das Feld. Das Doc von `resolvePublishAction` wird an die verbleibende Bedingung angepasst. Ohne Menüeintrag wäre die Prüfung toter Code, der eine Quelle für Einreichungen vortäuscht, die es nicht mehr gibt.

### Menü über eine Konstante ausblenden

`BoardCard.tsx` bekommt neben `SHOW_PACKAGE_DUE_DATE` die Konstante `SHOW_PACKAGE_ACTIONS = false` mit demselben Kommentarmuster. Beide Einbindungen von `CardActions` werden nur gerendert, wenn sie gesetzt ist: im Kartenkopf samt der umschließenden `Box`, die den Klick vom Öffnen der Karte abschirmt, und in der Toolbar des Paketdialogs samt ihrer `Box`. Props, Handler und Import bleiben, damit das Wiedereinblenden nur die Konstante umstellt. Das Doc von `BoardCard` nennt das Menü als abhängig von der Konstante, wie schon das Fälligkeitsdatum. Ein Eintrag im Descriptor wie bei `hide-widgets` scheidet aus, weil das Menü kein eigenes Widget ist.

### Externe Module ohne Seiteneffekte

Mit `SHOW_PACKAGE_ACTIONS = false` streicht Rollup `CardActions` aus dem Bundle, lässt dessen externe Imports aber als Side-Effect-Imports stehen, weil es Seiteneffekte externer Module nicht ausschließen kann. `rollup-plugin-replace-imports-with-vars` ersetzt nur Imports mit benutzten Bindings durch die `craftercms.*`-Globals, die übrigen bleiben als Bare Specifier im Bundle, und der Browser kann das Modul nicht laden. Beide Rollup-Configs setzen deshalb `treeshake: { moduleSideEffects: (id, external) => !external }`. Externe Module sind ausschließlich Studio-Globals, ein Side-Effect-Import davon kann im Browser nie aufgelöst werden. Eigene und mitgebundelte Module sind nicht betroffen. `crafterwf-app` bekommt die Einstellung mit, damit sich beide Builds gleich verhalten.

### Übersetzungen

`de.json` verliert `cardActions.requestReview`, `cardActions.rejectSubmission` und `cardActions.publish`. Der Unit-Test der Übersetzungen meldet sonst `obsolete`.

### Docs

`FUNCTIONAL_SPEC.md` verliert den Punkt zu Workflow-Aktionen in der Feature-Liste, Abschnitt C6, den Abschnitt „Manual actions from the board“ und den Bezug zum Menü. Der Satz zu `availableActionsMap` unter dem Datenmodell und die Zeile in der Integrationstabelle nennen danach den Bypass Guard, der das Feld weiter nutzt. `README.md` verliert „Crafter publish/review“ in der Statustabelle. `AUTHORIZATION.md` verliert den Satz zu den Content-Aktionen, `AUDIT_LOG.md` den Kandidaten „Crafter publish/review/reject actions on linked content“. `WORKFLOW_BYPASS_GUARD.md` nennt beim Einstufen als Einreichen nur noch das fehlende Publish-Recht. Abschnitt C3 und die Zeile „Archive“ in C2 von `FUNCTIONAL_SPEC.md` sowie die Archiv-Aktion in `WORKFLOW_DEFINITIONS.md` nennen das Menü als derzeit ausgeblendet. C3 nennt für das Anhängen und C2 für das Archivieren den verbleibenden REST-Endpunkt. `POTENTIAL_REQUIREMENTS.md` wird gelöscht, die Verweise darauf in `README.md` und `FUNCTIONAL_SPEC.md` entfallen.

## Risks / Trade-offs

- [Ein Nutzer mit Publish-Recht setzt in Studios Dialog die Checkbox „Request approval“ und reicht damit ein.] → Wie bisher nicht erkannt und in `WORKFLOW_BYPASS_GUARD.md` dokumentiert. Der Change ändert daran nichts.
- [Redakteure verlieren den direkten Weg aus dem Paket zu Studios Dialogen.] → Gewollt. Veröffentlicht wird über die Schritt-Aktionen, Studios Dialoge bleiben über Studio selbst erreichbar und unterliegen dem Guard.
