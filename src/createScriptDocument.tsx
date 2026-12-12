import {draftToPdfScript, ScriptDraft} from './scriptDraft';
import {CharacterSheet} from './sheets/CharacterSheet';

export function createScriptDocument(draft: ScriptDraft) {
  return <CharacterSheet script={draftToPdfScript(draft)}/>;
}
