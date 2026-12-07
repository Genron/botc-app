import {Role, Traveller} from "../lookupMap";

export const xpdemons: {
  [key: string]: Role | Traveller;
} = {
  "yaggababble": {
    id: "yaggababble",
    icon: '/assets/icons/experimental/Icon_yaggababble.png',
    "title": "Yaggababble",
    "description": "Zu Beginn erfährst du eine geheime Wortfolge. Jedes Mal, wenn du sie heute öffentlich ausgesprochen hast, könnte ein Spieler sterben.",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  },
  "lilmonsta": {
    id: "lilmonsta",
    icon: '/assets/icons/experimental/Icon_lilmonsta.png',
    "title": "Lil' Monsta",
    "description": "Jede Nacht wählen die Handlanger, wer Lil' Monsta betreut und „das Monster“ ist. Jede Nacht* könnte ein Spieler sterben. [+1 Handlanger]",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  },
  "ojo": {
    id: "ojo",
    icon: '/assets/icons/experimental/Icon_ojo.png',
    "title": "Ojo",
    "description": "Jede Nacht* wählst du einen Charakter: Er stirbt. Wenn er nicht im Spiel ist, bestimmt der Geschichtenerzähler, wer stirbt.",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  },
  "kazali": {
    id: "kazali",
    icon: '/assets/icons/experimental/Icon_kazali.png',
    "title": "Kazali",
    "description": "Jede Nacht* wählst du einen Spieler: Er stirbt. [Du bestimmst, welche Spieler welche Handlanger sind. -? bis +? Außenseiter]",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  },
  "legion": {
    id: "legion",
    icon: '/assets/icons/experimental/Icon_legion.png',
    "title": "Legion",
    "description": "Jede Nacht* könnte ein Spieler sterben. Hinrichtungen schlagen fehl, wenn nur böse Spieler abgestimmt haben. Du registrierst dich zusätzlich als Handlanger. [Die meisten Spieler sind Legion]",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  },
  "lordoftyphon": {
    id: "lordoftyphon",
    icon: '/assets/icons/experimental/Icon_lordoftyphon.png',
    "title": "Lord of Typhon",
    "description": "Jede Nacht* wählst du einen Spieler: Er stirbt. [Böse Charaktere stehen in einer Reihe. Du bist in der Mitte. +1 Handlanger. -? bis +? Außenseiter]",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  },
  "lleech": {
    id: "lleech",
    icon: '/assets/icons/experimental/Icon_lleech.png',
    "title": "Lleech",
    "description": "Wähle jede Nacht* 1 Spieler: Er stirbt. Wähle in deiner 1. Nacht 1 Spieler als Wirt: Er ist vergiftet. Du stirbst genau dann, wenn dein Wirt tot ist.",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  },
  "alhadikhia": {
    id: "alhadikhia",
    icon: '/assets/icons/experimental/Icon_alhadikhia.png',
    "title": "Al-Hadikhia",
    "description": "Jede Nacht* darfst du 3 Spieler auswählen (alle erfahren, wer): Jeder entscheidet heimlich, ob er leben oder sterben möchte. Wenn alle leben wollen, sterben alle.",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  },
  "riot": {
    id: "riot",
    icon: '/assets/icons/experimental/Icon_riot.png',
    "title": "Riot",
    "description": "Am dritten Tag werden die Handlanger zu Riot und nominierte Spieler sterben, nominieren aber sofort einen lebenden Spieler. Dies muss geschehen.",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  },
  "leviathan": {
    id: "leviathan",
    icon: '/assets/icons/experimental/Icon_leviathan.png',
    "title": "Leviathan",
    "description": "Wenn mehr als 1 guter Spieler hingerichtet wird, gewinnt das Böse. Alle Spieler wissen, dass du im Spiel bist. Nach dem fünften Tag gewinnt das Böse.",
    "isEvil": true,
    "type": "demon",
    "originalScript": "Experimentelle"
  }
}
