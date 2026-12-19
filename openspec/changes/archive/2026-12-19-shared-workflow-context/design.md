## Context

Nach `studio-beans-by-constructor` und `step-action-outcome` bekommt jede Klasse ihre Abhängigkeiten über den
Konstruktor, `StudioBeans` holt Studios Beans einmal. `create(applicationContext)` prüft mit
`SchemaMigrator.requireReady()` und baut dann alles neu, `createForSchemaSetup` baut ohne Prüfung. Aufrufer sind die
REST-Scripts mit dem `applicationContext` aus dem Script-Binding und `WorkflowContentLifecycleBridge` mit Studios
`ApplicationContext`. Lädt Studio die Groovy-Klassen neu, etwa nach `update.sh`, entstehen neue Klassen mit leerem
statischem Zustand.

## Goals / Non-Goals

**Goals:**

- Die Fabrik entsteht einmal je geladener Klasse.

**Non-Goals:**

- Ein Container oder Framework für Abhängigkeiten.

## Decisions

**Statische Instanz.** Ein `private static volatile WorkflowContext shared`, gebaut beim ersten Aufruf in einem
`synchronized`-Block mit erneuter Prüfung. `create` holt die gemeinsame Instanz und ruft bei jedem Aufruf deren
`db.requireReady()`, das an `SchemaMigrator.requireReady()` delegiert, weil der Migrator zur Datenbank der Instanz
gehört. `createForSchemaSetup` liefert sie ohne Prüfung. Der Bau öffnet keine Verbindung zur Datenbank, er kann also
vor der Installation des Schemas laufen.

**Erster Aufrufer liefert die Beans.** Die Instanz entsteht aus dem `applicationContext` des ersten Aufrufers, Binding
oder `ApplicationContext`. `StudioBeans` liest aus beiden dieselben Singleton-Beans. Ein Kommentar an der statischen
Instanz nennt das.

**Zurücksetzen für Specs.** Eine statische Methode `resetShared()`, im Doc als Test-Hilfe benannt, verwirft die
Instanz. Produktivcode ruft sie nicht auf. Ohne `@PackageScope`, weil Groovy die Sichtbarkeit bei dynamischen Aufrufen
nicht durchsetzt und die Annotation nur ein weiteres Element für Studios Groovy-Sandbox wäre.

**Neuladen der Klassen.** REST-Scripts und die Lifecycle-Bridge laden `WorkflowContext` über die `GroovyScriptEngine`
der Site, die Bridge über deren `groovyClassLoader`. Der Reload-Endpoint, den `update.sh` aufruft, baut diese Engine neu
auf. Die neu geladene Klasse hat ein leeres statisches Feld, der nächste Aufruf baut die Instanz aus dem neuen Code.
Die alte Instanz bleibt an den alten Klassen und wird nicht mehr erreicht.

**Zustand pro Request.** Vor der Umstellung prüft die Umsetzung jede Klasse, die `WorkflowContext` baut, auf
veränderliche Felder und Werte pro Request, etwa einen gemerkten Benutzer. Findet sie welche, stoppt sie und meldet
sie, statt sie umzubauen.

## Risks / Trade-offs

- [Mit `studio.scripting.restrictBeans` sieht die Bridge Beans, die das Script-Binding sperren würde] → Die Bridge läuft
  bei Content-Events ohnehin mit Studios `ApplicationContext`, der Unterschied besteht heute schon. Mit der gemeinsamen
  Instanz gilt er nur für den Fall, dass die Bridge zuerst baut.
- [Ein Fehler beim Bau trifft alle Requests] → Der Bau wird nicht gemerkt, wenn er wirft, der nächste Aufruf versucht es
  erneut.
