import {tbtownsfolk} from "./lookup/tbtownsfolk";
import {tboutsiders} from "./lookup/tboutsiders";
import {tbminions} from "./lookup/tbminions";
import {tbdemons} from "./lookup/tbdemons";
import {xptownsfolk} from "./lookup/xptownsfolk";
import {xpoutsiders} from "./lookup/xpoutsiders";
import {xpminions} from "./lookup/xpminions";
import {xpdemons} from "./lookup/xpdemons";
import {tbtravellers} from "./lookup/tbtravellers";
import {svtravellers} from "./lookup/svtravellers";
import {bmtravellers} from "./lookup/bmtravellers";
import {xptravellers} from "./lookup/xptravellers";
import {bmtownsfolk} from "./lookup/bmtownsfolk";
import {bmminions} from "./lookup/bmminions";
import {bmdemons} from "./lookup/bmdemons";
import {bmoutsiders} from "./lookup/bmoutsiders";
import {svtownsfolk} from "./lookup/svtownsfolk";
import {svoutsiders} from "./lookup/svoutsiders";
import {svminions} from "./lookup/svminions";
import {svdemons} from "./lookup/svdemons";
import wakeOther from "./lookup/othrnights.json";
import wakeFirst from "./lookup/fstnight.json";
import jinxes from "./lookup/jinxes.json";

export function canonicalRoleId(id: string): string {
  return id === 'pit-hag' ? 'pithag' : id;
}

export interface Role {
  id: string;
  icon?: string;
  title: string;
  description: string;
  isEvil: boolean;
  type: 'townsfolk' | 'outsider' | 'minion' | 'demon';
  originalScript: 'Trouble Brewing' | 'Sects and Violets' | 'Bad Moon Rising' | 'Experimentelle';
  wakeFirst?: number;
  wakeOther?: number;
}

export interface Traveller {
  id: string;
  icon: string;
  title: string;
  description: string;
  //isEvil: Alignment;
  type: 'traveller';
  originalScript: 'Trouble Brewing' | 'Sects and Violets' | 'Bad Moon Rising' | 'Experimentelle';
  wakeFirst: number;
  wakeOther: number;
}

export interface Script {
  title: string;
  subtitle: string;
  townsfolk: Role[];
  outsiders: Role[];
  minions: Role[];
  demons: Role[];
  travellers: Traveller[];
  wakeFirst: NightEntry[];
  wakeOther: NightEntry[];
  djinnRules: DjinnRule[];
}

export type NightEntry = Pick<Role, 'id' | 'title' | 'icon'> & {
  type?: (Role | Traveller)['type'];
};

export interface DjinnRule {
  roles: [Role | Traveller, Role | Traveller];
  description: string;
}

function orderNight(entries: NightEntry[], ranks: Partial<Record<string, number>>): NightEntry[] {
  return entries.flatMap(entry => {
    const rank = ranks[entry.id];
    return typeof rank === 'number' ? [{entry, rank}] : [];
  }).sort((a, b) => a.rank - b.rank).map(({entry}) => entry);
}

function getDjinnRules(roles: Array<Role | Traveller>): DjinnRule[] {
  const selectedRoles = new Map(roles.map(role => [role.id, role]));
  const rules = new Map<string, DjinnRule>();

  for (const [firstId, partners] of Object.entries(jinxes)) {
    const first = selectedRoles.get(firstId);
    if (!first) continue;

    for (const [secondId, description] of Object.entries(partners)) {
      const second = selectedRoles.get(secondId);
      if (!second) continue;

      const pair = [firstId, secondId].sort().join('/');
      if (!rules.has(pair)) rules.set(pair, {roles: [first, second], description});
    }
  }

  return Array.from(rules.values());
}

function ToRoles(characters: string[]): [Array<Role | Traveller>, string[]] {
  return characters.reduce((roles: [Array<Role | Traveller>, string[]], character) => {
    const id = canonicalRoleId(character);
    const role = lookupMap[id];
    if (role) {
      roles[0].push(role);
    } else {
      console.warn(`Could not find role ${character}`);
      roles[1].push(character);
    }
    return roles;
  }, [[], []]);
}

export function mapToScript([meta, ...characterNames]: any[]): Script {
  const [roles, err] = ToRoles(characterNames);
  if (err.length) {
    throw new Error(`Following roles are missing and are required to be added to the lookupMap: [${err}]`);
  }

  const minions = roles.filter(r => r.type === 'minion') as Role[];
  const minionInfo = {
    id: 'minioninfo',
    title: 'Handlanger-Info',
  };

  const demons = roles.filter(r => r.type === 'demon') as Role[];
  const demonInfo = {
    id: 'demoninfo',
    title: 'Monster-Info',
  };

  return {
    title: meta.name,
    subtitle: meta.author,
    townsfolk: roles.filter(r => r.type === 'townsfolk') as Role[],
    outsiders: roles.filter(r => r.type === 'outsider') as Role[],
    minions: minions,
    demons: demons,
    travellers: roles.filter(r => r.type === 'traveller') as Traveller[],
    wakeFirst: orderNight([minionInfo, demonInfo, ...roles], wakeFirst),
    wakeOther: orderNight(roles, wakeOther),
    djinnRules: getDjinnRules(roles),
  };
}

export const defaultScript: Script = {
  title: '',
  subtitle: '',
  townsfolk: [],
  outsiders: [],
  minions: [],
  demons: [],
  travellers: [],
  wakeFirst: [],
  wakeOther: [],
  djinnRules: [],
}

export const lookupMap: {
  [key: string]: Role | Traveller;
} = {
  ...tbtownsfolk,
  ...tboutsiders,
  ...tbminions,
  ...tbdemons,
  ...tbtravellers,

  ...svtownsfolk,
  ...svoutsiders,
  ...svminions,
  ...svdemons,
  ...svtravellers,

  ...bmtownsfolk,
  ...bmoutsiders,
  ...bmminions,
  ...bmdemons,
  ...bmtravellers,

  ...xptownsfolk,
  ...xpoutsiders,
  ...xpminions,
  ...xpdemons,
  ...xptravellers,
};
