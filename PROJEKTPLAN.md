# Projektplan für den Script-Editor

Der Editor soll die Startansicht der Browser-App werden. Spielleitende können ein Script neu anlegen oder als JSON importieren, seine Besetzung bearbeiten und später im selben Browser weiterarbeiten. „Export“ → „PDF als Datei“ lädt das deutsche A4-Charakterblatt für die aktuelle Besetzung direkt herunter.

## Bedienung und Komponenten

| Komponente | Aufgabe |
| --- | --- |
| `ScriptEditor` | Verbindet die Bibliothek mit dem Editor und verwaltet die aktive Script-ID und die Sichtbarkeit des Rollenkatalogs. Standardmäßig ist der Katalog geöffnet, sobald er neben die Besetzung passt. Auf schmalen Ansichten öffnet er sich über die Plus-Buttons. Nach manuellem Öffnen oder Schließen ändert ein Wechsel der Fensterbreite die Sichtbarkeit nicht. |
| `ScriptToolbar` | Zeigt den aktiven Scriptnamen als Dropdown und bietet „Neues Script“, „Script löschen“, „Export“ und „Import“. Alle drei Dropdowns öffnen sich beim Überfahren mit der Maus und schließen sich beim Verlassen. Sie lassen sich auch per Klick, Touch und Tastatur bedienen. |
| `CharacterCatalog` | Zeigt links den deutschen Rollenkatalog aus `lookupMap`, mit Filtern für Rollentyp und Edition sowie einer Suche nach Name und Fähigkeit. Ein Klick fügt die Rolle sofort hinzu, ein weiterer entfernt sie. Bereits enthaltene Rollen sind gekennzeichnet. |
| `ScriptRoster` | Zeigt in der Mitte Name, Autor und Besetzung. Ein Plus unter jeder Kategorie öffnet den linken Katalog mit passendem Rollentyp. Ein erneuter Klick schließt ihn. Getrennte Rollengruppen zeigen Istmenge, Zielmenge und Abweichung. Ein Klick auf einen Eintrag in der Mitte entfernt diese Rolle. Der zugängliche Buttonname nennt die Aktion, etwa „Imp entfernen“. |
| `ScriptExport` | Lädt den aktiven Entwurf als JSON-Datei oder als A4-Charakterblatt (`CharacterSheet`) herunter oder kopiert das JSON in die Zwischenablage. |
| `ScriptImport` | Prüft JSON aus einer Datei oder der Zwischenablage und öffnet es als eigenen Entwurf. |

## Daten und Export

Jeder Entwurf enthält eine stabile lokale ID, Scriptname, Autor und die nach Kategorie und innerhalb jeder Kategorie alphabetisch nach deutschem Rollennamen sortierte Liste der Rollen-IDs. Dieselbe Reihenfolge gilt für die Script-JSON-Dateien. Dadurch lassen sich auch gleichnamige Scripts getrennt bearbeiten. Die Bibliothek speichert die Entwürfe, eine Formatversion und die zuletzt aktive Script-ID in `localStorage`.

Für Dateien und Zwischenablage verwenden JSON-Import und JSON-Export dasselbe Scriptformat. Die manuelle Druckreihenfolge gilt nur für das PDF. Das erste Arrayelement enthält `id: "_meta"`, `name` und `author`. Danach folgen die Rollen-IDs als Strings. Beim Import wird der ältere Bezeichner `pit-hag` als `pithag` übernommen. Für das PDF berechnet [mapToScript](src/lookupMap.ts) aus diesem Format die Rollengruppen, beide Nachtfolgen und die aktiven Djinn-Regeln.

## Tickets in Umsetzungsreihenfolge

**Alle geplanten Tickets sind umgesetzt.**

### Umgesetzte Tickets

