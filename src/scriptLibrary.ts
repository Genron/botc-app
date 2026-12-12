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

export function useScriptLibrary(template: ScriptFile) {
  const [initial] = useState(() => openLibrary(template));
  const [library, setLibrary] = useState(initial.library);
  const [error, setError] = useState(initial.error);
  const snapshot = useRef(initial.snapshot);
  useEffect(() => {
    if (initial.error) return;
    try {
      if (localStorage.getItem(storageKey) !== snapshot.current) {
        setError('Die Bibliothek wurde in einem anderen Tab geändert. Deine Änderungen bleiben nur in diesem Tab.');
        return;
      }
      const next = JSON.stringify(library);
      if (next !== snapshot.current) localStorage.setItem(storageKey, next);
      snapshot.current = next;
      setError(undefined);
    } catch {
      setError('Speichern fehlgeschlagen. Der lokale Browserspeicher ist voll oder gesperrt. Dein Entwurf bleibt in diesem Tab.');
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
  const draft = library.drafts.find(item => item.id === library.activeId)!;
  return {draft, drafts: library.drafts, updateDraft, newDraft, selectDraft, error};
}
