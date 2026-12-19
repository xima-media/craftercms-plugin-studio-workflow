## ADDED Requirements

### Requirement: Kette von Schritt-Aktionen bricht bei Kreislauf ab
Führt eine Schritt-Aktion ein Paket zu ihrem Erfolgsschritt und hat dieser wieder eine Aktion, SHALL das Plugin die Aktionen nacheinander ausführen. Betritt das Paket innerhalb einer solchen Kette denselben Schritt zum dritten Mal, MUST das Plugin die Kette abbrechen, ohne die Aktion dieses Schritts auszuführen. Das Paket MUST danach auf dem Schritt stehen, von dem es zuletzt kam, und der Benutzer erhält die Fehlermeldung der Schritt-Aktion.

#### Scenario: Zwei Schritte verweisen aufeinander
- **GIVEN** Schritt A und Schritt B veröffentlichen, der Erfolgsschritt von A ist B und der von B ist A
- **WHEN** ein Benutzer ein Paket auf A verschiebt
- **THEN** laufen die Aktionen von A, B, A und B nacheinander
- **AND** beim dritten Betreten von A bricht die Kette ab, ohne die Aktion von A auszuführen
- **AND** das Paket steht auf B und der Benutzer erhält eine Fehlermeldung der Schritt-Aktion

#### Scenario: Ein Schritt wird zweimal betreten
- **GIVEN** eine Kette, in der ein Paket einen Schritt zweimal betritt und danach auf einem Schritt ohne Aktion endet
- **WHEN** ein Benutzer das Paket auf den ersten Schritt der Kette verschiebt
- **THEN** laufen alle Aktionen der Kette und das Paket steht auf dem letzten Schritt
