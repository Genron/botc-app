import {Role, Traveller} from "../lookupMap";

export const tbminions: {
  [key: string]: Role | Traveller;
} = {
  scarletwoman: {
    id: 'scarletwoman',
    icon: '/assets/icons/trouble%20brewing/scarletwoman.png',
    title: 'Scharlachrote Frau',
    description: 'Wenn 5 oder mehr Spieler am Leben sind und das Monster stirbt, wirst du zum Monster (Reisende zählen nicht)',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 26,
    type: 'minion',
    originalScript: 'Trouble Brewing',
  },
  baron: {
    id: 'baron',
    icon: '/assets/icons/trouble%20brewing/baron.png',
    title: 'Baron',
    description: 'Es sind zusätzliche Aussenseiter im Spiel [+2 Aussenseiter]',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 0,
    type: 'minion',
    originalScript: 'Trouble Brewing',
  },
  poisoner: {
    id: 'poisoner',
    icon: '/assets/icons/trouble%20brewing/poisoner.png',
    title: 'Giftmischer',
    description: 'Wähle jede Nacht 1 Spieler: Er ist bis zum Beginn der nächsten Nacht vergiftet.',
    isEvil: true,
    wakeFirst: 28,
    wakeOther: 10,
    type: 'minion',
    originalScript: 'Trouble Brewing',
  },
  spy: {
    id: 'spy',
    icon: '/assets/icons/trouble%20brewing/spy.png',
    title: 'Spion',
    description: 'Jede Nacht siehst du das Grimoire. Du kannst als gut und als Dorfbewohner oder Aussenseiter registrieren, selbst wenn du tot bist.',
    isEvil: true,
    wakeFirst: 67,
    wakeOther: 85,
    type: 'minion',
    originalScript: 'Trouble Brewing',
  },
}