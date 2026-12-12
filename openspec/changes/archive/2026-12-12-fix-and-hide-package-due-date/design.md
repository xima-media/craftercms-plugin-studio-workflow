# Design

## Context

Der Weg einer Fälligkeit heute:

1. Das `datetime-local`-Feld in `CardDetails.tsx` liefert die lokale Uhrzeit ohne Zeitzone, etwa `2026-12-20T10:30`.
2. `handleDueOnChange` in `BoardCard.tsx` reicht den Wert an `toApiDateTime` (`utils/dateTimeFormatting.ts`). Die Funktion ergänzt nur Sekunden und schickt `2026-12-20T10:30:00`, weiter ohne Zeitzone.
3. `RestParams.parseDateTime` hängt `Z` an und liest den Wert damit als UTC. Gespeichert wird 10:30 UTC.
4. Der Server liefert `dueOn` als `2026-12-20T10:30:00Z` aus (am laufenden System geprüft). `toDateTimeInputValue` und `formatDateTime` rechnen das über `new Date(...)` in lokale Zeit um und zeigen 11:30.

Lesen und Anzeigen sind also korrekt, falsch ist nur der Hinweg. Der Parser hat zwei weitere Fehler: Ein Wert mit Offset wie `+01:00` bekommt ebenfalls ein `Z` angehängt, scheitert am ISO-Versuch und fällt auf die Muster zurück. Die Muster `yyyy-MM-dd`, `yyyy-MM-dd'T'HH:mm`, `yyyy-MM-dd'T'HH:mm:ss` werden in dieser Reihenfolge mit `Date.parse` geprüft, das überzähligen Text ignoriert, sodass schon das erste greift und die Uhrzeit verloren geht. Außerdem lesen sie in der Zeitzone des Servers.

Sichtbar ist die Fälligkeit in der verdrahteten Oberfläche nur im Abschnitt „Due date" der Kartendetails. `CardDetails` rendert ihn nur, wenn `onDueOnChange` übergeben wird. Die übrigen Stellen mit Fälligkeit (Überfällig-Zähler in Page packages) gehören zu Widgets, die der Descriptor nicht mehr verdrahtet.

## Goals / Non-Goals

**Goals:**

- Die Fälligkeit wird zeitgetreu gespeichert, siehe Spec `package-due-date`.
- Das Ausblenden lässt sich mit einer Zeile rückgängig machen.

**Non-Goals:**

- Keine Korrektur bereits falsch gespeicherter Fälligkeiten. Die Abweichung ist je nach Zeitzone des Eingebenden unterschiedlich und lässt sich nachträglich nicht bestimmen.
- Keine Änderung an der Speicherung in MariaDB. Die Spalte `due_on` ist `DATETIME` ohne Zeitzone, JDBC schreibt in der Zeitzone der JVM, die im Container UTC ist.
- Kein Ausblenden in Widgets, die ohnehin nicht verdrahtet sind, und kein Entfernen der i18n-Texte.
- Die Audit-Meldung „Set package due date to …" formatiert den Wert weiter mit `Date.toString()` in der Zeitzone des Servers.

## Decisions

### Frontend sendet einen UTC-Zeitpunkt mit `Z`

`toApiDateTime` parst jeden Eingabewert über `new Date(...)` und gibt `toISOString()` zurück, also z. B. `2026-12-20T09:30:00.000Z`. Ein Wert `yyyy-MM-ddTHH:mm` wird dabei als lokale Zeit gelesen, das ist das Verhalten von `Date` für Datum mit Uhrzeit ohne Zone. Ein reines Datum `yyyy-MM-dd` liest `Date` dagegen als UTC-Mitternacht, deshalb wird es vorher zu `yyyy-MM-ddT00:00` ergänzt und damit als lokale Mitternacht behandelt. Ein Wert, der nicht parst, wird wie bisher getrimmt unverändert zurückgegeben, der Server lehnt ihn ab.

Weil auch der vom Server gelieferte Wert (`…Z`) durch dieselbe Funktion läuft, liefern Eingabe und gespeicherter Wert dieselbe Schreibweise. Der Vergleich `apiValue === currentApi` in `handleDueOnChange`, der unnötige Requests verhindert, funktioniert damit weiter.

