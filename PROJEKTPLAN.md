# Projektplan für den Script-Editor

Der Editor soll die Startansicht der Browser-App werden. Spielleitende können ein Script neu anlegen oder als JSON importieren, seine Besetzung bearbeiten und später im selben Browser weiterarbeiten. „PDF herunterladen“ lädt das deutsche A4-Charakterblatt für die aktuelle Besetzung direkt herunter.

## Bedienung und Komponenten

| Komponente | Aufgabe |
| --- | --- |
| `ScriptEditor` | Verbindet die Bibliothek mit dem Editor und verwaltet die aktive Script-ID und die Sichtbarkeit des Rollenkatalogs. |
| `ScriptToolbar` | Bietet die Auswahl gespeicherter Scripts sowie „Neues Script“, „Script löschen“, „JSON importieren“ und „PDF herunterladen“. |
| `CharacterCatalog` | Zeigt links den deutschen Rollenkatalog aus `lookupMap`, mit Filtern für Rollentyp und Edition sowie einer Suche nach Name und Fähigkeit. Ein Klick fügt die Rolle sofort hinzu, ein weiterer entfernt sie. Bereits enthaltene Rollen sind gekennzeichnet. |
| `ScriptRoster` | Zeigt in der Mitte Name, Autor und Besetzung. Ein Plus unter jeder Kategorie öffnet den linken Katalog mit passendem Rollentyp. Ein erneuter Klick schließt ihn. Getrennte Rollengruppen zeigen Istmenge, Zielmenge und Abweichung. Ein Klick auf einen Eintrag in der Mitte entfernt diese Rolle. Der zugängliche Buttonname nennt die Aktion, etwa „Imp entfernen“. |
| `ScriptExport` | Erzeugt aus dem aktuellen Entwurf das `CharacterSheet` als PDF und startet den Download. Der Editor bleibt geöffnet. |

## Daten und Export

Jeder Entwurf enthält eine stabile lokale ID, Scriptname, Autor und die nach Kategorie und innerhalb jeder Kategorie alphabetisch nach deutschem Rollennamen sortierte Liste der Rollen-IDs. Dieselbe Reihenfolge gilt für die Script-JSON-Dateien. Dadurch lassen sich auch gleichnamige Scripts getrennt bearbeiten. Die Bibliothek speichert die Entwürfe, eine Formatversion und die zuletzt aktive Script-ID in `localStorage`.

Import und Export verwenden das vorhandene Scriptformat. Das erste Arrayelement enthält `id: "_meta"`, `name` und `author`. Danach folgen die Rollen-IDs als Strings. Beim Import wird der ältere Bezeichner `pit-hag` als `pithag` übernommen. Für das PDF berechnet [mapToScript](src/lookupMap.ts) aus diesem Format die Rollengruppen, beide Nachtfolgen und die aktiven Djinn-Regeln.

## Tickets in Umsetzungsreihenfolge

**Als Nächstes folgt Ticket 6, direkt danach Ticket 9.** Die Vorschau erzeugt das Charakterblatt bereits aus dem aktiven Entwurf. Auf dieser Grundlage lässt sich der direkte Download für neue und gespeicherte Scripts schon vor dem JSON-Import bereitstellen.

**Höchste Priorität** hat der PDF-Download. **Hohe Priorität** haben der JSON-Import und die anschließende Abnahme des vollständigen Ablaufs. Das Löschen gespeicherter Scripts folgt mit **mittlerer Priorität**, da es für diesen Ablauf keine Voraussetzung ist.

### Offene Tickets

