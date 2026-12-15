# Proposal

## Why

Das Plugin trägt noch die Identität des Upstream-Forks `russdanner/plugin-studio-workflow`: Plugin-ID `org.rd.plugin.crafterwf`, Russ Danner als Developer, Links auf sein Repo und die Beschreibung eines Kanban-Boards. Es ist mit dem Upstream nicht mehr kompatibel und wird als 1.0.0 eigenständig weitergeführt. Mit derselben ID landen beide Plugins bei der Installation im selben Pfad einer Site und überschreiben sich gegenseitig.

## What Changes

- **BREAKING** Die Plugin-ID wird `de.xima.craftercms.plugin.crafterwf`, nach dem Schema des Plugin-Starters. Mit ihr ziehen alle von der ID abgeleiteten Pfade um: Groovy-Packages und -Ordner, REST-Scripts, das Frontend-Bundle unter `static-assets`, die Widget-IDs im `installation:`-Block und die Message-IDs der Übersetzungen.
- **BREAKING** Die REST-URLs folgen der ID ohne das doppelte Segment: aus `.../plugins/org/rd/plugin/crafterwf/crafterwf/<bereich>/<name>` wird `.../plugins/de/xima/craftercms/plugin/crafterwf/<bereich>/<name>`.
- Der Descriptor bekommt die eigene Identität: Name „Crafter Workflow“ ohne „Board“, eine Beschreibung, die den individuell gestaltbaren mehrstufigen Freigabeprozess in den Mittelpunkt stellt, Developer XIMA MEDIA GmbH mit XIMA-URL und ohne E-Mail, `website` und `documentation` auf `github.com/xima-media/craftercms-plugin-studio-workflow`. Der Screenshot-Eintrag entfällt, bis es die neue Oberfläche gibt.
- Die `LICENSE` bleibt MIT mit dem bestehenden Copyright der Crafter Software Corporation, darunter kommt die Copyright-Zeile der XIMA MEDIA GmbH.
- Die `README.md` wird nach dem Vorbild des Plugin-Starters neu geschrieben, mit einem Credits-Abschnitt, der auf Russ Danner und das Upstream-Repo verweist. Die Anwender-Beschreibung samt Screenshots wandert grob in `docs/README.md`.
- Eine Migration bestehender Installationen gibt es nicht. Das Plugin mit alter ID wird deinstalliert und unter der neuen ID installiert.
- Name und Ort des MariaDB-Schemas `crafter-workflow` bleiben unverändert.

## Capabilities

### New Capabilities

(keine)

### Modified Capabilities

(keine)

Der Change ist ein Umzug auf eine neue Identität ohne fachliche Verhaltensänderung, deshalb gibt es keine Spec-Deltas.

## Impact

- Descriptor `craftercms-plugin.yaml`: ID, Metadaten und `installation:`-Block. Eine Änderung am `installation:`-Block erfordert eine Neuinstallation.
- Groovy: alle Klassen, REST-Scripts, Unit- und Integrations-Specs ziehen in den neuen Package-Pfad um. Die Lifecycle-Bridge in `authoring/default-site/` lädt die Bridge-Klasse über ihren Namen und muss im Container neu eingespielt werden.
- Frontend: Plugin-ID in `consts.ts`, REST-Basis-URL, Widget-IDs, Message-IDs in Code und `de.json`, Ausgabepfad in `vite.config.ts`.
- Werkzeuge: `update.sh`, `build.gradle`, sofern es Pfade enthält, `CLAUDE.md`.
- Doku: alle Dateien unter `docs/`, die ID, Pfade oder REST-URLs nennen, dazu `docs/README.md`.
- Browser-Einstellungen, die unter Schlüsseln mit der alten ID gespeichert sind, gehen verloren.
- Aufrufer außerhalb des Plugins, die die alten REST-URLs nutzen, müssen umgestellt werden.
