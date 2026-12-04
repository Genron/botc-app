import {Role, Traveller} from "../lookupMap";

export const tbtravellers: {
  [key: string]: Role | Traveller;
} = {
  beggar: {
    id: 'beggar',
    icon: '/assets/icons/travellers/Icon_beggar.png',
    title: 'Bettler',
    description: 'Du musst ein Abstimmungs-Token verwenden, um abzustimmen. Wenn ein toter Spieler dir seines gibt, erfährst du seine Gesinnung (gut/böse). Du bist nüchtern und gesund',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Trouble Brewing',
  },
  bureaucrat: {
    id: 'bureaucrat',
    icon: '/assets/icons/travellers/Icon_bureaucrat.png',
    title: 'Bürokrat',
    description: 'Wähle jede Nacht 1 Spieler (nicht dich selbst): Seine Stimme zählt Morgen als 3 Stimmen',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Trouble Brewing',
  },
  gunslinger: {
    id: 'gunslinger',
    icon: '/assets/icons/travellers/Icon_gunslinger.png',
    title: 'Revolverheld',
    description: 'Jeden Tag, nachdem die erste Abstimmung stattgefunden hat, kannst du einen Spieler wählen der abgestimmt hat: Er stirbt',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Trouble Brewing',
  },
  scapegoat: {
    id: 'scapegoat',
    icon: '/assets/icons/travellers/Icon_scapegoat.png',
    title: 'Sündenbock',
    description: 'Wenn ein Spieler deiner Gesinnung (gut/böse) hingerichtet wird, könntest du stattdessen hingerichtet werden',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Trouble Brewing',
  },
  thief: {
    id: 'thief',
    icon: '/assets/icons/travellers/Icon_thief.png',
    title: 'Dieb',
    description: 'Wähle jede Nacht 1 Spieler (nicht dich selbst): Seine Stimme zählt Morgen negativ',
    wakeFirst: 0,
    wakeOther: 0,
    type: 'traveller',
    originalScript: 'Trouble Brewing',
  },
}