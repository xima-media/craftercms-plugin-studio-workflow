# Tasks

## 1. Voraussetzung

- [x] 1.1 Prüfen, dass `replace-package-archive-with-removal` archiviert ist und der Working Tree keine offenen Änderungen daraus enthält (`openspec list` führt den Change nicht mehr, `git status` ist sauber)

## 2. Groovy auf die neue ID umziehen

- [x] 2.1 `authoring/scripts/classes/plugins/org/rd/plugin/crafterwf/` mit `git mv` nach `authoring/scripts/classes/plugins/de/xima/craftercms/plugin/crafterwf/` verschieben und `package` und `import` auf `plugins.de.xima.craftercms.plugin.crafterwf` umstellen, geprüft mit `./gradlew compileGroovy`
- [x] 2.2 REST-Scripts mit `git mv` von `authoring/scripts/rest/plugins/org/rd/plugin/crafterwf/crafterwf/` nach `authoring/scripts/rest/plugins/de/xima/craftercms/plugin/crafterwf/` verschieben, ohne das doppelte Segment, und ihre Imports umstellen, geprüft durch eine Suche nach `org.rd` und `org/rd` in `authoring/scripts/` ohne Treffer
- [x] 2.3 Deep-Links auf die Preview-Link-App in `WorkflowPackageService` auf den neuen Bundle-Pfad umstellen, geprüft mit der zugehörigen Unit-Spec, falls vorhanden, sonst über die Suche aus 2.2
- [x] 2.4 Lifecycle-Bridge in `authoring/default-site/` auf den neuen Klassennamen umstellen, geprüft durch die Suche nach `org.rd` in `authoring/default-site/` ohne Treffer
- [x] 2.5 Unit-Specs unter `test/unit/` und Integrations-Specs unter `test/integration/` samt Basis-URL in den Fixtures mit `git mv` in den neuen Package-Pfad verschieben und umstellen, geprüft mit `./gradlew test`
- [x] 2.6 Kommentar mit dem Beispielpfad in `update.sh` und Pfade in `build.gradle`, falls vorhanden, auf die neue ID umstellen
- [x] 2.7 `docs/API_CONTRACT.md` und alle übrigen Dateien unter `docs/`, die Package-Pfade oder REST-URLs nennen, auf die neue ID und die URLs ohne doppeltes Segment umstellen

## 3. Frontend auf die neue ID umziehen

- [x] 3.1 `PLUGIN_SERVICE_BASE` in `api/pluginApi.ts` auf `/studio/api/2/plugin/script/plugins/de/xima/craftercms/plugin/crafterwf` setzen und die Vitest-Fälle, die URLs prüfen, anpassen, geprüft mit `npm test`
- [x] 3.2 Widget-IDs in `consts.ts`, `index.tsx` und allen weiteren Stellen auf das Präfix `de.xima.craftercms.plugin.crafterwf.` umstellen, geprüft mit `npm run typecheck`
- [x] 3.3 Message-IDs in allen `defineMessages` und die Schlüssel in `de.json` auf das neue Präfix umstellen, geprüft mit dem Übersetzungstest unter `src/test/` ohne fehlende oder verwaiste Schlüssel
- [x] 3.4 `bundleDir` in `vite.config.ts` auf `../authoring/static-assets/plugins/de/xima/craftercms/plugin/crafterwf/apps/crafterwf` setzen, den alten Bundle-Ordner mit `git rm` entfernen und mit `npm run build` prüfen, dass die drei Bundle-Dateien nur im neuen Ordner entstehen
- [x] 3.5 Suche nach `org.rd` und `org/rd` unter `src/` ohne Treffer
- [x] 3.6 `docs/I18N.md` und weitere Dateien unter `docs/`, die Widget- oder Message-IDs nennen, auf das neue Präfix umstellen

## 4. Descriptor

