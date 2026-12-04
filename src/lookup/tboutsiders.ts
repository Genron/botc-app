import {Role, Traveller} from "../lookupMap";

export const tboutsiders: {
  [key: string]: Role | Traveller;
} = {
  butler: {
    id: 'butler',
    icon: '/assets/icons/trouble%20brewing/butler.png',
    title: 'Butler',
    description: 'Wähle jede Nacht 1 Spieler (nicht dich selbst): Morgen darfst du nur abstimmen, wenn er ebenfalls abstimmt.',
    isEvil: false,
    wakeFirst: 53,
    wakeOther: 84,
    type: 'outsider',
    originalScript: 'Trouble Brewing',
  },
  recluse: {
    id: 'recluse',
    icon: '/assets/icons/trouble%20brewing/recluse.png',
    title: 'Einsiedler',
    description: 'Du kannst als böse und als Handlanger oder Monster registrieren, selbst wenn du tot bist.',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 0,
    type: 'outsider',
    originalScript: 'Trouble Brewing',
  },
  saint: {
    id: 'saint',
    icon: '/assets/icons/trouble%20brewing/saint.png',
    title: 'Heiliger',
    description: 'Wenn du durch eine Hinrichtung stirbst, verliert dein Team',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 0,
    type: 'outsider',
    originalScript: 'Trouble Brewing',
  },
  drunk: {
    id: 'drunk',
    icon: '/assets/icons/trouble%20brewing/drunk.png',
    title: 'Trunkenbold',
    description: 'Du weisst nicht, dass du betrunken bist. Du denkst, dass du ein Dorfbewohner bist, aber das bist du nicht',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 0,
    type: 'outsider',
    originalScript: 'Trouble Brewing',
  },
}