# Proposal

## Why

Ziel ist eine Version 1.0.0, die unsere Vorstellung von der Usability des Plugins umsetzt. Mehrere Widgets lenken dabei vom Kernkonzept ab. Weil einige davon in einer späteren Version wieder ins Plugin kommen können, werden sie vorerst nur nicht mehr verdrahtet, statt sie zu entfernen. Funktionen wie die Inhaltskommentare können später auch in ein anderes Plugin wandern, falls sich zeigt, dass sie nicht zum Workflow gehören.

## What Changes

Aus dem `installation:`-Block von `craftercms-plugin.yaml` werden diese Einträge entfernt, bei einer Installation werden die Widgets damit nicht mehr verdrahtet:

- Inhaltskommentare: `org.rd.plugin.crafterwf.contentCommentsToolbarButton` (Vorschau-Toolbar) und `org.rd.plugin.crafterwf.contentCommentsPanel` (`/siteUi`)
- Benachrichtigungen: `org.rd.plugin.crafterwf.notificationsToolbarButton` (Vorschau-Toolbar) und `org.rd.plugin.crafterwf.notificationsPanel` (`/siteUi`)
- Aufgaben: `org.rd.plugin.crafterwf.tasksToolbarButton` (Vorschau-Toolbar) und `org.rd.plugin.crafterwf.tasksPanel` (`/siteUi`)
- Papierkorb: `org.rd.plugin.crafterwf.recycleBinToolbarButton` (Vorschau-Toolbar) und `org.rd.plugin.crafterwf.recycleBinDialog` (`/siteUi`)
- Page packages: `org.rd.plugin.crafterwf.activeWorkflowsToolbarButton` (Vorschau-Toolbar)
- Kalender: `org.rd.plugin.crafterwf.calendarToolbarButton` (Vorschau-Toolbar) und `org.rd.plugin.crafterwf.calendarDialog` (`/siteUi`)
- Package Builder: `org.rd.plugin.crafterwf.myUnpublishedWorkDashlet` (Studio-Dashboard)

Der Code bleibt vollständig liegen, auch die Registrierungen in `index.tsx`, damit sich jedes Widget durch einen Eintrag im Descriptor wieder einbinden lässt. Kalender und Package Builder werden in eigenen Changes anschließend ganz entfernt. Sie hier mit auszublenden, hält die Oberfläche schon vorher frei. Welche Widgets der Descriptor verdrahtet, zeigt allein die Widget-Tabelle in `docs/FUNCTIONAL_SPEC.md`.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

Keine. Es gibt noch keine Specs, deshalb setzt der Change `skip_specs: true`.

## Impact

- Nur `craftercms-plugin.yaml`, `docs/FUNCTIONAL_SPEC.md` und die Einleitung der Plugin-`CLAUDE.md` ändern sich, kein Code.
- Paketkommentare samt Erwähnungen bleiben in den Kartendetails des Boards erreichbar.
- Der spätere Rückbau der Aufgaben bleibt davon unberührt. Bis dahin sind sie nur noch über den Abschnitt in den Kartendetails eines Pakets erreichbar.
- Das Backend erzeugt Benachrichtigungen weiter, sie sind nur in der Oberfläche nicht mehr sichtbar.
- Die REST-Endpunkte der sieben Funktionen bleiben aufrufbar.
- Die Änderung am `installation:`-Block wirkt erst, wenn das Plugin über den Extended Plugin Manager deinstalliert und neu installiert wird, `update.sh` reicht dafür nicht.
