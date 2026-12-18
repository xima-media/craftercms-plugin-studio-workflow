# notifications Specification

## Purpose

Legt fest, wie Benachrichtigungen im Plugin entstehen und dass jeder Benutzer nur seine eigenen sieht und bearbeitet.

## Requirements

### Requirement: Benachrichtigungen nur aus fachlichen Ereignissen
Eine Benachrichtigung SHALL nur als Folge eines fachlichen Ereignisses im Plugin entstehen, heute einer Erwähnung in einem Kommentar.

#### Scenario: Erwähnung
- **WHEN** ein Benutzer in einem Kommentar am Paket einen anderen Benutzer über dessen User-ID erwähnt
- **THEN** erhält der Erwähnte eine Benachrichtigung mit dem Paket als Ziel

### Requirement: Eigene Benachrichtigungen
Liste, Zähler, Gelesen-Status, Erledigt-Status, Archiv und Einstellungen der Benachrichtigungen SHALL sich immer auf den angemeldeten Benutzer beziehen. Ein Benutzer MUST die Benachrichtigungen eines anderen weder sehen noch verändern können.

#### Scenario: Erwähnter Redakteur
- **WHEN** ein Redakteur ohne globale Rechte erwähnt wurde und seine Benachrichtigungen abruft
- **THEN** enthält seine Liste die Benachrichtigung, und sein Zähler ungelesener Benachrichtigungen ist um eins gestiegen

#### Scenario: Benachrichtigung eines anderen
- **WHEN** der erwähnende Benutzer seine eigenen Benachrichtigungen abruft
- **THEN** enthält seine Liste die Benachrichtigung des Erwähnten nicht
