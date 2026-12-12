import {useRef, useState} from 'react';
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
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{role: 'alert' | 'status'; text: string}>();

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  async function exportDraft(action: keyof typeof errors) {
    close();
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
    <div className="script-export" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (open && event.key === 'Escape') close();
    }}>
      <button ref={trigger} disabled={busy} aria-expanded={open} onClick={() => {
        trigger.current?.focus();
        setMessage(undefined);
        setOpen(!open);
      }}>Export <span aria-hidden="true">▾</span></button>
      {open && <div className="export-options" role="group" aria-label="Export" onMouseDown={e => e.preventDefault()}>
        <button onClick={() => exportDraft('json')}>JSON als Datei</button>
        <button onClick={() => exportDraft('pdf')}>PDF als Datei</button>
        <button onClick={() => exportDraft('copy')}>JSON in die Zwischenablage</button>
      </div>}
    </div>
    {message && <span className="export-message" role={message.role}>{message.text}</span>}
  </>;
}
