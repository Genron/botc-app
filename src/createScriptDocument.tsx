import {pdf} from '@react-pdf/renderer';
import {draftToPdfScript, ScriptDraft} from './scriptDraft';
import {CharacterSheet} from './sheets/CharacterSheet';

export function createScriptDocument(draft: ScriptDraft) {
  return <CharacterSheet script={draftToPdfScript(draft)}/>;
}

export function renderScriptPdf(draft: ScriptDraft) {
  return pdf(createScriptDocument(draft)).toBlob();
}
