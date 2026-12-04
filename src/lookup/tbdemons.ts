import {Role, Traveller} from "../lookupMap";

export const tbdemons: {
  [key: string]: Role | Traveller;
} = {
  imp: {
    id: 'imp',
    icon: '/assets/icons/trouble%20brewing/imp.png',
    title: 'Imp',
    description: 'Wähle jede Nacht* 1 Spieler: Er stirbt. Wenn du dich auf diese Weise selbst tötest, wird ein Handlanger zum Imp',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 33,
    type: 'demon',
    originalScript: 'Trouble Brewing',
  },
}