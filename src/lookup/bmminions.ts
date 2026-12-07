import {Role, Traveller} from "../lookupMap";

export const bmminions: {
  [key: string]: Role | Traveller;
} = {
  assassin: {
    id: 'assassin',
    icon: '/assets/icons/bad%20moon%20rising/Icon_assassin.png',
    title: 'Meuchelmörder',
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
    title: 'Teufelsadvokat',
    description: 'Wähle jede Nacht 1 lebenden Spieler (einen anderen als in der vorigen Nacht): Falls er morgen hingerichtet wird, stirbt er dabei nicht.',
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
    description: 'In der 1. Nacht erfährst du, welche Aussenseiter im Spiel sind. Wenn am Tag einer von ihnen gestorben ist, wähle heute Nacht 1 Spieler: Er stirbt. [-1 oder +1 Aussenseiter]',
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
    description: 'Wenn das Monster durch Hinrichtung stirbt und das Spiel dadurch enden würde, spielt 1 weiteren Tag. Wird dann ein Spieler hingerichtet, verliert sein Team.',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 0,
    type: 'minion',
    originalScript: 'Bad Moon Rising',
  },
}