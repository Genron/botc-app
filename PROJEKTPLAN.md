# Projektplan für den Script-Editor

Der Editor soll die Startansicht der Browser-App werden. Spielleitende können ein Script neu anlegen oder als JSON importieren, seine Besetzung bearbeiten und später im selben Browser weiterarbeiten. „PDF exportieren“ öffnet das deutsche A4-Charakterblatt für die aktuelle Besetzung im vorhandenen PDF-Viewer.

## Bedienung und Komponenten

| Komponente | Aufgabe |
| --- | --- |
| `ScriptEditor` | Verbindet die Bibliothek mit dem Editor und verwaltet die aktive Script-ID und die links ausgewählte Rolle. |
| `ScriptToolbar` | Bietet die Auswahl gespeicherter Scripts sowie „Neues Script“, „JSON importieren“ und „PDF exportieren“. |
| `CharacterCatalog` | Zeigt links den deutschen Rollenkatalog aus `lookupMap`, gruppiert nach Rollentyp und mit Namenssuche. Ein Klick wählt eine Rolle aus. Bereits enthaltene Rollen sind gekennzeichnet. |
| `ScriptRoster` | Zeigt in der Mitte Name, Autor und Besetzung. Nach der Auswahl links fügt beispielsweise „+ Imp hinzufügen“ den Imp einmal hinzu. Ein Klick auf einen Eintrag in der Mitte entfernt diese Rolle unabhängig von der Auswahl links. Ein sichtbares Minus und ein zugänglicher Buttonname wie „Imp entfernen“ machen die Aktion erkennbar. |
| `ScriptExport` | Erzeugt aus dem aktuellen Entwurf das vorhandene `CharacterSheet` im `PDFViewer`. Die Rückkehr zum Editor öffnet denselben Entwurf. |

## Daten und Export

Jeder Entwurf enthält eine stabile lokale ID, Scriptname, Autor und die geordnete Liste der Rollen-IDs. Dadurch lassen sich auch gleichnamige Scripts getrennt bearbeiten. Die Bibliothek speichert die Entwürfe, eine Formatversion und die zuletzt aktive Script-ID in `localStorage`.

Import und Export verwenden das vorhandene Scriptformat. Das erste Arrayelement enthält `id: "_meta"`, `name` und `author`. Danach folgen die Rollen-IDs als Strings. Beim Import wird der ältere Bezeichner `pit-hag` als `pithag` übernommen. Für das PDF berechnet [mapToScript](src/lookupMap.ts) aus diesem Format die Rollengruppen, beide Nachtfolgen und die aktiven Djinn-Regeln.

## Tickets in Umsetzungsreihenfolge

| Ticket | Abnahmekriterien |
| --- | --- |
| 1. Script-Entwurf und PDF-Daten | Das heutige Standard-Script `No Dashii or not to be.json` lässt sich in einen Entwurf und zurück überführen. Die Reihenfolge der Rollen bleibt erhalten. `mapToScript` liefert dieselben PDF-Daten wie beim direkten Einlesen. Ein Test deckt den Alias `pit-hag` ab. |
| 2. Script erstellen und bearbeiten | Ein neues, leeres Script lässt sich benennen und mit einem Autor versehen. Auswahl links und Plus in der Mitte fügen eine Rolle genau einmal hinzu. Ein Klick auf die Rolle in der Mitte entfernt sie. Beide Aktionen funktionieren per Tastatur, mit Reisenden und mit Rollen ohne Icon. |
| 3. Lokale Script-Bibliothek | Änderungen werden automatisch gespeichert. Zwei gleichnamige Scripts lassen sich unabhängig bearbeiten. Nach dem Neuladen erscheint das zuletzt aktive Script samt Änderungen. Bei einem Speicherfehler bleibt der Entwurf im Editor erhalten und eine Meldung erklärt den Fehler. |
| 4. JSON-Datei importieren | Eine gültige Projektdatei wird als eigenes Script geöffnet und gespeichert. Bei ungültigem JSON, falscher Struktur oder unbekannten Rollen nennt die Meldung den Grund. Der bisherige Entwurf bleibt bei einem fehlgeschlagenen Import erhalten. |
| 5. PDF-Export anschließen | Der Export verwendet die zuletzt bearbeitete Besetzung. Mit `fanggu` und `scarletwoman` enthält das PDF ihre Djinn-Regel. Wird eine der Rollen entfernt, entfällt die Regel beim nächsten Export. |
| 6. Gesamtablauf abnehmen | Ein vorhandenes Projekt-Script importieren, eine Rolle ändern, die Seite neu laden und das PDF exportieren. Im A4-Blatt Namen und Fähigkeiten, beide Nachtfolgen, Seitenumbrüche, Icons und Umlaute prüfen. Jest und Produktionsbuild laufen erfolgreich durch. |

Ticket 1 ist umgesetzt. Das nächste offene Ticket ist Ticket 2.

Der erste Meilenstein umfasst Tickets 1 und 2. Sobald Rollenwahl, Hinzufügen und Entfernen im Browser ausprobiert werden können, folgen Bibliothek, Dateiimport und PDF-Export auf Grundlage desselben Entwurfs.
