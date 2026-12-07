import {Role, Traveller} from "../lookupMap";

export const xpminions: {
  [key: string]: Role | Traveller;
} = {
  "mezepheles": {
    id: 'mezepheles',
    'icon': '/assets/icons/experimental/Icon_mezepheles.png',
    "title": "Mezepheles",
    "description": "Zu Beginn erfährst du ein geheimes Wort. Der erste gute Spieler, der dieses Wort sagt, wird heute Nacht böse.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "harpy": {
    id: "harpy",
    icon: '/assets/icons/experimental/Icon_harpy.png',
    "title": "Harpyie",
    "description": "Wähle jede Nacht 2 Spieler: Morgen ist der erste Spieler «verrückt» darum, dass der zweite böse ist, oder einer von beiden oder beide könnten sterben.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "fearmonger": {
    id: "fearmonger",
    icon: '/assets/icons/experimental/Icon_fearmonger.png',
    "title": "Angstmacher",
    "description": "Jede Nacht wählst du einen Spieler: Wenn du ihn nominierst und hinrichten lässt, verliert sein Team. Alle Spieler erfahren, wenn du einen neuen Spieler wählst.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "psychopath": {
    id: "psychopath",
    icon: '/assets/icons/experimental/Icon_psychopath.png',
    "title": "Psychopath",
    "description": "Jeden Tag, vor den Nominierungen, darfst du öffentlich einen Spieler auswählen: Er stirbt. Wenn du hingerichtet wirst, stirbst du nur, wenn du Schere-Stein-Papier verlierst.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "wizard": {
    id: "wizard",
    icon: '/assets/icons/experimental/Icon_wizard.png',
    "title": "Zauberer",
    "description": "Einmal pro Spiel darfst du dir etwas wünschen. Wenn dein Wunsch erfüllt wird, könnte er einen Preis haben und einen Hinweis auf seine Art hinterlassen.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "widow": {
    id: "widow",
    icon: '/assets/icons/experimental/Icon_widow.png',
    "title": "Witwe",
    "description": "In deiner 1. Nacht siehst du das Grimoire und wählst 1 Spieler: Er ist vergiftet. 1 guter Spieler weiss, dass eine Witwe im Spiel ist.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "xaan": {
    id: "xaan",
    icon: '/assets/icons/experimental/Icon_xaan.png',
    "title": "Xaan",
    "description": "In Nacht X sind alle Dorfbewohner bis zum Beginn der nächsten Nacht vergiftet. [X Aussenseiter]",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "marionette": {
    id: 'marionette',
    'icon': '/assets/icons/experimental/Icon_marionette.png',
    "title": "Marionette",
    "description": "Du denkst, du bist ein guter Charakter, aber das bist du nicht. Das Monster weiss, wer du bist. [Du sitzt neben dem Monster]",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "wraith": {
    id: "wraith",
    icon: '/assets/icons/experimental/Icon_wraith.png',
    "title": "Gespenst",
    "description": "Du darfst nachts deine Augen öffnen. Du wachst auf, wenn die anderen bösen Spieler aufwachen.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "summoner": {
    id: "summoner",
    'icon': '/assets/icons/experimental/Icon_summoner.png',
    "title": "Beschwörer",
    "description": "Wähle in der 3. Nacht einen Spieler: Er wird zu einem bösen Monster deiner Wahl. Du erhältst 3 Bluffs [Kein Monster]",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "goblin": {
    id: "goblin",
    icon: '/assets/icons/experimental/Icon_goblin.png',
    "title": "Kobold",
    "description": "Wenn du öffentlich behauptest, der Kobold zu sein, wenn du nominiert wirst, und an diesem Tag hingerichtet wirst, gewinnt dein Team.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "boomdandy": {
    id: "boomdandy",
    icon: '/assets/icons/experimental/Icon_boomdandy.png',
    "title": "Knallbonbon",
    "description": "Wenn du hingerichtet wirst, sterben alle außer 3 Spielern. Nach einem Countdown von 10 bis 1 stirbt der Spieler, auf den die meisten Spieler zeigen.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "vizier": {
    id: "vizier",
    icon: '/assets/icons/experimental/Icon_vizier.png',
    "title": "Wesir",
    "description": "Alle Spieler wissen, dass du der Wesir bist. Du kannst tagsüber nicht sterben. Nach der Auszählung darfst du den Nominierten sofort hinrichten lassen, wenn mindestens 1 guter Spieler für ihn gestimmt hat.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "organgrinder": {
    id: "organgrinder",
    icon: '/assets/icons/experimental/Icon_organgrinder.png',
    "title": "Drehorgelspieler",
    "description": "Alle stimmen mit geschlossenen Augen ab, die Stimmenzahl bleibt geheim. Jede Nacht entscheidest du, ob du bis zum Beginn der nächsten Nacht betrunken bist.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  },
  "boffin": {
    id: "boffin",
    icon: '/assets/icons/experimental/Icon_boffin.png',
    "title": "Laborratte",
    "description": "Das Monster hat die Fähigkeit eines guten Charakters, der nicht im Spiel ist, auch wenn das Monster betrunken oder vergiftet ist. Ihr beide wisst, welche Fähigkeit es ist.",
    "isEvil": true,
    "type": "minion",
    "originalScript": "Experimentelle"
  }
}
