import {useState} from 'react';
import type {ScriptDraft} from './scriptDraft';

function pdfFilename(name: string) {
  const base = name.trim().replace(/\.pdf$/i, '').replace(/[<>:"/\\|?*]/g, '-').replace(/[. ]+$/, '');
  return (base || 'Charakterblatt') + '.pdf';
}

export function ScriptExport({draft}: {draft: ScriptDraft}) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

  async function download() {
    setStatus('loading');
    try {
      const {renderScriptPdf} = await import('./createScriptDocument');
      const blob = await renderScriptPdf(draft);
      const link = document.createElement('a');
      link.download = pdfFilename(draft.name);
      const url = URL.createObjectURL(blob);
      try {
        link.href = url;
        link.click();
      } finally {
        // Dem Browser Zeit geben, den Download zu übernehmen.
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      }
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  }

  return <>
    <button type="button" disabled={status === 'loading'} onClick={download}>
      {status === 'loading' ? 'PDF wird erstellt …' : 'PDF herunterladen'}
    </button>
    {status === 'error' && <span role="alert">PDF konnte nicht erstellt werden. Bitte erneut versuchen.</span>}
  </>;
}
