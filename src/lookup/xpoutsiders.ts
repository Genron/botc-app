import {Role, Traveller} from "../lookupMap";

export const xpoutsiders: {
  [key: string]: Role | Traveller;
} = {
  "hermit": {
    id: "hermit",
    "title": "Eremit",
    "description": "Du hast alle Fähigkeiten der Außenseiter. [-0 oder -1 Außenseiter]",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "ogre": {
    id: "ogre",
    "title": "Oger",
    "description": "Wähle in deiner ersten Nacht einen Spieler (nicht dich selbst): Du wirst zu dessen Gesinnung, ohne zu erfahren, welche es ist, selbst wenn du betrunken oder vergiftet bist.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "golem": {
    id: "golem",
    "title": "Golem",
    "description": "Du darfst nur einmal pro Spiel nominieren. Wenn du dies tust und der nominierte Spieler nicht das Monster ist, stirbt er.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "plaguedoctor": {
    id: "plaguedoctor",
    "title": "Plague Doctor",
    "description": "Wenn du stirbst, erhält der Geschichtenerzähler eine Handlanger-Fähigkeit.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "hatter": {
    id: "hatter",
    "title": "Hatter",
    "description": "Wenn du heute oder heute Nacht stirbst, dürfen die Handlanger und Monster wählen, welche neuen Handlanger- beziehungsweise Monstercharaktere sie werden.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "politician": {
    id: "politician",
    "title": "Politician",
    "description": "Wenn du der Spieler warst, der am meisten dafür verantwortlich war, dass dein Team verloren hat, wechselst du die Gesinnung und gewinnst, selbst wenn du tot bist.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "zealot": {
    id: "zealot",
    "title": "Zealot",
    "description": "Wenn 5 oder mehr Spieler leben, musst du bei jeder Nominierung abstimmen.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "damsel": {
    id: "damsel",
    "title": "Damsel",
    "description": "Alle Handlanger wissen, dass eine Damsel im Spiel ist. Sie haben zusammen einen öffentlichen Tipp. Erraten sie dich, verliert dein Team.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "snitch": {
    id: "snitch",
    "title": "Snitch",
    "description": "Jeder Handlanger erhält 3 Bluffs.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "heretic": {
    id: "heretic",
    "title": "Heretic",
    "description": "Wer gewinnt, verliert, und wer verliert, gewinnt, selbst wenn du tot bist.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "puzzlemaster": {
    id: "puzzlemaster",
    "title": "Puzzlemaster",
    "description": "1 Spieler ist das ganze Spiel über betrunken, auch wenn du stirbst. Errätst du diesen Spieler (1 Versuch), erfährst du, wer das Monster ist. Rätst du falsch, wird dir ein anderer Spieler als Monster genannt.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  }
}
