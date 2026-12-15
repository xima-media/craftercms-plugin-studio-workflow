# Design

## Context

Die Plugin-ID bestimmt in CrafterCMS die Pfade aller installierten Dateien: Groovy-Klassen unter `scripts/classes/plugins/<id-slashes>/`, REST-Scripts unter `scripts/rest/plugins/<id-slashes>/`, das Bundle unter `static-assets/plugins/<id-slashes>/apps/crafterwf/`. Das Groovy-Package folgt dem Pfad mit führendem `plugins`. Die REST-URL ist der Pfad des Scripts unterhalb von `scripts/rest/`.

Die alte ID steckt heute an diesen Stellen:

- Descriptor: `id`, die `plugin`-Attribute und die Widget-IDs im `installation:`-Block
- Groovy: `package` und `import` aller Klassen, REST-Scripts, Unit- und Integrations-Specs, die Ordnerstruktur dazu
- Frontend: `PLUGIN_SERVICE_BASE` in `api/pluginApi.ts`, Widget-IDs in `consts.ts` und `index.tsx`, die Message-IDs aller `defineMessages` und ihre Schlüssel in `de.json`, `bundleDir` in `vite.config.ts`
- Lifecycle-Bridge in `authoring/default-site/`: lädt die Bridge-Klasse über ihren voll qualifizierten Namen
- Deep-Links auf die Preview-Link-App, die `WorkflowPackageService` baut
- `update.sh` liest die ID aus dem Descriptor und braucht keine Anpassung außer dem Beispiel im Kommentar

Das REST-Segment `crafterwf` zwischen ID und Bereich hat keine technische Funktion. Studio leitet aus dem Script-Pfad nichts ab, was dieses Segment voraussetzt.

## Goals / Non-Goals

**Goals:**

- Ein vollständiger Umzug auf die neue ID, nach dem im Plugin keine Referenz auf `org.rd` oder `org/rd` mehr übrig ist, außer in archivierten OpenSpec-Changes.
- Die Herkunft bleibt nachvollziehbar: `@author Russ Danner` an den Upstream-Dateien bleibt, `LICENSE` und `README.md` nennen sie.

**Non-Goals:**

- Name und Aufteilung des MariaDB-Schemas. Ob es künftig ein Schema je Projekt gibt, wird getrennt geklärt.
- Umbenennen des Kürzels `crafterwf` an Stellen, die nicht von der ID abhängen: Bundle-Name `apps/crafterwf`, Log-Präfix `[crafterwf]`, Quellordner unter `src/`, Dateinamen der Lifecycle-Bridge.
- Eine Migration bestehender Installationen.
- Die inhaltliche Überarbeitung von `docs/`, über das Nachziehen von ID, Pfaden und Namen hinaus.

## Decisions

**ID nach dem Schema des Plugin-Starters.** `de.xima.craftercms.plugin.crafterwf` folgt `de.xima.craftercms.plugin.starter`. Das Kürzel `crafterwf` bleibt, es steht für „Crafter Workflow“ und ist im Bundle-Namen und im Log-Präfix schon eingeführt.

**Doppeltes REST-Segment entfällt.** Die Scripts liegen direkt unter `scripts/rest/plugins/de/xima/craftercms/plugin/crafterwf/<bereich>/`. Da die URLs durch den ID-Wechsel ohnehin brechen, kostet das keinen zusätzlichen Bruch.

**Message-IDs ziehen mit um.** Die IDs der Übersetzungen tragen heute die Plugin-ID als Präfix. Sie bekommen das neue Präfix, damit Code und `de.json` dieselbe Konvention behalten. Der Test über die Übersetzungen deckt fehlende oder verwaiste Schlüssel auf.

**Verschieben mit `git mv`.** Ordner werden mit `git mv` verschoben, damit die Historie der Dateien erhalten bleibt. Inhalte werden danach in eigenen Schritten angepasst.

**Descriptor ohne `media` und `build`.** Der Screenshot-Eintrag entfällt, bis die neue Oberfläche Bilder liefert. Der `build`-Block mit ID und Datum von 2022 entfällt wie im Starter. Die Tags werden `workflow` und `approval`, `kanban` entfällt.

**README nach dem Vorbild des Plugin-Starters.** Die README enthält, was ein Entwickler für die Arbeit am Projekt braucht: Voraussetzungen, `.env`, Build-Ziele, Aufbau, Installationsanleitung samt Datenbank-Grant und Lifecycle-Dateien, das Update mit `update.sh`, Verweise auf Confluence und das Jira-Epic `CRAFTERCMS-220` sowie am Ende die Credits. Sie weicht bewusst von der Vorlage des Skills `readme:readme` ab, Technologie-Stack und Hinweistexte der Vorlage entfallen. `docs/README.md` verweist für die Installation auf die README und behält Screenshots und Widget-Konfiguration.

**Reihenfolge.** Der Change beginnt erst, wenn `replace-package-archive-with-removal` abgeschlossen ist. Beide berühren nahezu dieselben Dateien, und ein Umzug der Ordner mitten in einer offenen Umsetzung erzeugt Konflikte.

## Risks / Trade-offs

- [Eine Referenz auf die alte ID bleibt übrig, etwa in einem String, den der Compiler nicht prüft] → Abschließende Suche nach `org.rd` und `org/rd` über das ganze Plugin, dazu die Integrationstests, die alle Endpunkte über die neue URL aufrufen.
- [Die Lifecycle-Bridge im Container zeigt weiter auf die alte Klasse und läuft ins Leere] → Bridge und `CommonLifecycleApi` kommen über ein neu gebautes Authoring-Image in den Container.
- [Nach der Deinstallation bleiben Dateien unter `plugins/org/rd/plugin/crafterwf/` in der Site oder Widgets in `ui.xml` zurück] → Nach der Deinstallation in der Site nachsehen und Reste von Hand entfernen.
- [Im Browser gespeicherte Filter und Einstellungen gehen verloren, wenn ihr Schlüssel die ID enthält] → Hingenommen, es gibt nur eine Installation.

## Migration Plan

1. Plugin mit der alten ID über den Plugin-Manager deinstallieren und prüfen, dass in der Site unter `config/studio` keine Dateien unter `plugins/org/rd/plugin/crafterwf/` und in `ui.xml` keine Widgets mit `org.rd.plugin.crafterwf` übrig sind.
2. Plugin mit der neuen ID installieren. Bridge und `CommonLifecycleApi` aus `authoring/default-site/` kommen mit dem neuen Authoring-Image in den Container.
3. Das Schema bleibt unverändert und wird vom Plugin unter der neuen ID weiter genutzt.

Ein Rollback ist die umgekehrte Reihenfolge mit dem letzten Stand vor dem Change.
