import {Role, Traveller} from "../lookupMap";

export const xptravellers: {
  [key: string]: Role | Traveller;
} = {
  cacklejack: {
    id: 'cacklejack',
    icon: '/assets/icons/travellers/Icon_cacklejack.png',
    title: 'Cacklejack',
    description: 'Wähle jeden Tag 1 Spieler: ein anderer Spieler wechselt heute Nacht den Charakter',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Experimentelle',
  },
  gangster: {
    id: 'gangster',
    icon: '/assets/icons/travellers/Icon_gangster.png',
    title: 'Gangster',
    description: 'Einmal pro Tag kannst du einen lebenden Nachbarn töten, wenn dein anderer lebender Nachbar zustimmt',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Experimentelle',
  },
  gnome: {
    id: 'gnome',
    icon: '/assets/icons/travellers/Icon_gnome.png',
    title: 'Gnom',
    description: 'Alle Spieler erfahren einen Spieler, der auf deiner Seite ist (gut/böse). Du kannst jeden töten, der ihn nominiert',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Experimentelle',
  },
}