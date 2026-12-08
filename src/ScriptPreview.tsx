import {PDFViewer} from '@react-pdf/renderer';
import {draftToPdfScript, ScriptDraft} from './scriptDraft';
import {CharacterSheet} from './sheets/CharacterSheet';

export default function ScriptPreview({draft}: {draft: ScriptDraft}) {
  return <PDFViewer className="script-preview">
    <CharacterSheet script={draftToPdfScript(draft)}/>
  </PDFViewer>;
}
