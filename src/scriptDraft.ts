import {canonicalRoleId, lookupMap, Role, Traveller} from './lookupMap';

export {canonicalRoleId} from './lookupMap';

export interface ScriptDraft {
  id: string;
  name: string;
  author: string;
  roleIds: string[];
}

export type ScriptFile = [{id: '_meta'; name: string; author: string}, ...string[]];

export const groups: {type: (Role | Traveller)['type']; title: string; target?: number}[] = [
  {type: 'townsfolk', title: 'Dorfbewohner', target: 13},
  {type: 'outsider', title: 'Aussenseiter', target: 4},
  {type: 'minion', title: 'Handlanger', target: 4},
  {type: 'demon', title: 'Monster', target: 4},
  {type: 'traveller', title: 'Reisende'},
];

export function sortRoleIds(ids: readonly string[]): string[] {
  return [...ids].sort((first, second) => {
    const a = lookupMap[canonicalRoleId(first)];
    const b = lookupMap[canonicalRoleId(second)];
    const groupOrder = groups.findIndex(group => group.type === a?.type) -
      groups.findIndex(group => group.type === b?.type);
    return groupOrder || (a?.title ?? first).localeCompare(b?.title ?? second, 'de') || first.localeCompare(second);
  });
}

export function scriptFileToDraft(id: string, [meta, ...roleIds]: ScriptFile): ScriptDraft {
  return {id, name: meta.name, author: meta.author, roleIds: sortRoleIds(roleIds.map(canonicalRoleId))};
}

export function draftToScriptFile({name, author, roleIds}: ScriptDraft): ScriptFile {
  return [{id: '_meta', name, author}, ...sortRoleIds(roleIds)];
}