| Priorität | Status | Ticket | Abnahmekriterien |
| --- | --- | --- | --- |
| Mittel | Umgesetzt | 13. Mobile Darstellung von Header und Rollenkatalog prüfen | Auf schmalen Bildschirmen sind die Position und der Umbruch der Header-Buttons im Hoch- und Querformat geprüft. Alle Aktionen und Dropdowns sind per Touch erreichbar, ohne Überlappungen, abgeschnittene Menüs oder horizontales Scrollen. Der Rollenkatalog lässt sich mobil öffnen und schließen. Suche, Filter und die gesamte Rollenliste bleiben auch bei geringer Bildschirmhöhe erreichbar. Auf breiten Bildschirmen kann der Katalog beim Bearbeiten und Scrollen neben der Besetzung offen bleiben. Solange der Header ganz oder teilweise sichtbar ist, reicht der Katalog höchstens vom sichtbaren unteren Rand des Headers bis zum unteren Rand des Browserfensters. Erst wenn der Header vollständig aus dem sichtbaren Bereich gescrollt ist, kann der Katalog die volle Fensterhöhe nutzen. Den Übergang in beide Scrollrichtungen mit offenem Katalog prüfen. |
| Mittel | Umgesetzt | 8. Gespeicherte Scripts löschen | „Script löschen“ fragt unter Angabe des Scriptnamens nach einer Bestätigung. „Abbrechen“ lässt die Bibliothek und die Auswahl unverändert. Nach Bestätigung entfernt die App nur das aktive Script anhand seiner ID. Gleichnamige Scripts bleiben erhalten. Der Editor öffnet ein verbleibendes Script oder nach dem Löschen des letzten Scripts einen neuen Entwurf auf Basis von Trouble Brewing. Nach dem Neuladen bleibt das gelöschte Script entfernt und die neue Auswahl aktiv. Bei einem Speicherfehler bleibt das Script erhalten und eine Meldung erklärt den Fehler. |
| Hoch | Umgesetzt | 7. Gesamtablauf abnehmen | Ein Projekt-Script über „Import“ → „JSON aus Datei“ öffnen, eine Rolle ändern, die Seite neu laden und über „Export“ → „PDF als Datei“ herunterladen. Im A4-Blatt Namen und Fähigkeiten, beide Nachtfolgen, Seitenumbrüche, Icons und Umlaute prüfen. JSON über Datei und Zwischenablage jeweils exportieren und wieder importieren. Beide Kopien enthalten Name, Autor und aktuelle Besetzung. Beide Dropdowns lassen sich per Tastatur bedienen. Jest und Produktionsbuild laufen erfolgreich durch. |
| Mittel | Umgesetzt | 10. Nummerierung aus der Script-Auswahl entfernen | Die Script-Auswahl hat dieselbe Gestaltung wie Import und Export. Sie zeigt ohne zusätzliche Beschriftung nur den Scriptnamen oder „Ohne Namen“. Zahlen im Scriptnamen bleiben erhalten. Gleichnamige Entwürfe bleiben über ihre lokalen IDs getrennt auswählbar. |
| Hoch | Umgesetzt | 12. Import-Button durch Dropdown ersetzen | „Import“ bietet in dieser Reihenfolge „JSON aus Datei“ und „JSON aus der Zwischenablage“. Die erste Option öffnet die bestehende Dateiauswahl. Beide Wege verwenden die Prüfung aus Ticket 5 und öffnen gültiges JSON als eigenes gespeichertes Script. Bei leerer Zwischenablage, verweigertem Zugriff oder ungültigen Daten erklärt eine Meldung den Grund. Fehler und Abbruch lassen den aktiven Entwurf und die Bibliothek unverändert. |
| Hoch | Umgesetzt | 11. Export-Button durch Dropdown ersetzen | „Export“ bietet in dieser Reihenfolge „JSON als Datei“, „PDF als Datei“ und „JSON in die Zwischenablage“. Beide Downloads verwenden den Scriptnamen und die passende Endung `.json` oder `.pdf`. Der direkte PDF-Download behält die Druckreihenfolge bei. Beide JSON-Optionen liefern denselben importierbaren Inhalt des aktuellen Entwurfs. Kopieren meldet Erfolg oder einen fehlgeschlagenen Zugriff. Der Editor bleibt geöffnet. |
| Hoch | Umgesetzt | 5. JSON-Datei importieren | Eine gültige Projektdatei wird als eigenes Script geöffnet und gespeichert. Bei ungültigem JSON, falscher Struktur oder unbekannten Rollen nennt die Meldung den Grund. Der bisherige Entwurf bleibt bei einem fehlgeschlagenen Import erhalten. |
| Höchste | Umgesetzt | 9. PDF-Vorschau durch direkten Download ersetzen | Ein Klick auf „PDF herunterladen“ startet den Download des aktuellen A4-Charakterblatts ohne Vorschau oder neuen Tab. Der vorgeschlagene Dateiname leitet sich vom Scriptnamen ab und endet auf `.pdf`. Der aktive Entwurf bleibt im Editor geöffnet. Nach einer Änderung enthält der nächste Download die aktualisierte Besetzung und Rollenreihenfolge. |
| Höchste | Umgesetzt | 6. PDF-Erzeugung für den Download absichern | Der Export verwendet die zuletzt bearbeitete Besetzung. Mit `fanggu` und `scarletwoman` enthält das PDF ihre Djinn-Regel. Wird eine der Rollen entfernt, entfällt die Regel beim nächsten Export. |
| Hoch | Umgesetzt | 1. Script-Entwurf und PDF-Daten | Das heutige Standard-Script `No Dashii or not to be.json` lässt sich in einen Entwurf und zurück überführen. Die Reihenfolge der Rollen bleibt erhalten. `mapToScript` liefert dieselben PDF-Daten wie beim direkten Einlesen. Ein Test deckt den Alias `pit-hag` ab. |
| Hoch | Umgesetzt | 2. Script erstellen und bearbeiten | Ein neues Script übernimmt Name, Autor und Rollen aus Trouble Brewing. Name und Autor sind editierbar. Das Plus jeder Kategorie schaltet den Katalog um. Jeder Klick auf eine Rolle dort wechselt ihre Zugehörigkeit. Die Zielmengen sind 13 Dorfbewohner, 4 Aussenseiter, 4 Handlanger und 4 Monster. Reisende werden separat gezählt. Ein Klick auf die Rolle in der Mitte entfernt sie. Beide Aktionen funktionieren per Tastatur, mit Reisenden und mit Rollen ohne Icon. |
| Mittel | Umgesetzt | 3. Rollen per Drag-and-drop im PDF anordnen | In der Besetzung lässt sich eine Rolle innerhalb ihrer Kategorie vor oder hinter eine andere ziehen. Nach dem Ablegen zeigt der Editor die neue Reihenfolge. Das A4-Charakterblatt übernimmt sie: Wird etwa der Koch vor den Bibliothekar gezogen, erscheint er im PDF vor ihm. Die Script-JSON bleibt alphabetisch sortiert, beide Nachtfolgen folgen weiterhin den Nachträngen. |
| Hoch | Umgesetzt | 4. Lokale Script-Bibliothek | Änderungen werden automatisch gespeichert. Zwei gleichnamige Scripts lassen sich unabhängig bearbeiten. Nach dem Neuladen erscheint das zuletzt aktive Script samt Änderungen. Bei einem Speicherfehler bleibt der Entwurf im Editor erhalten und eine Meldung erklärt den Fehler. |