- [x] 4.1 In `craftercms-plugin.yaml` `id` auf `de.xima.craftercms.plugin.crafterwf`, `name` auf „Crafter Workflow“, `tags` auf `workflow` und `approval` und `description` auf den gestaltbaren mehrstufigen Freigabeprozess setzen
- [x] 4.2 `developer.company` auf XIMA MEDIA GmbH mit XIMA-URL und ohne E-Mail setzen, `website` und `documentation` auf `github.com/xima-media/craftercms-plugin-studio-workflow`, `media` und `build` entfernen
- [x] 4.3 Im `installation:`-Block alle `plugin`-IDs, `elementXpath` und Widget-IDs auf die neue ID umstellen, geprüft durch die Suche nach `org.rd` im Descriptor ohne Treffer
- [x] 4.4 `CLAUDE.md` des Plugins auf die neue ID, die neuen Pfade und den Namen „Crafter Workflow“ umstellen, dazu die Abschnitte von `docs/` (etwa `ARCHITECTURE_DIAGRAM.md`), die Descriptor oder Installation beschreiben

## 5. Lizenz und README

- [x] 5.1 In `LICENSE` unter der bestehenden Copyright-Zeile `Copyright (c) 2026 XIMA MEDIA GmbH` ergänzen, Lizenztext und alte Zeile bleiben unverändert
- [x] 5.2 Anwender-Beschreibung und Screenshots der heutigen `README.md` in `docs/README.md` übernehmen, soweit sie dort noch fehlen, ohne Inhalte zu verdoppeln
- [x] 5.3 `README.md` nach dem Vorbild des Plugin-Starters neu schreiben: Voraussetzungen und `.env`, Build-Ziele, Aufbau, Installationsanleitung mit Datenbank-Grant, Plugin-Installation, Lifecycle-Dateien, Schema und Update per `update.sh`
- [x] 5.4 Verweise auf die Confluence-Seite `https://xima.atlassian.net/wiki/spaces/CrafterCMS/pages/2339438602/Workflow` und das Jira-Epic `https://xima.atlassian.net/browse/CRAFTERCMS-220` aufnehmen
- [x] 5.5 Credits-Abschnitt am Dateiende mit Russ Danner und Link auf `https://github.com/russdanner/plugin-studio-workflow` ergänzen
- [x] 5.6 `docs/README.md` verweist für die Installation auf die README, ohne die Schritte zu verdoppeln

## 6. Installation umstellen

- [x] 6.1 Plugin mit der alten ID in der lokalen Site deinstallieren und prüfen, dass unter `config/studio` keine Dateien unter `plugins/org/rd/plugin/crafterwf/` und in `ui.xml` keine Widgets mit `org.rd.plugin.crafterwf` übrig sind, Reste entfernen
- [x] 6.2 Plugin mit der neuen ID installieren und prüfen, dass `ui.xml` die Widgets mit dem neuen Präfix enthält
- [x] 6.3 `CommonLifecycleApi.groovy` in `authoring/default-site/` auf die Container-Version umstellen, sodass Bridge und `CommonLifecycleApi` im Plugin den Stand für das neue Authoring-Image bilden. Das Einspielen ins Image übernimmt der Entwickler

## 7. Verifikation

- [x] 7.1 Prüfungen ohne Crafter nach „Änderung prüfen“ in `CLAUDE.md`: Typecheck, Vitest und `./gradlew test`
- [x] 7.2 Bundles bauen und Update ausführen nach „Frontend-Build“ und „Änderung ins laufende Crafter bringen“ in `CLAUDE.md`
- [x] 7.3 Schema-Status unter der neuen URL abfragen und alle Integrations-Specs nach „Änderung prüfen“ laufen lassen
- [x] 7.4 Abschließende Suche nach `org.rd`, `org/rd` und `rd.plugin` über das Plugin ohne `build/`, `node_modules/`, `analyse/` und archivierte OpenSpec-Changes ohne Treffer
