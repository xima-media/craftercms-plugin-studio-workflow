# Design

## Context

Der Hintergrund steht als `backgroundUrl` in der Definitions-JSON unter `config/studio/workflow/definitions/`. Der Wert ist eine Swatch-ID aus `BOARD_BACKGROUND_SWATCHES`, eine CSS-Farbe oder eine `http(s)`-URL für ein Bild. `mapBoardResponse` in `workflowApi.ts` zerlegt ihn in `prefs.backgroundColor` und `prefs.backgroundImage`, `Board.tsx` setzt daraus `backgroundImage` oder `bgcolor`. Ohne geladenes Board setzt es `bgcolor: 'background.default'`.

Das Board wird ausschließlich über `openWorkflowBoard` im `WidgetDialog` von Studio geöffnet (`SHOW_WIDGET_DIALOG`). Der `WidgetDialog` baut auf `EnhancedDialog` auf und legt das Widget in ein `section` ohne eigene Farbe, sichtbar wäre also `background.paper`. Studio setzt `background.default` im `CrafterThemeProvider` auf `gray.light0` (`#FAFAFA`) bzw. im Darkmode auf `gray.dark7` (`#1C1C1E`), und `SiteDashboard` sowie `DialogBody` nutzen diesen Ton für ihre Fläche. Motivation und Umfang stehen in `proposal.md`.

## Goals / Non-Goals

**Goals:**

- Nach dem Change gibt es im Code, in der Vorlage und in den Docs keinen Board-Hintergrund mehr.
- Das Board folgt im Light- und im Darkmode dem Theme von Studio.

**Non-Goals:**

- Keine Bereinigung bestehender Definitionen in den Sites.
- Keine Änderung an Schrittfarben, `ColorSwatchPicker`, `resolveStepColor` und `LEGACY_STEP_HEX`.
- Keine Änderung an den Hintergründen von Spalten, Karten und Toolbar.

## Decisions

### Das Board setzt `background.default`

Der Root-`Box` in `Board.tsx` verliert die bedingte Hintergrund-Zuweisung und setzt stattdessen fest `bgcolor: 'background.default'`, auch während des Ladens. Das Board hat damit denselben Ton wie das Dashboard im Dialog und der Body der Studio-Dialoge und folgt dem Theme in Light- und Darkmode.

### `backgroundUrl` entfällt statt leer zu bleiben

`WorkflowDefinitionSupport.toWorkflowDto`, `WorkflowBoardService.toWorkflowDto` und die Summary in `WorkflowDefinitionService.listDefinitionSummaries` geben das Feld nicht mehr aus. `createWorkflow` und `saveWorkflowDefinition` schreiben es nicht mehr in die Definition, `save.post.groovy` übernimmt es nicht mehr aus dem Body. Ein dauerhaft leeres Feld würde eine Einstellung vortäuschen, die es nicht gibt. Die einzigen Konsumenten sind das eigene Frontend und die Docs.

Weil `saveWorkflowDefinition` die Definition aus den bekannten Feldern neu aufbaut, verschwindet ein vorhandenes `backgroundUrl` beim nächsten Speichern ohne eigenen Code. Andere schreibende Wege auf Definitionen gibt es nicht.

### Frontend

In `colors.ts` entfallen `BOARD_BACKGROUND_SWATCHES`, `BOARD_BY_ID`, `resolveBoardBackgroundColor`, `normalizeBoardBackgroundId`, `isHttpUrl` und die 28 Labels der Hintergrundfarben. Der Datei-Header nennt nur noch die Schrittfarben. `consts.ts` exportiert keine Farben mehr, auch `STEP_COLOR_SWATCHES` nicht, das nur direkt aus `colors.ts` importiert wird. Die als `@deprecated` markierte, unbenutzte Konstante `STEP_COLOR_OPTIONS` entfällt.

`BoardView.board` verliert `prefs`, `mapBoardResponse` die Auswertung von `backgroundUrl`. `WorkflowSummary` und `WorkflowDetail.workflow` in `adminApi.ts` verlieren `backgroundUrl`. Im `WorkflowEditorDialog` entfallen State, Laden, Speichern, Message und der `ColorSwatchPicker` für den Board-Hintergrund.

`de.json` verliert `workflowEditorDialog.boardBackground` und die Labels der Hintergrundfarben. Der Unit-Test der Übersetzungen meldet sonst `obsolete`.

## Risks / Trade-offs

- [Gewählte Hintergründe gehen verloren] → Gewollt, das Board sieht in jedem Workflow gleich aus.
- [Verwaiste Verweise] → Typecheck über `tsc`, dazu `grep -rniE "backgroundUrl|backgroundImage|boardBackground|BOARD_BACKGROUND|prefs" ` über `authoring`, `src/packages/*/src` und `docs`. Treffer dürfen nur noch V001, dessen Abbild und CSS-Eigenschaften in `sx` betreffen.
- [Groovy-Fehler erst zur Laufzeit] → Nach `update.sh` die Smoke-Suite laufen lassen und die Logs prüfen.

## Migration Plan

Frontend bauen und `update.sh` ausführen. Eine Schema-Migration gibt es nicht. Bestehende Definitionen bleiben unverändert, bis der Workflow im Editor gespeichert wird.
