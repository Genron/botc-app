import {PDFViewer} from '@react-pdf/renderer';
import type {ScriptDraft} from './scriptDraft';
import {createScriptDocument} from './createScriptDocument';

export default function ScriptPreview({draft}: {draft: ScriptDraft}) {
  return <PDFViewer className="script-preview">
    {createScriptDocument(draft)}
  </PDFViewer>;
}
