import {Role, Traveller} from "../lookupMap";

export const svminions: {
  [key: string]: Role | Traveller;
} = {
  cerenovus: {
    id: 'cerenovus',
    icon: '/assets/icons/sects%20n%20violets/Icon_cerenovus.png',
    title: 'Cerenovus',
    description: 'Wähle jede Nacht 1 Spieler und 1 guten Charakter: Der Spieler ist morgen «verrückt» darum, dieser Charakter zu sein, oder er könnte hingerichtet werden.',
    isEvil: true,
    wakeFirst: 38,
    wakeOther: 21,
    type: 'minion',
    originalScript: 'Sects and Violets',
  },
  eviltwin: {
    id: 'eviltwin',
    icon: '/assets/icons/sects%20n%20violets/Icon_eviltwin.png',
    title: 'Böser Zwilling',
    description: 'Du und ein gegnerischer Spieler kennt euch. Wenn der gute Spieler hingerichtet wird, gewinnt das böse Team. Das gute Team kann nicht gewinnen, solange ihr beide lebt',
    isEvil: true,
    wakeFirst: 36,
    wakeOther: 0,
    type: 'minion',
    originalScript: 'Sects and Violets',
  },
  pithag: {
    id: 'pithag',
    icon: '/assets/icons/sects%20n%20violets/Icon_pithag.png',
    title: 'Grubenweib',
    description: 'Wähle jede Nacht* 1 Spieler und 1 Charakter: Ist der Charakter nicht im Spiel, wird der Spieler zu ihm. Wenn ein Monster erschaffen wird, sind die Todesfälle in dieser Nacht beliebig.',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 22,
    type: 'minion',
    originalScript: 'Sects and Violets',
  },
  witch: {
    id: 'witch',
    icon: '/assets/icons/sects%20n%20violets/Icon_witch.png',
    title: 'Hexe',
    description: 'Wähle jede Nacht 1 Spieler: Wenn er morgen nominiert, stirbt er. Sobald nur noch 3 Spieler leben, verlierst du diese Fähigkeit.',
    isEvil: true,
    wakeFirst: 37,
    wakeOther: 20,
    type: 'minion',
    originalScript: 'Sects and Violets',
  },
}
