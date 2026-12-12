import {useEffect, useRef, useState} from 'react';
import {lookupMap} from './lookupMap';
import {ScriptDraft, ScriptFile, scriptFileToDraft} from './scriptDraft';

const storageKey = 'botc.scriptLibrary';

interface Library {
  version: 1;
  activeId: string;
  drafts: ScriptDraft[];
}

function createDraft(template: ScriptFile) {
  return scriptFileToDraft(crypto.getRandomValues(new Uint32Array(4)).join('-'), template);
}

function validDraft(draft: ScriptDraft) {
  if (!draft || typeof draft.id !== 'string' || !draft.id || typeof draft.name !== 'string' ||
      typeof draft.author !== 'string' || !Array.isArray(draft.roleIds)) return false;
  const ids = new Set(draft.roleIds);
  if (ids.size !== draft.roleIds.length || !draft.roleIds.every(id =>
    typeof id === 'string' && Object.prototype.hasOwnProperty.call(lookupMap, id))) return false;
  const order = draft.pdfOrder;
  return order === undefined || (Array.isArray(order) && order.length === ids.size &&
    new Set(order).size === ids.size && order.every(id => ids.has(id)));
}

function openLibrary(template: ScriptFile): {library: Library; snapshot?: string | null; error?: string} {
  let snapshot: string | null | undefined;
  let error: string | undefined;
  try {
    snapshot = localStorage.getItem(storageKey);
    if (snapshot !== null) {
      const saved = JSON.parse(snapshot);
      if (saved?.version !== 1 || !Array.isArray(saved.drafts) || !saved.drafts.every(validDraft) ||
          new Set(saved.drafts.map((draft: ScriptDraft) => draft.id)).size !== saved.drafts.length ||
          !saved.drafts.some((draft: ScriptDraft) => draft.id === saved.activeId)) throw new Error();
      return {library: saved, snapshot};
    }
  } catch {
    error = 'Die lokale Script-Bibliothek konnte nicht gelesen werden. Änderungen bleiben nur in diesem Tab.';
  }
  const draft = createDraft(template);
  return {library: {version: 1, activeId: draft.id, drafts: [draft]}, snapshot, error};
}

function saveLibrary(library: Library, snapshot: string | null | undefined) {
  try {
    if (localStorage.getItem(storageKey) !== snapshot) return {error: 'conflict'} as const;
    const next = JSON.stringify(library);
    if (next !== snapshot) localStorage.setItem(storageKey, next);
    return {snapshot: next};
  } catch {
    return {error: 'storage'} as const;
  }
}

export function useScriptLibrary(template: ScriptFile) {
  const [initial] = useState(() => openLibrary(template));
  const [library, setLibrary] = useState(initial.library);
  const [error, setError] = useState(initial.error);
  const snapshot = useRef(initial.snapshot);
  useEffect(() => {
    if (initial.error) return;
    const result = saveLibrary(library, snapshot.current);
    if (result.error === 'conflict') {
      setError('Die Bibliothek wurde in einem anderen Tab geändert. Deine Änderungen bleiben nur in diesem Tab.');
    } else if (result.error === 'storage') {
      setError('Speichern fehlgeschlagen. Der lokale Browserspeicher ist voll oder gesperrt. Dein Entwurf bleibt in diesem Tab.');
    } else {
      snapshot.current = result.snapshot;
      setError(undefined);
    }
  }, [library, initial.error]);

  function updateDraft(update: (draft: ScriptDraft) => ScriptDraft) {
    setLibrary(current => ({...current, drafts: current.drafts.map(draft =>
      draft.id === current.activeId ? update(draft) : draft)}));
  }
  function newDraft(file: ScriptFile = template) {
    const draft = createDraft(file);
    setLibrary(current => ({...current, activeId: draft.id, drafts: [...current.drafts, draft]}));
  }
  function selectDraft(id: string) {
    setLibrary(current => ({...current, activeId: id}));
  }

  function deleteDraft(id: string) {
    if (id !== library.activeId) {
      setError('Die Auswahl hat sich geändert. Bitte bestätige das Löschen erneut.');
      return false;
    }
    if (initial.error) {
      setError('Das Script konnte nicht gelöscht werden. Die lokale Script-Bibliothek konnte nicht gelesen werden.');
      return false;
    }

    const drafts = library.drafts.filter(draft => draft.id !== id);
    if (drafts.length === 0) drafts.push(createDraft(template));
    const next = {...library, drafts, activeId: drafts[0].id};
    // Erst nach erfolgreichem Speichern verschwindet das Script aus dem Editor.
    const result = saveLibrary(next, snapshot.current);
    if (result.error) {
      const reason = result.error === 'conflict'
        ? 'Die Bibliothek wurde in einem anderen Tab geändert.'
        : 'Der lokale Browserspeicher ist voll oder gesperrt.';
      setError(`Das Script konnte nicht gelöscht werden. ${reason}`);
      return false;
    }

    snapshot.current = result.snapshot;
    setLibrary(next);
    setError(undefined);
    return true;
  }

  const draft = library.drafts.find(item => item.id === library.activeId)!;
  return {draft, drafts: library.drafts, updateDraft, newDraft, selectDraft, deleteDraft, error};
}
