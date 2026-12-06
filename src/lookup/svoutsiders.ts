import {Role, Traveller} from "../lookupMap";

export const svoutsiders: {
  [key: string]: Role | Traveller;
} = {
  barber: {
    id: 'barber',
    icon: '/assets/icons/sects%20n%20violets/Icon_barber.png',
    title: 'Barbier',
    description: 'Wenn du heute gestorben bist (Tag oder Nacht), kann das Monster 2 Spieler (kein anderes Monster) wählen: Sie tauschen ihre Rollen',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 53,
    type: 'outsider',
    originalScript: 'Sects and Violets',
  },
  klutz: {
    id: 'klutz',
    icon: '/assets/icons/sects%20n%20violets/Icon_klutz.png',
    title: 'Tollpatsch',
    description: 'Wenn du erfährst, dass du gestorben bist, wähle öffentlich 1 lebenden Spieler: Wenn er böse ist, verliert dein Team',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 0,
    type: 'outsider',
    originalScript: 'Sects and Violets',
  },
  mutant: {
    id: 'mutant',
    icon: '/assets/icons/sects%20n%20violets/Icon_mutant.png',
    title: 'Mutant',
    description: 'Wenn du «verrückt» darum bist, ein Aussenseiter zu sein, könntest du hingerichtet werden.',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 0,
    type: 'outsider',
    originalScript: 'Sects and Violets',
  },
  sweetheart: {
    id: 'sweetheart',
    icon: '/assets/icons/sects%20n%20violets/Icon_sweetheart.png',
    title: 'Goldschatz',
    description: 'Wenn du stirbst, ist 1 Spieler ab sofort bis zum Spielende betrunken.',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 54,
    type: 'outsider',
    originalScript: 'Sects and Violets',
  },
}