### Abnahme von Ticket 7

- Im Chrome-Produktionsbuild „No Dashii or not to be?“ von Genron als Datei importiert, den Koch entfernt und die Seite neu geladen. Der Entwurf blieb mit 21 Rollen aktiv.
- Das heruntergeladene Charakterblatt hatte zwei A4-Seiten. Rollennamen, Fähigkeiten, Icons, Umlaute und Seitenumbrüche wurden visuell geprüft. Beide Nachtfolgen entsprachen den Projektdaten. Die Djinn-Regel für Marionette und Beschwörer war enthalten.
- JSON über Datei und Zwischenablage exportiert und wieder importiert. Beide neuen Entwürfe enthielten denselben Namen, Autor und dieselbe Besetzung. Script-Auswahl, Import und Export waren mit Tab und Enter bedienbar.
- Jest meldete 39 bestandene Tests. Der Produktionsbuild war erfolgreich.

### Abnahme von Ticket 13

- Im Chrome-Produktionsbuild mit emuliertem Touch bei 320 × 568, 844 × 390 und 667 × 220 CSS-Pixeln geprüft. Die Header-Buttons überlappten sich nicht. Die drei Dropdowns blieben beim Öffnen vollständig im Fenster, auch mit einem langen Scriptnamen. Die Seite ließ sich nicht horizontal scrollen.
- Den Rollenkatalog geöffnet, einen Editionsfilter geändert und per Suche eine Rolle hinzugefügt. Bei allen drei Fenstergrößen ließ sich der Katalog per Wischgeste scrollen. Die letzte Rolle und der Schließen-Button waren erreichbar.
- Bei 1280 × 720 CSS-Pixeln blieb der geöffnete Katalog beim Scrollen neben der Besetzung. Seine Oberkante folgte in beiden Scrollrichtungen dem sichtbaren unteren Rand des Headers. Bei vollständig ausgeblendetem Header nutzte der Katalog die volle Fensterhöhe.
- Alle 44 Jest-Tests und der Produktionsbuild waren erfolgreich.
