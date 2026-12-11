# Proposal

## Why

Der Package Builder, also das Dashlet „Meine unveröffentlichten Inhalte" samt seiner Konfiguration im Workflow-Editor, wird nach dem neuen Konzept nicht gebraucht. Content Event Listener bringen jeden Inhalt in einen Bearbeitungsschritt und erreichen damit dieselbe Funktion. Außerdem liest er über `StudioItemDao` direkt die Tabellen `item` und `site` der Studio-Datenbank. Das Konzept erlaubt nur öffentlich kommunizierte Schnittstellen und Services.

## What Changes

- Das Dashlet `myUnpublishedWorkDashlet` wird vollständig entfernt. Seine Verdrahtung im Descriptor hat bereits der Change `hide-widgets` entfernt.
- Der Abschnitt „Package builder" im Workflow-Editor entfällt. Das Feld `packageBuilder` der Workflow-Definition entfällt.
- Backend: `PackageBuilderService`, `PackageBuilderJson`, `StudioItemDao`, `AssetCategory`, die REST-Endpunkte `package-builder/*` und die nur dafür genutzten Transaktionsvarianten in den DAOs.
- Testsuiten, Unit-Tests, Übersetzungskatalog und Docs werden bereinigt.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Es gibt noch keine Specs, deshalb setzt der Change `skip_specs: true`.

## Impact

- Datenbank: keine eigene Tabelle. Der Index aus V016 auf `site_id` und `content_path` bleibt, weil `findPackagesByContentPath` und `deleteContentRefsByPath` ihn nutzen. Nur seine Beschreibung in `V016__content_ref_path_index.sql`, `SchemaMigrator` und `docs/DATABASE_SCHEMA.md` nennt nicht mehr das Dashlet als Zweck.
- Nicht betroffen sind die Reiter „Unpublished work" in `ContentSearchAttachDialog` und `RecycleBinSelectDialog` sowie `utils/contentAttachFeeds.ts`. Sie nutzen Studios eigenes `fetchUnpublished` und haben mit dem Package Builder nichts zu tun.
