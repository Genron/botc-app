export interface ScriptDraft {
  id: string;
  name: string;
  author: string;
  roleIds: string[];
}

export type ScriptFile = [{id: '_meta'; name: string; author: string}, ...string[]];

export function canonicalRoleId(id: string): string {
  return id === 'pit-hag' ? 'pithag' : id;
}

export function scriptFileToDraft(id: string, [meta, ...roleIds]: ScriptFile): ScriptDraft {
  return {id, name: meta.name, author: meta.author, roleIds: roleIds.map(canonicalRoleId)};
}

export function draftToScriptFile({name, author, roleIds}: ScriptDraft): ScriptFile {
  return [{id: '_meta', name, author}, ...roleIds];
}
