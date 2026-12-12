import {useState} from 'react';
import {ActionDropdown} from './ActionDropdown';
import {draftToScriptFile, ScriptDraft} from './scriptDraft';

function download(blob: Blob, name: string, format: 'json' | 'pdf') {
  const base = name.trim().replace(/\.(pdf|json)$/i, '').replace(/[<>:"/\\|?*]/g, '-').replace(/[. ]+$/, '');
  const link = document.createElement('a');
  link.download = (base || (format === 'pdf' ? 'Charakterblatt' : 'Script')) + '.' + format;
  const url = URL.createObjectURL(blob);
  try {
    link.href = url;
    link.click();
  } finally {
    // Dem Browser Zeit geben, den Download zu übernehmen.
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
}

const errors = {
  json: 'JSON konnte nicht heruntergeladen werden.',
  pdf: 'PDF konnte nicht erstellt werden. Bitte erneut versuchen.',
  copy: 'Zugriff auf die Zwischenablage fehlgeschlagen. Bitte die Browserberechtigung prüfen.',
};

export function ScriptExport({draft}: {draft: ScriptDraft}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{role: 'alert' | 'status'; text: string}>();

  async function exportDraft(action: keyof typeof errors) {
    setBusy(true);
    try {
      if (action === 'pdf') {
        const {renderScriptPdf} = await import('./createScriptDocument');
        download(await renderScriptPdf(draft), draft.name, 'pdf');
      } else {
        const json = JSON.stringify(draftToScriptFile(draft), null, 2);
        if (action === 'copy') {
          await navigator.clipboard.writeText(json);
          setMessage({role: 'status', text: 'JSON in die Zwischenablage kopiert.'});
        } else {
          download(new Blob([json], {type: 'application/json'}), draft.name, 'json');
        }
      }
    } catch {
      setMessage({role: 'alert', text: errors[action]});
    } finally {
      setBusy(false);
    }
  }

  return <>
    <ActionDropdown label="Export" busy={busy} onOpen={() => setMessage(undefined)} options={[
      {label: 'JSON als Datei', run: () => exportDraft('json')},
      {label: 'PDF als Datei', run: () => exportDraft('pdf')},
      {label: 'JSON in die Zwischenablage', run: () => exportDraft('copy')},
    ]}/>
    {message && <span className="action-message" role={message.role}>{message.text}</span>}
  </>;
}
