# Tasks

## 1. Hilfetext der Schema-Installation

- [x] 1.1 In `WorkflowAdminService.schemaInstallFailure` den Text von `remedialAction` für verweigerten Zugriff so ersetzen, wie in `design.md` beschrieben: Datenbankzugriff nicht eingerichtet, Installationsdokumentation konsultieren, ohne Datei, Skript oder Pfad. `./gradlew compileGroovy` läuft fehlerfrei

## 2. Dateien entfernen

- [x] 2.1 Den Ordner `scripts/` vollständig löschen, auch `scripts/lib/` und `scripts/.studio-token.example`, und den Eintrag `scripts/.studio-token` aus der `.gitignore` entfernen. `ls scripts` findet nichts mehr
- [x] 2.2 Den Zweig `authoring/config/` vollständig löschen. `ls authoring` zeigt nur noch `default-site`, `scripts` und `static-assets`
- [x] 2.3 Den Ordner `authoring/scripts/sql/` löschen. `grep -rn "\.sql" authoring/scripts/classes` findet keinen Dateizugriff, `./gradlew compileGroovy` und `./gradlew test` laufen fehlerfrei
- [x] 2.4 Im Doc-Kommentar von `authoring/default-site/scripts/libs/CommonLifecycleApi.groovy` den Verweis auf `scripts/install-plugin.sh` durch den Hinweis ersetzen, dass die Datei von Hand nach Studios `default-site/scripts/libs/` kopiert wird und Authoring danach neu startet. `@author` und `@since` wie in `design.md` beschrieben ergänzen

## 3. Docs und Projektdateien

- [x] 3.1 In `docs/DATABASE_SCHEMA.md` den Skriptaufruf im Abschnitt „Database privileges“ durch das Grant-SQL ersetzen, wie in `design.md` beschrieben
- [x] 3.2 In `docs/GROOVY_SANDBOX.md` den Abschnitt zur Site-Whitelist und den Abschnitt „Redeploy“ anpassen, wie in `design.md` beschrieben
- [x] 3.3 In `docs/WORKFLOW_DEFINITIONS.md` den Absatz zur mitgelieferten Beispieldefinition durch den Hinweis auf „New Workflow“ und `defaultSteps()` ersetzen und die Runtime-Verdrahtung ohne `install-plugin.sh` beschreiben, wie in `design.md` beschrieben
- [x] 3.4 Im Abschnitt „Installation“ des `README.md` den Aufruf von `install-plugin.sh` entfernen und im Schritt zum Grant auf `docs/DATABASE_SCHEMA.md` verweisen statt auf `grant-workflow-schema.sh`
- [x] 3.5 In der Plugin-`CLAUDE.md` die Zeile „SQL-Migrationen“, die Tabelle der Installationsvorlagen und den Abschnitt „Änderung ins laufende Crafter bringen“ anpassen, wie in `design.md` beschrieben
- [x] 3.6 Der `grep` aus `design.md` (Risiko „Verwaiste Verweise“) findet über das Plugin ohne `openspec/changes/archive/`, `node_modules/` und den Build-Output keinen Treffer mehr
- [x] 3.7 In `docs/GROOVY_SANDBOX.md` den Abschnitt „Redeploy“ streichen und im `README.md` den Abschnitt „Development“ so kürzen, wie in `design.md` beschrieben. `grep -rn "update\.sh" README.md docs` findet nichts mehr

## 4. Verifikation

- [x] 4.1 Typecheck und Unit-Tests laut Abschnitt „Frontend-Build“ der `CLAUDE.md` sowie `./gradlew test` laut Abschnitt „Groovy-Build“ laufen fehlerfrei
- [x] 4.2 `update.sh` läuft laut Abschnitt „Änderung ins laufende Crafter bringen“ der `CLAUDE.md` fehlerfrei durch
- [x] 4.3 Laut Abschnitt „Änderung prüfen“ der `CLAUDE.md`: der Schema-Status meldet `installed: true`, `./gradlew integrationTest` ist grün und die Logs zeigen keine Exception
