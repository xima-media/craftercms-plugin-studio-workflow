# Proposal

## Why

Der Ordner `scripts/` und der Zweig `authoring/config/` stammen aus der Installation des Upstream-Entwicklers. Die Skripte setzen dessen lokale Pfade voraus und laufen in keiner anderen Umgebung. Die Dateien unter `authoring/config/` liest weder Studio noch der Plugin-Code, nur `install-plugin.sh` hat sie verteilt. Dasselbe gilt für die SQL-Dateien unter `authoring/scripts/sql/`, deren einziger Leser `install-workflow-schema.sh` ist. Weil das alles nichts mehr leistet und trotzdem mitgepflegt und dokumentiert wird, wird es entfernt.

## What Changes

- Der Ordner `scripts/` entfällt vollständig: `install-plugin.sh` samt `lib/studio-auth.sh` und `.studio-token.example`, die drei Python-Reparaturskripte, `grant-workflow-schema.sh`, `install-workflow-schema.sh`, `drop-workflow-schema.sh` und `coderabbit-review-working-tree.sh`.
- Der Zweig `authoring/config/` entfällt vollständig:
  - `studio/workflow/definitions/editorial.workflow.json` ist inhaltlich identisch mit dem, was „New Workflow“ in Project Tools erzeugt. Die drei Steps Backlog, In Progress und Done liefert `WorkflowDefinitionService.defaultSteps()` aus dem Code, jeder neu angelegte Default-Workflow ergibt also dieselbe Datei. Die Vorlage wird nirgends gelesen.
  - `studio/scripts/libs/crafterwf-workflow-lifecycle.groovy` besteht nur aus einem Kommentar zum alten Ansatz, den Hook in jeden `controller.groovy` zu kopieren. Den hat der `default-site`-Ansatz abgelöst.
  - `studio/extension/groovy/crafterwf-plugin-whitelist.append` ist nur bei aktiver Site-Whitelist relevant (Standard aus) und veraltet, sie enthält noch Einträge für den alten Controller-Ansatz.
- Der Ordner `authoring/scripts/sql/crafter-workflow/` entfällt. Die Migration liegt vollständig als Groovy in `SchemaMigrator.groovy`, kein Code liest die Dateien.
- Der Hilfetext, den Project Tools bei verweigertem Datenbankzugriff in der Schema-Installation anzeigt, nennt keine Datei und kein Skript mehr. Er sagt nur noch, dass der Datenbankzugriff nicht eingerichtet ist, und verweist auf die Installationsdokumentation.
- Verweise auf die entfernten Dateien werden aus `README.md`, `docs/`, der Plugin-`CLAUDE.md`, der `.gitignore` und dem Doc-Kommentar von `CommonLifecycleApi.groovy` entfernt.
- Ein Ersatz für `install-plugin.sh` ist nicht Teil dieses Changes.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Die bestehenden Specs `audit-log`, `package-due-date`, `step-actions` und `workflow-bypass-guard` beschreiben weder Installation noch Schema-Einrichtung, deshalb setzt der Change `skip_specs: true`.

## Impact

- Entfernt: `scripts/`, `authoring/config/`, `authoring/scripts/sql/`.
- Backend: Text von `remedialAction` in `WorkflowAdminService.schemaInstallFailure`. Die Struktur der Antwort bleibt gleich, `SchemaInstallDialog` zeigt den Text unverändert an.
- Lifecycle-Groovy: Doc-Kommentar von `authoring/default-site/scripts/libs/CommonLifecycleApi.groovy`.
- Docs: `README.md`, `docs/DATABASE_SCHEMA.md`, `docs/GROOVY_SANDBOX.md`, `docs/WORKFLOW_DEFINITIONS.md`.
- Projektdateien: Plugin-`CLAUDE.md`, `.gitignore`.
- Nicht betroffen: `update.sh`, die Schema-Installation aus Project Tools, `authoring/default-site/` samt Lifecycle-Whitelist, bestehende Workflow-Definitionen in den Sites.
