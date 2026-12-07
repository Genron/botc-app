import {Role, Traveller} from "../lookupMap";

export const xpoutsiders: {
  [key: string]: Role | Traveller;
} = {
  "hermit": {
    id: "hermit",
    icon: '/assets/icons/experimental/Icon_hermit.png',
    "title": "Eremit",
    "description": "Du hast alle Fähigkeiten der Außenseiter. [-0 oder -1 Außenseiter]",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "ogre": {
    id: "ogre",
    icon: '/assets/icons/experimental/Icon_ogre.png',
    "title": "Oger",
    "description": "Wähle in deiner ersten Nacht einen Spieler (nicht dich selbst): Du wirst zu dessen Gesinnung, ohne zu erfahren, welche es ist, selbst wenn du betrunken oder vergiftet bist.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "golem": {
    id: "golem",
    icon: '/assets/icons/experimental/Icon_golem.png',
    "title": "Golem",
    "description": "Du darfst nur einmal pro Spiel nominieren. Wenn du dies tust und der nominierte Spieler nicht das Monster ist, stirbt er.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "plaguedoctor": {
    id: "plaguedoctor",
    icon: '/assets/icons/experimental/Icon_plaguedoctor.png',
    "title": "Pestdoktor",
    "description": "Wenn du stirbst, erhält der Geschichtenerzähler eine Handlanger-Fähigkeit.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "hatter": {
    id: "hatter",
    icon: '/assets/icons/experimental/Icon_hatter.png',
    "title": "Hutmacher",
    "description": "Wenn du heute oder heute Nacht stirbst, dürfen die Handlanger und Monster wählen, welche neuen Handlanger- beziehungsweise Monstercharaktere sie werden.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "politician": {
    id: "politician",
    icon: '/assets/icons/experimental/Icon_politician.png',
    "title": "Politiker",
    "description": "Wenn du der Spieler warst, der am meisten dafür verantwortlich war, dass dein Team verloren hat, wechselst du die Gesinnung und gewinnst, selbst wenn du tot bist.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "zealot": {
    id: "zealot",
    icon: '/assets/icons/experimental/Icon_zealot.png',
    "title": "Fanatiker",
    "description": "Wenn 5 oder mehr Spieler leben, musst du bei jeder Nominierung abstimmen.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "damsel": {
    id: "damsel",
    icon: '/assets/icons/experimental/Icon_damsel.png',
    "title": "Maid",
    "description": "Alle Handlanger wissen, dass die Maid im Spiel ist. Sie haben zusammen einen öffentlichen Tipp. Erraten sie dich, verliert dein Team.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "snitch": {
    id: "snitch",
    icon: '/assets/icons/experimental/Icon_snitch.png',
    "title": "Informant",
    "description": "Jeder Handlanger erhält 3 Bluffs.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "heretic": {
    id: "heretic",
    icon: '/assets/icons/experimental/Icon_heretic.png',
    "title": "Ketzer",
    "description": "Wer gewinnt, verliert, und wer verliert, gewinnt, selbst wenn du tot bist.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  },
  "puzzlemaster": {
    id: "puzzlemaster",
    icon: '/assets/icons/experimental/Icon_puzzlemaster.png',
    "title": "Rätselmeister",
    "description": "1 Spieler ist betrunken, auch wenn du stirbst. Errätst du diesen Spieler (1 Versuch), erfährst du, wer das Monster ist. Rätst du falsch, wird dir ein anderer Spieler als Monster genannt.",
    "isEvil": false,
    "type": "outsider",
    "originalScript": "Experimentelle"
  }
}
