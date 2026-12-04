import {Role, Traveller} from "../lookupMap";

export const svdemons: {
  [key: string]: Role | Traveller;
} = {
  fanggu: {
    id: 'fanggu',
    icon: '/assets/icons/sects%20n%20violets/Icon_fanggu.png',
    title: 'Fang Gu',
    description: 'Wähle jede Nacht* 1 Spieler: Er stirbt. Der 1. Aussenseiter, den du wählst wird zu einem bösen Fang Gu und du stirbst stattdessen [+1 Aussenseiter]',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 38,
    type: 'demon',
    originalScript: 'Sects and Violets',
  },
  nodashii: {
    id: 'nodashii',
    icon: '/assets/icons/sects%20n%20violets/Icon_nodashii.png',
    title: 'Nodashii',
    description: 'Wähle jede Nacht* 1 Spieler: Er stirbt. Deine 2 Dorfbewohner-Nachbarn sind vergiftet',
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
    description: 'Wähle jede Nacht* 1 Spieler: Er stirbt. Handlanger die du tötest, behalten ihre Fähigkeiten und vergiften 1 benachbarten Dorfbewohner [-1 Aussenseiter]',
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