import {Role, Traveller} from "../lookupMap";

export const svtravellers: {
  [key: string]: Role | Traveller;
} = {
  butcher: {
    id: 'butcher',
    icon: '/assets/icons/travellers/Icon_butcher.png',
    title: 'Metzger',
    description: 'Jeden Tag darfst du nach der ersten Hinrichtung erneut nominieren.',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Sects and Violets',
  },
  bonecollector: {
    id: 'bonecollector',
    icon: '/assets/icons/travellers/Icon_bonecollector.png',
    title: 'Knochensammler',
    description: 'Wähle einmal pro Spiel, nachts*, 1 toten Spieler: Er erhält seine Fähigkeit bis zur Abenddämmerung zurück.',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Sects and Violets',
  },
  harlot: {
    id: 'harlot',
    icon: '/assets/icons/travellers/Icon_harlot.png',
    title: 'Flittchen',
    description: 'Wähle jede Nacht* 1 lebenden Spieler: Stimmt er zu, erfährst du seinen Charakter, aber ihr könntet beide sterben.',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Sects and Violets',
  },
  barista: {
    id: 'barista',
    icon: '/assets/icons/travellers/Icon_barista.png',
    title: 'Barista',
    description: 'Jede Nacht gilt für 1 Spieler bis zur Abenddämmerung: Entweder ist er nüchtern und gesund und erhält wahre Informationen, oder seine Fähigkeit funktioniert zweimal. Er erfährt, was zutrifft.',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Sects and Violets',
  },
  deviant: {
    id: 'deviant',
    icon: '/assets/icons/travellers/Icon_deviant.png',
    title: 'Sonderling',
    description: 'Wenn du heute lustig warst, kannst du durch ein Exil nicht sterben.',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Sects and Violets',
  },
}