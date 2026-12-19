## Why

`WorkflowContext.create` baut bei jedem Request und bei jedem Content-Event die ganze Fabrik neu: alle DAOs, Services
und Hilfsklassen. Keine davon hält Zustand pro Request, sie sind nach dem Bau unveränderlich. Der Neubau kostet bei
jedem Aufruf Zeit und Objekte, ohne etwas zu bewirken.

## What Changes

- `WorkflowContext` wird einmal gebaut und von allen Requests und Content-Events gemeinsam genutzt, bis Studio die
  Klassen des Plugins neu lädt.
- `create` prüft das Schema weiterhin bei jedem Aufruf, `createForSchemaSetup` liefert dieselbe Instanz ohne Prüfung.
- Specs können die gemeinsame Instanz zurücksetzen.

Fachliches Verhalten und Antworten der Endpunkte ändern sich nicht.

## Capabilities

### New Capabilities

### Modified Capabilities

## Impact

- Groovy: `WorkflowContext`.
- Tests: `WorkflowContextSpec` neu für die gemeinsame Instanz.
- Docs: `docs/ARCHITECTURE_DIAGRAM.md`, Abschnitt zur Fabrik, und die Plugin-`CLAUDE.md` zu den Beans.