Alternative: Den Offset des Browsers mitschicken (`+01:00`) statt in UTC umzurechnen. Verworfen, weil `toISOString()` ohne eigene Formatierung auskommt und der Server beides gleich behandelt.

### Server erkennt die Zeitzone, statt sie blind anzuhängen

`parseDateTime` hängt `Z` nur an, wenn der Wert eine Uhrzeit, aber keine Zonenangabe (`Z` oder `±hh:mm`) trägt, und parst dann mit `DatatypeConverter.parseDateTime`. Ein reines Datum wird zu `T00:00:00Z` ergänzt. Fehlen die Sekunden, werden sie vorher ergänzt, weil `DatatypeConverter` sie verlangt. Die Fallback-Muster mit `Date.parse` entfallen, sie decken nach dieser Normalisierung nichts mehr ab. Das Doc der Methode beschreibt danach die angenommenen Formate.

Alternative: Muster mit `java.time` (`OffsetDateTime`, `LocalDateTime`) prüfen. Möglich, aber `DatatypeConverter` ist bereits im Einsatz und in der Groovy-Sandbox freigegeben, eine neue Klasse bräuchte unter Umständen einen Whitelist-Eintrag.

### Datumsfilter des Audit-Logs nutzt denselben Parser

`audit/list.get.groovy` liest `from` und `to` über `RestParams.optionalDateTime`, `AuditLogService.parseDateFilter` entfällt. Der alte Parser hatte dieselben Fehler wie `parseDateTime` (blind angehängtes `Z`, `Date.parse`-Muster in Serverzeit, das gröbste Muster zuerst). Die Oberfläche sendet diese Filter heute nicht, betroffen sind nur API-Aufrufe. Die Fehlermeldung bei ungültigem Wert lautet damit `Invalid from format: …` statt `Invalid date filter: …`. Wie die DAO-Abfrage `to` begrenzt, bleibt unverändert.

Alternative: `parseDateFilter` behalten und intern an `RestParams` delegieren. Verworfen, weil die Methode dann nur noch weiterreicht und einzig von `audit/list` aufgerufen wird.

### Ausblenden über eine Konstante in `BoardCard.tsx`

`BoardCard.tsx` bekommt eine Modul-Konstante `SHOW_PACKAGE_DUE_DATE = false` mit einem Kommentar, der den Grund nennt. `CardDetails` erhält `dueOn`, `onDueOnChange` und `savingDueOn` nur, wenn sie `true` ist. `CardDetails` selbst, `handleDueOnChange` und der Zustand in `BoardCard` bleiben unverändert, deshalb gibt es keinen toten Code, den der Typecheck anmerken würde, und das Einblenden ist ein Wert.

Alternativen: Die Props einfach nicht mehr übergeben, das ließe `handleDueOnChange` unbenutzt zurück. Ein Schalter in der Konfiguration der Site oder im Descriptor, das wäre Aufwand für eine Funktion, die in Version 1.0.0 niemand einschalten soll.

### Reihenfolge mit Haltepunkt

Erst Reparatur samt Tests und Deployment, dann testet der Entwickler im Studio, erst danach wird ausgeblendet. So bleibt das Feld zum Prüfen der Reparatur in der Oberfläche, solange es gebraucht wird.

## Risks / Trade-offs

- [Unit-Tests laufen im Container in UTC, dort fällt eine fehlende Umrechnung nicht auf] → Der Test setzt `process.env.TZ` auf `Europe/Berlin`, bevor er ein `Date` erzeugt, und prüft einen Winter- und einen Sommerwert.
- [Läuft die JVM einer anderen Installation nicht in UTC, verschiebt JDBC den Wert beim Schreiben in `DATETIME`] → Außerhalb dieses Changes. Lesen und Schreiben nutzen dieselbe JVM-Zeitzone, der Zeitpunkt bleibt dadurch konsistent, solange sie sich nicht ändert.
- [Andere Clients, die bisher zonenlose Werte in Serverzeit erwartet haben] → Die Muster wurden praktisch nie erreicht, weil der ISO-Versuch zonenlose Werte mit Sekunden schon als UTC las. Das Verhalten wird nur vereinheitlicht.

## Migration Plan

Kein Schema-Update. Ausgerollt wird über den normalen Weg aus Build und `update.sh`. Rückgängig machen lässt sich das Ausblenden durch `SHOW_PACKAGE_DUE_DATE = true` und erneuten Build.
