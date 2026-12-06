import {Role, Traveller} from "../lookupMap";

export const xptownsfolk: {
  [key: string]: Role | Traveller;
} = {
  "steward": {
    id: "steward",
    "title": "Steward",
    "description": "In der 1. Nacht erfährst du, wer 1 guter Spieler ist.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "knight": {
    id: "knight",
    "title": "Knight",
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
    "title": "Shugenja",
    "description": "In der 1. Nacht erfährst du, ob dein nächster böser Spieler im Uhrzeigersinn oder gegen den Uhrzeigersinn sitzt. Bei gleicher Entfernung ist diese Information beliebig",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "pixie": {
    id: 'pixie',
    'icon': '/assets/icons/experimental/Icon_pixie.png',
    "title": "Pixie",
    "description": 'In der 1. Nacht erfährst du 1 Dorfbewohner, der im Spiel ist. Wenn du «verrückt» darum warst, dieser Charakter zu sein, erhältst du seine Fähigkeit, sobald er stirbt.',
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "bountyhunter": {
    id: "bountyhunter",
    "title": "Bounty Hunter",
    description: 'In der 1. Nacht erfährst du, wer 1 böser Spieler ist. Stirbt dieser Spieler, erfährst du in derselben Nacht einen anderen bösen Spieler. [1 Dorfbewohner ist böse]',
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "highpriestess": {
    id: "highpriestess",
    "title": "High Priestess",
    "description": "Jede Nacht erfährst du, mit welchem Spieler du nach Ansicht des Geschichtenerzählers am ehesten sprechen solltest.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "balloonist": {
    id: "balloonist",
    "title": "Balloonist",
    "description": "Jede Nacht erfährst du einen Spieler eines anderen Charaktertyps als in der letzten Nacht. [+0 oder +1 Außenseiter]",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "general": {
    id: "general",
    "title": "General",
    "description": "Jede Nacht erfährst du, wer aus Sicht des Geschichtenerzählers gerade im Vorteil ist: Gut, Böse oder keine Seite.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "preacher": {
    id: "preacher",
    "title": "Preacher",
    "description": "Jede Nacht wählst du einen Spieler: Ein Handlanger, falls gewählt, erfährt dies. Alle gewählten Handlanger haben keine Fähigkeit.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "villageidiot": {
    id: 'villageidiot',
    'icon': '/assets/icons/experimental/Icon_villageidiot.png',
    "title": "Dorftrottel",
    "description": "Wähle jede Nacht 1 Spieler: Du erfährst seine Gesinnung. [+0 bis +2 Dorftrottel. Bei zusätzlichen Dorftrotteln ist 1 davon ab Spielbeginn betrunken.] Er bleibt es auch, wenn alle nüchternen Dorftrottel ausscheiden.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "king": {
    id: "king",
    "title": "King",
    description: 'Wenn mindestens so viele Spieler tot wie am Leben sind, erfährst du jede Nacht 1 Charakter, der noch lebt. Das Monster weiss, dass du der König bist.',
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "cultleader": {
    id: "cultleader",
    "title": "Cult Leader",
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
    "title": "Lycanthrope",
    "description": "Jede Nacht* wählst du einen lebenden Spieler. Wenn er gut ist, stirbt er und das Monster tötet heute Nacht nicht. Ein guter Spieler registriert sich als böse.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "alsaahir": {
    id: "alsaahir",
    "title": "Alsaahir",
    "description": "Jeden Tag darfst du öffentlich erraten, welche Spieler Handlanger und welche Monster sind. Wenn du richtig liegst, gewinnt das Gute.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "engineer": {
    id: "engineer",
    "title": "Engineer",
    "description": "Einmal pro Spiel darfst du nachts wählen, welche Handlanger oder welches Monster im Spiel ist.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "nightwatchman": {
    id: "nightwatchman",
    "title": "Nightwatchman",
    "description": "Einmal pro Spiel darfst du nachts einen Spieler wählen: Er erfährt, dass du der Nachtwächter bist.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "huntsman": {
    id: "huntsman",
    "title": "Huntsman",
    "description": "Wähle einmal pro Spiel nachts 1 lebenden Spieler: Wählst du die Damsel, wird sie zu einem Dorfbewohner, der noch nicht im Spiel ist. [+Damsel]",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "fisherman": {
    id: "fisherman",
    "title": "Fisherman",
    "description": "Einmal pro Spiel darfst du tagsüber den Geschichtenerzähler aufsuchen, um Rat zu erhalten, der deinem Team zum Sieg verhilft.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "princess": {
    id: "princess",
    "title": "Princess",
    "description": "An deinem ersten Tag tötet das Monster heute Nacht nicht, wenn du einen Spieler nominiert und hinrichten lassen hast.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "alchemist": {
    id: "alchemist",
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
    "title": "Amnesiac",
    "description": "Deine Fähigkeit ist dir unbekannt. Jeden Tag darfst du unter vier Augen raten, was sie tut. Du erfährst, wie nah du damit liegst.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "farmer": {
    id: "farmer",
    "title": "Farmer",
    "description": "Wenn du nachts stirbst, wird ein lebender guter Spieler zum Bauern.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "choirboy": {
    id: "choirboy",
    "title": "Choirboy",
    "description": "Wenn das Monster den König tötet, erfährst du, welcher Spieler das Monster ist. [+der König]",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "banshee": {
    id: "banshee",
    "title": "Banshee",
    "description": "Wenn das Monster dich tötet, erfahren dies alle Spieler. Von nun an darfst du zweimal pro Tag nominieren und zweimal pro Nominierung abstimmen.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "magician": {
    id: "magician",
    "title": "Magician",
    "description": "Das Monster glaubt, dass du ein Handlanger bist. Die Handlanger glauben, dass du ein Monster bist.",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  },
  "poppygrower": {
    id: 'poppygrower',
    'icon': '/assets/icons/experimental/Icon_poppygrower.png',
    "title": "Poppy Grower",
    "description": "Handlanger & Monster kennen einander nicht. Wenn du stirbst, lernen sie sich heute Nacht kennen",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle",
    wakeFirst: 10, // removed from json, because of script size
  },
  "atheist": {
    id: "atheist",
    "title": "Atheist",
    "description": "Der Geschichtenerzähler darf Spielregeln brechen. Wird er hingerichtet, gewinnt Gut, selbst wenn du tot bist. [Keine bösen Charaktere]",
    "isEvil": false,
    "type": "townsfolk",
    "originalScript": "Experimentelle"
  }
}