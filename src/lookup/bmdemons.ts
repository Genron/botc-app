import {Role, Traveller} from "../lookupMap";

export const bmdemons: {
  [key: string]: Role | Traveller;
} = {
  po: {
    id: 'po',
    icon: '/assets/icons/bad%20moon%20rising/Icon_po.png',
    title: 'Po',
    description: 'Du kannst jede Nacht* 1 Spieler wählen: Er stirbt. Wählst du niemanden, wähle in der nächsten Nacht 3 Spieler',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 37,
    type: 'demon',
    originalScript: 'Bad Moon Rising',
  },
  pukka: {
    id: 'pukka',
    icon: '/assets/icons/bad%20moon%20rising/Icon_pukka.png',
    title: 'Pukka',
    description: 'Wähle jede Nacht 1 Spieler: Er wird sofort vergiftet. Der zuvor von dir vergiftete Spieler stirbt. Nach diesem Angriff endet seine Vergiftung durch dich, auch wenn er überlebt.',
    isEvil: true,
    wakeFirst: 42,
    wakeOther: 35,
    type: 'demon',
    originalScript: 'Bad Moon Rising',
  },
  shabaloth: {
    id: 'shabaloth',
    icon: '/assets/icons/bad%20moon%20rising/Icon_shabaloth.png',
    title: 'Shabaloth',
    description: 'Wähle jede Nacht* 2 Spieler: Sie sterben. Ein toter Spieler, den du in der vorigen Nacht gewählt hast, könnte wiederbelebt werden.',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 36,
    type: 'demon',
    originalScript: 'Bad Moon Rising',
  },
  zombuul: {
    id: 'zombuul',
    icon: '/assets/icons/bad%20moon%20rising/Icon_zombuul.png',
    title: 'Zombuul',
    description: 'Jede Nacht*, wenn heute niemand gestorben ist, wähle 1 Spieler: Er stirbt. Das erste Mal, wenn du stirbst, überlebst du, aber registrierst als tot',
    isEvil: true,
    wakeFirst: 0,
    wakeOther: 34,
    type: 'demon',
    originalScript: 'Bad Moon Rising',
  },
}