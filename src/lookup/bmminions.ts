import {Role, Traveller} from "../lookupMap";

export const bmminions: {
  [key: string]: Role | Traveller;
} = {
  assassin: {
    id: 'assassin',
    icon: '/assets/icons/bad%20moon%20rising/Icon_assassin.png',
    title: 'Assassine',
    description: 'Wähle einmal pro Spiel, nachts*, 1 Spieler: Er stirbt, auch wenn er aus irgendeinem Grund nicht könnte',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 49,
    type: 'minion',
    originalScript: 'Bad Moon Rising',
  },
  devilsadvocate: {
    id: 'devilsadvocate',
    icon: '/assets/icons/bad%20moon%20rising/Icon_devilsadvocate.png',
    title: 'Advocatus Diaboli',
    description: 'Wähle jede Nacht 1 Spieler (einen anderen als am Vortag): Wird er Morgen hingerichtet, stirbt er nicht',
    isEvil: true,
    wakeFirst: 35,
    wakeOther: 19,
    type: 'minion',
    originalScript: 'Bad Moon Rising',
  },
  godfather: {
    id: 'godfather',
    icon: '/assets/icons/bad%20moon%20rising/Icon_godfather.png',
    title: 'Pate',
    description: 'In der 1. Nacht erfährst du, welche Aussenseiter im Spiel sind. Wenn am Tag einer stirbt, wähle heute Nacht 1 Spieler: Er stirbt [+/-1 Aussenseiter]',
    isEvil: true,
    wakeFirst: 33,
    wakeOther: 50,
    type: 'minion',
    originalScript: 'Bad Moon Rising',
  },
  mastermind: {
    id: 'mastermind',
    icon: '/assets/icons/bad%20moon%20rising/Icon_mastermind.png',
    title: 'Strippenzieher',
    description: 'Wenn das Monster hingerichtet wird (das Spiel endet), spielt für 1 weiteren Tag. Wenn dann ein Spieler hingerichtet wird, verliert sein Team',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 0,
    type: 'minion',
    originalScript: 'Bad Moon Rising',
  },
}