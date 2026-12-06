import {Role, Traveller} from "../lookupMap";

export const svdemons: {
  [key: string]: Role | Traveller;
} = {
  fanggu: {
    id: 'fanggu',
    icon: '/assets/icons/sects%20n%20violets/Icon_fanggu.png',
    title: 'Fang Gu',
    description: 'Wähle jede Nacht* 1 Spieler: Er stirbt. Der erste Aussenseiter, der dadurch sterben würde, wird stattdessen zum bösen Fang Gu und du stirbst. [+1 Aussenseiter]',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 38,
    type: 'demon',
    originalScript: 'Sects and Violets',
  },
  nodashii: {
    id: 'nodashii',
    icon: '/assets/icons/sects%20n%20violets/Icon_nodashii.png',
    title: 'No Dashii',
    description: 'Wähle jede Nacht* 1 Spieler: Er stirbt. Solange du diese Fähigkeit hast, sind der nächste Dorfbewohner links und der nächste rechts von dir vergiftet (auch wenn sie tot sind).',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 39,
    type: 'demon',
    originalScript: 'Sects and Violets',
  },
  vigormortis: {
    id: 'vigormortis',
    icon: '/assets/icons/sects%20n%20violets/Icon_vigormortis.png',
    title: 'Vigor Mortis',
    description: 'Wähle jede Nacht* 1 Spieler: Er stirbt. Von dir getötete Handlanger behalten ihre Fähigkeit und vergiften je den nächsten Dorfbewohner links oder rechts von sich, solange du diese Fähigkeit hast und sie Handlanger bleiben. [-1 Aussenseiter]',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 42,
    type: 'demon',
    originalScript: 'Sects and Violets',
  },
  vortox: {
    id: 'vortox',
    icon: '/assets/icons/sects%20n%20violets/Icon_vortox.png',
    title: 'Vortox',
    description: 'Wähle jede Nacht* 1 Spieler: Er stirbt. Dorfbewohner-Fähigkeiten liefern falsche Informationen. Wenn an einem Tag niemand hingerichtet wird, gewinnt das böse Team',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 40,
    type: 'demon',
    originalScript: 'Sects and Violets',
  },
}
