# AGENTS.md

## Projekt

Dieses Repository erzeugt deutschsprachige A4-Spielhilfen für **Blood on the Clocktower**. React und TypeScript bilden die Browser-App. `@react-pdf/renderer` erzeugt die PDFs und zeigt sie im Browser an. Die App verarbeitet lokale Script-Dateien mit einer Rollenauswahl für eine Spielrunde.

Der [Projektplan für den Script-Editor](PROJEKTPLAN.md) beschreibt die geplante Bedienung, die React-Komponenten und die Tickets mit ihren Abnahmekriterien.

## Entwickeln und prüfen

- `npm ci` installiert die im Lockfile festgelegten Abhängigkeiten.
- `npm start` startet den Entwicklungsserver. Die lokale Standardadresse ist `http://localhost:3000`.
- `npm run build` prüft TypeScript und erzeugt den Produktionsbuild in `build/`.
- `npm exec -- tsc --noEmit` führt die Typprüfung separat aus.
- `npm test -- --watchAll=false --runInBand` startet Jest einmalig. `src/lookupMap.test.ts` prüft unter anderem vollständige Rollenbeschreibungen, die Zuordnung von Djinn-Regeln und die Pit-Hag-ID.
- In Windows PowerShell kann `npm.cmd` verwendet werden, wenn die Ausführung von `npm.ps1` gesperrt ist.

## Orientierung im Code

| Pfad | Aufgabe |
| --- | --- |
| `src/App.tsx` | Wählt das Script und die PDF-Vorlage im Quellcode aus. Standard sind `No Dashii or not to be.json` und `CharacterSheet`. |
| `public/assets/scripts/` | Enthält die Script-Dateien. Das erste Arrayelement ist ein Objekt mit `id: "_meta"`, `name` und `author`, danach folgen die Rollen-IDs als Strings. |
| `src/lookupMap.ts` und `src/lookup/*.ts` | Enthalten den deutschen Rollenkatalog und wandeln ein Script in Rollenlisten, Nachtfolgen und aktive Djinn-Regeln um. |
| `src/lookup/fstnight.json`, `src/lookup/othrnights.json` | Legen die von `mapToScript` verwendete Nachtfolge fest. |
| `src/lookup/jinxes.json` | Enthält die deutschen Djinn-Regeln, nach Rollen-IDs gruppiert. Eine Regel gilt für das Rollenpaar unabhängig von der Reihenfolge im Script. |
| `src/sheets/` | Enthält `CharacterSheet` für Rollen, Rollenverteilung und Nachtfolge, `StorytellerSheet` für Spielleitende und `TravellerSheet` für Reisende. |
| `src/Utils.tsx`, `src/styles.ts` | Enthalten gemeinsame PDF-Bausteine, Drucklayout und Schriftregistrierung. Die Icons und Schriften liegen in `public/assets/`. |

## Änderungen an Daten und Layout

- Gleiche neue oder geänderte Rollen-IDs zwischen Script, Rollenkatalog, beiden Nachtfolgen und gegebenenfalls den Sonderregeln ab. `mapToScript` bricht bei unbekannten Rollen-IDs ab. Berücksichtige bei der Änderung einer ID auch bestehende Scripts.
- `pithag` ist die kanonische ID. `mapToScript` akzeptiert auch `pit-hag` aus älteren Scripts. Ein fehlender Nachteintrag unterscheidet sich vom numerischen Rang `0`.
- Prüfe Icon-Pfade mit exakter Dateinamen-Schreibweise. Berücksichtige Rollen ohne Icon und beide Varianten der Nachtliste beim Ändern der PDF-Bausteine.
- Prüfe bei Datenänderungen das betroffene Script und bei Änderungen am PDF-Layout die betroffenen Vorlagen im A4-Format. Achte auf die Zuordnung von Rollennamen und Fähigkeiten, Seitenumbrüche, Icons und deutsche Sonderzeichen. Generierte PDFs sind per `.gitignore` ausgeschlossen.

## Djinn-Regeln

- Speichere jedes Paar einmal. Ergänze weitere Partner in der bestehenden Gruppe einer Rollen-ID. Doppelte JSON-Schlüssel überschreiben frühere Einträge.
- Der violette Blitz im Charakterblatt kennzeichnet eine Rolle mit mindestens einer aktiven Djinn-Regel. Unter **Djinn-Regeln** stehen beide Rollennamen und der Regeltext. Der Abschnitt erscheint im Charakterblatt und im Blatt für Spielleitende, sobald beide Rollen eines Paars im Script stehen.
- Prüfe bei Änderungen mindestens ein Script mit einem aktiven Paar wie `fanggu` und `scarletwoman` und eines, das nur eine der beiden Rollen enthält.
- Für Regelabgleiche dienen die veröffentlichten [Rollendaten](https://github.com/ThePandemoniumInstitute/botc-release/blob/main/resources/data/roles.json), die [Djinn-Daten](https://github.com/ThePandemoniumInstitute/botc-release/blob/main/resources/data/jinxes.json) und das [offizielle Script Tool](https://script.bloodontheclocktower.com/).
