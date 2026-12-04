import {Role, Traveller} from "../lookupMap";

export const bmtravellers: {
  [key: string]: Role | Traveller;
} = {
  apprentice: {
    id: 'apprentice',
    icon: '/assets/icons/travellers/Icon_apprentice.png',
    title: 'Lehrling',
    description: 'In deiner 1. Nacht erhältst du eine Dorfbewohner-Fähigkeit (wenn gut) oder eine Handlanger-Fähigkeit (wenn böse)',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Bad Moon Rising',
  },
  matron: {
    id: 'matron',
    icon: '/assets/icons/travellers/Icon_matron.png',
    title: 'Matrone',
    description: 'Die Spieler können ihre Sitzplätze nicht verlassen. Jeden Tag kannst du bis zu 3x die Sitzplätze von 2 Spielern tauschen',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Bad Moon Rising',
  },
  voudon: {
    id: 'voudon',
    icon: '/assets/icons/travellers/Icon_voudon.png',
    title: 'Voudon',
    description: 'Nur du und die Toten können abstimmen. Sie brauchen dafür kein Abstimmungs-Token. Eine 50%-Mehrheit ist nicht erforderlich',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Bad Moon Rising',
  },
  judge: {
    id: 'judge',
    icon: '/assets/icons/travellers/Icon_judge.png',
    title: 'Richter',
    description: 'Einmal pro Spiel, wenn ein anderer Spieler nominiert hat, kannst du den Ausgang einer Abstimmung entscheiden',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Bad Moon Rising',
  },
  bishop: {
    id: 'bishop',
    icon: '/assets/icons/travellers/Icon_bishop.png',
    title: 'Bischof',
    description: 'Nur der Geschichtenerzähler kann nominieren. Mindestens 1 gegnerischer Spieler muss jeden Tag nominiert werden',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Bad Moon Rising',
  },
}