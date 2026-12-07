import {Role, Traveller} from "../lookupMap";

export const xptownsfolk: {
  [key: string]: Role | Traveller;
} = {
  "steward": {
    id: "steward",
    icon: '/assets/icons/experimental/Icon_steward.png',
    "title": "Verwalter",
    "description": "In der 1. Nacht erfährst du, wer 1 guter Spieler ist.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "knight": {
    id: "knight",
    icon: '/assets/icons/experimental/Icon_knight.png',
    "title": "Ritter",
    "description": "In der 1. Nacht erfährst du, welche 2 Spieler nicht das Monster sind.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "noble": {
    id: 'noble',
    'icon': '/assets/icons/experimental/Icon_noble.png',
    "title": "Adliger",
    "description": 'In der 1. Nacht erfährst du 3 Spieler. Genau einer davon ist böse.',
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "shugenja": {
    id: "shugenja",
    icon: '/assets/icons/experimental/Icon_shugenja.png',
    "title": "Shugenja",
    "description": "In der 1. Nacht erfährst du, ob dein nächster böser Spieler im Uhrzeigersinn oder gegen den Uhrzeigersinn sitzt. Bei gleicher Entfernung ist diese Information beliebig",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "pixie": {
    id: 'pixie',
    'icon': '/assets/icons/experimental/Icon_pixie.png',
    "title": "Feenkind",
    "description": 'In der 1. Nacht erfährst du 1 Dorfbewohner, der im Spiel ist. Wenn du «verrückt» darum warst, dieser Charakter zu sein, erhältst du seine Fähigkeit, sobald er stirbt.',
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "bountyhunter": {
    id: "bountyhunter",
    icon: '/assets/icons/experimental/Icon_bountyhunter.png',
    "title": "Kopfgeldjäger",
    description: 'In der 1. Nacht erfährst du, wer 1 böser Spieler ist. Stirbt dieser Spieler, erfährst du in derselben Nacht einen anderen bösen Spieler. [1 Dorfbewohner ist böse]',
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "highpriestess": {
    id: "highpriestess",
    icon: '/assets/icons/experimental/Icon_highpriestess.png',
    "title": "Hohepriesterin",
    "description": "Jede Nacht erfährst du, mit welchem Spieler du nach Ansicht des Geschichtenerzählers am ehesten sprechen solltest.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "balloonist": {
    id: "balloonist",
    icon: '/assets/icons/experimental/Icon_balloonist.png',
    "title": "Ballonfahrer",
    "description": "Jede Nacht erfährst du einen Spieler eines anderen Charaktertyps als in der letzten Nacht. [+0 oder +1 Außenseiter]",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "general": {
    id: "general",
    icon: '/assets/icons/experimental/Icon_general.png',
    "title": "General",
    "description": "Jede Nacht erfährst du, wer aus Sicht des Geschichtenerzählers gerade im Vorteil ist: Gut, Böse oder keine Seite.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "preacher": {
    id: "preacher",
    icon: '/assets/icons/experimental/Icon_preacher.png',
    "title": "Prediger",
    "description": "Jede Nacht wählst du einen Spieler: Ein Handlanger, falls gewählt, erfährt dies. Alle gewählten Handlanger haben keine Fähigkeit.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "villageidiot": {
    id: 'villageidiot',
    'icon': '/assets/icons/experimental/Icon_villageidiot.png',
    "title": "Dorftrottel",
    "description": "Wähle jede Nacht 1 Spieler: Du erfährst seine Gesinnung. [+0 bis +2 Dorftrottel. 1 der Zusätzlichen ist betrunken]",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "king": {
    id: "king",
    icon: '/assets/icons/experimental/Icon_king.png',
    "title": "König",
    description: 'Wenn mindestens so viele Spieler tot wie am Leben sind, erfährst du jede Nacht 1 Charakter, der noch lebt. Das Monster weiss, dass du der König bist.',
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "cultleader": {
    id: "cultleader",
    icon: '/assets/icons/experimental/Icon_cultleader.png',
    "title": "Kultführer",
    "description": "Jede Nacht wirst du zur Gesinnung eines lebenden Nachbarn. Wenn alle guten Spieler deinem Kult beitreten wollen, gewinnt dein Team.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "acrobat": {
    id: "acrobat",
    'icon': '/assets/icons/experimental/Icon_acrobat.png',
    "title": "Akrobat",
    "description": "Wähle jede Nacht* 1 Spieler: Ist oder wird dieser Spieler in derselben Nacht betrunken oder vergiftet, stirbst du.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "lycanthrope": {
    id: "lycanthrope",
    icon: '/assets/icons/experimental/Icon_lycanthrope.png',
    "title": "Werwolf",
    "description": "Jede Nacht* wählst du einen lebenden Spieler. Wenn er gut ist, stirbt er und das Monster tötet heute Nacht nicht. Ein guter Spieler registriert sich als böse.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "alsaahir": {
    id: "alsaahir",
    icon: '/assets/icons/experimental/Icon_alsaahir.png',
    "title": "Alsaahir",
    "description": "Jeden Tag darfst du öffentlich erraten, welche Spieler Handlanger und welche Monster sind. Wenn du richtig liegst, gewinnt das Gute.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "engineer": {
    id: "engineer",
    icon: '/assets/icons/experimental/Icon_engineer.png',
    "title": "Ingenieur",
    "description": "Einmal pro Spiel darfst du nachts wählen, welche Handlanger oder welches Monster im Spiel ist.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "nightwatchman": {
    id: "nightwatchman",
    icon: '/assets/icons/experimental/Icon_nightwatchman.png',
    "title": "Nachtwächter",
    "description": "Einmal pro Spiel darfst du nachts einen Spieler wählen: Er erfährt, dass du der Nachtwächter bist.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "huntsman": {
    id: "huntsman",
    icon: '/assets/icons/experimental/Icon_huntsman.png',
    "title": "Jäger",
    "description": "Wähle einmal pro Spiel nachts 1 lebenden Spieler: Wählst du die Maid, wird sie zu einem Dorfbewohner, der noch nicht im Spiel ist. [+Maid]",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "fisherman": {
    id: "fisherman",
    icon: '/assets/icons/experimental/Icon_fisherman.png',
    "title": "Fischer",
    "description": "Einmal pro Spiel darfst du tagsüber den Geschichtenerzähler aufsuchen, um Rat zu erhalten, der deinem Team zum Sieg verhilft.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "princess": {
    id: "princess",
    icon: '/assets/icons/experimental/Icon_princess.png',
    "title": "Prinzessin",
    "description": "An deinem ersten Tag tötet das Monster heute Nacht nicht, wenn du einen Spieler nominiert und hinrichten lassen hast.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "alchemist": {
    id: "alchemist",
    icon: '/assets/icons/experimental/Icon_alchemist.png',
    "title": "Alchemist",
    "description": "Du hast die Fähigkeit eines Handlangers. Wenn du sie verwendest, kann der Geschichtenerzähler dich auffordern, eine andere Wahl zu treffen.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "cannibal": {
    id: 'cannibal',
    'icon': '/assets/icons/experimental/Icon_cannibal.png',
    "title": "Kannibale",
    "description": "Du hast die Fähigkeit des Spielers, der zuletzt durch Hinrichtung starb. War er böse, bist du vergiftet, bis ein guter Spieler durch Hinrichtung stirbt.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "amnesiac": {
    id: "amnesiac",
    icon: '/assets/icons/experimental/Icon_amnesiac.png',
    "title": "Erinnerungsloser",
    "description": "Deine Fähigkeit ist dir unbekannt. Jeden Tag darfst du unter vier Augen raten, was sie tut. Du erfährst, wie nah du damit liegst.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "farmer": {
    id: "farmer",
    icon: '/assets/icons/experimental/Icon_farmer.png',
    "title": "Bauer",
    "description": "Wenn du nachts stirbst, wird ein lebender guter Spieler zum Bauern.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "choirboy": {
    id: "choirboy",
    icon: '/assets/icons/experimental/Icon_choirboy.png',
    "title": "Chorknabe",
    "description": "Wenn das Monster den König tötet, erfährst du, welcher Spieler das Monster ist. [+der König]",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "banshee": {
    id: "banshee",
    icon: '/assets/icons/experimental/Icon_banshee.png',
    "title": "Banshee",
    "description": "Wenn das Monster dich tötet, erfahren dies alle Spieler. Von nun an darfst du zweimal pro Tag nominieren und zweimal pro Nominierung abstimmen.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "magician": {
    id: "magician",
    icon: '/assets/icons/experimental/Icon_magician.png',
    "title": "Magier",
    "description": "Das Monster glaubt, dass du ein Handlanger bist. Die Handlanger glauben, dass du ein Monster bist.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "poppygrower": {
    id: 'poppygrower',
    'icon': '/assets/icons/experimental/Icon_poppygrower.png',
    "title": "Mohnzüchter",
    "description": "Handlanger & Monster kennen einander nicht. Wenn du stirbst, lernen sie sich heute Nacht kennen",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle",
    wakeFirst: 10, // removed from json, because of script size
  },
  "atheist": {
    id: "atheist",
    icon: '/assets/icons/experimental/Icon_atheist.png',
    "title": "Atheist",
    "description": "Der Geschichtenerzähler darf Spielregeln brechen. Wird er hingerichtet, gewinnt Gut, selbst wenn du tot bist. [Keine bösen Charaktere]",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  }
}
