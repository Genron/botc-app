import {canonicalRoleId, lookupMap, mapToScript, Role, Traveller} from './lookupMap';

export {canonicalRoleId} from './lookupMap';

export interface ScriptDraft {
  id: string;
  name: string;
  author: string;
  roleIds: string[];
  pdfOrder?: string[];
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

export function moveRole(draft: ScriptDraft, id: string, target: string, after: boolean): ScriptDraft {
  const order = draft.pdfOrder ?? draft.roleIds;
  if (id === target || !order.includes(id) || !order.includes(target) ||
      lookupMap[id].type !== lookupMap[target].type) return draft;
  const pdfOrder = order.filter(role => role !== id);
  pdfOrder.splice(pdfOrder.indexOf(target) + Number(after), 0, id);
  return {...draft, pdfOrder};
}

export function toggleDraftRole(draft: ScriptDraft, id: string): ScriptDraft {
  const removing = draft.roleIds.includes(id);
  const toggle = (ids: string[]) => removing ? ids.filter(role => role !== id) : [...ids, id];
  return {...draft, roleIds: sortRoleIds(toggle(draft.roleIds)), pdfOrder: draft.pdfOrder && toggle(draft.pdfOrder)};
}

export function draftToPdfScript({name, author, roleIds, pdfOrder}: ScriptDraft) {
  return mapToScript([{name, author}, ...(pdfOrder ?? roleIds)]);
}
