import {Role, Traveller} from "../lookupMap";

export const bmoutsiders: {
  [key: string]: Role | Traveller;
} = {
  goon: {
    id: 'goon',
    icon: '/assets/icons/bad%20moon%20rising/Icon_goon.png',
    title: 'Schläger',
    description: 'Jede Nacht ist der erste Spieler, der dich mit seiner Fähigkeit wählt, bis zum Beginn der nächsten Nacht betrunken. Du nimmst seine Gesinnung an.',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 0,
    type: 'outsider',
    originalScript: 'Bad Moon Rising',
  },
  lunatic: {
    id: 'lunatic',
    icon: '/assets/icons/bad%20moon%20rising/Icon_lunatic.png',
    title: 'Wahnsinniger',
    description: 'Du denkst, du bist das Monster, aber du bist es nicht. Das Monster weiss, wer du bist und wen du in der Nacht wählst',
    isEvil: false,
    wakeFirst: 17,
    wakeOther: 28,
    type: 'outsider',
    originalScript: 'Bad Moon Rising',
  },
  moonchild: {
    id: 'moonchild',
    icon: '/assets/icons/bad%20moon%20rising/Icon_moonchild.png',
    title: 'Mondkind',
    description: 'Wenn du erfährst, dass du gestorben bist, wähle öffentlich 1 lebenden Spieler: Ist er gut, stirbt er heute Nacht',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 65,
    type: 'outsider',
    originalScript: 'Bad Moon Rising',
  },
  tinker: {
    id: 'tinker',
    icon: '/assets/icons/bad%20moon%20rising/Icon_tinker.png',
    title: 'Bastler',
    description: 'Du könntest jederzeit sterben',
    isEvil: false,
    wakeFirst: 0,
    wakeOther: 64,
    type: 'outsider',
    originalScript: 'Bad Moon Rising',
  },
}