| Priorität | Status | Ticket | Abnahmekriterien |
| --- | --- | --- | --- |
| Höchste | Offen | 6. PDF-Erzeugung für den Download absichern | Der Export verwendet die zuletzt bearbeitete Besetzung. Mit `fanggu` und `scarletwoman` enthält das PDF ihre Djinn-Regel. Wird eine der Rollen entfernt, entfällt die Regel beim nächsten Export. |
| Höchste | Offen | 9. PDF-Vorschau durch direkten Download ersetzen | Ein Klick auf „PDF herunterladen“ startet den Download des aktuellen A4-Charakterblatts ohne Vorschau oder neuen Tab. Der vorgeschlagene Dateiname leitet sich vom Scriptnamen ab und endet auf `.pdf`. Der aktive Entwurf bleibt im Editor geöffnet. Nach einer Änderung enthält der nächste Download die aktualisierte Besetzung und Rollenreihenfolge. |
| Hoch | Offen | 5. JSON-Datei importieren | Eine gültige Projektdatei wird als eigenes Script geöffnet und gespeichert. Bei ungültigem JSON, falscher Struktur oder unbekannten Rollen nennt die Meldung den Grund. Der bisherige Entwurf bleibt bei einem fehlgeschlagenen Import erhalten. |
| Hoch | Offen | 7. Gesamtablauf abnehmen | Ein vorhandenes Projekt-Script importieren, eine Rolle ändern, die Seite neu laden und das PDF direkt herunterladen. Im heruntergeladenen A4-Blatt Namen und Fähigkeiten, beide Nachtfolgen, Seitenumbrüche, Icons und Umlaute prüfen. Jest und Produktionsbuild laufen erfolgreich durch. |
| Mittel | Offen | 8. Gespeicherte Scripts löschen | „Script löschen“ fragt unter Angabe des Scriptnamens nach einer Bestätigung. „Abbrechen“ lässt die Bibliothek und die Auswahl unverändert. Nach Bestätigung entfernt die App nur das aktive Script anhand seiner ID. Gleichnamige Scripts bleiben erhalten. Der Editor öffnet ein verbleibendes Script oder nach dem Löschen des letzten Scripts einen neuen Entwurf auf Basis von Trouble Brewing. Nach dem Neuladen bleibt das gelöschte Script entfernt und die neue Auswahl aktiv. Bei einem Speicherfehler bleibt das Script erhalten und eine Meldung erklärt den Fehler. |

### Umgesetzte Tickets

| Priorität | Status | Ticket | Abnahmekriterien |
| --- | --- | --- | --- |
| Hoch | Umgesetzt | 1. Script-Entwurf und PDF-Daten | Das heutige Standard-Script `No Dashii or not to be.json` lässt sich in einen Entwurf und zurück überführen. Die Reihenfolge der Rollen bleibt erhalten. `mapToScript` liefert dieselben PDF-Daten wie beim direkten Einlesen. Ein Test deckt den Alias `pit-hag` ab. |
| Hoch | Umgesetzt | 2. Script erstellen und bearbeiten | Ein neues Script übernimmt Name, Autor und Rollen aus Trouble Brewing. Name und Autor sind editierbar. Das Plus jeder Kategorie schaltet den Katalog um. Jeder Klick auf eine Rolle dort wechselt ihre Zugehörigkeit. Die Zielmengen sind 13 Dorfbewohner, 4 Aussenseiter, 4 Handlanger und 4 Monster. Reisende werden separat gezählt. Ein Klick auf die Rolle in der Mitte entfernt sie. Beide Aktionen funktionieren per Tastatur, mit Reisenden und mit Rollen ohne Icon. |
| Mittel | Umgesetzt | 3. Rollen per Drag-and-drop im PDF anordnen | In der Besetzung lässt sich eine Rolle innerhalb ihrer Kategorie vor oder hinter eine andere ziehen. Nach dem Ablegen zeigt der Editor die neue Reihenfolge. Das A4-Charakterblatt übernimmt sie: Wird etwa der Koch vor den Bibliothekar gezogen, erscheint er im PDF vor ihm. Die Script-JSON bleibt alphabetisch sortiert, beide Nachtfolgen folgen weiterhin den Nachträngen. |
| Hoch | Umgesetzt | 4. Lokale Script-Bibliothek | Änderungen werden automatisch gespeichert. Zwei gleichnamige Scripts lassen sich unabhängig bearbeiten. Nach dem Neuladen erscheint das zuletzt aktive Script samt Änderungen. Bei einem Speicherfehler bleibt der Entwurf im Editor erhalten und eine Meldung erklärt den Fehler. |
