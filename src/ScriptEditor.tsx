import {DragEvent, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore} from 'react';
import {lookupMap, Role, Traveller} from './lookupMap';
import {groups, moveRole, parseScriptFile, ScriptFile, toggleDraftRole} from './scriptDraft';
import {useScriptLibrary} from './scriptLibrary';
import {ActionDropdown} from './ActionDropdown';
import {ScriptExport} from './ScriptExport';

type Character = Role | Traveller;
const characters = Object.values(lookupMap).sort((a, b) => a.title.localeCompare(b.title, 'de'));

const editions = ['Trouble Brewing', 'Bad Moon Rising', 'Sects and Violets', 'Experimentelle', 'Homebrew'];
type RoleFilter = Character['type'] | 'all' | 'fabled' | 'loric';
type CatalogSelection = Character['type'] | 'all' | undefined;

// Match the breakpoint for the catalog overlay in App.css.
const narrowCatalogLayout = '(max-width: 56rem)';

function subscribeToCatalogLayout(onChange: () => void) {
  const layout = window.matchMedia?.(narrowCatalogLayout);
  layout?.addEventListener('change', onChange);
  return () => layout?.removeEventListener('change', onChange);
}

function hasRoomBesideRoster() {
  return window.matchMedia?.(narrowCatalogLayout).matches === false;
}

function CharacterCatalog({roleIds, category, focusOnOpen, onCategoryChange, onToggle, onClose}: {
  category: RoleFilter;
  focusOnOpen: boolean;
  onCategoryChange: (category: RoleFilter) => void;
  roleIds: string[];
  onToggle: (id: string) => void;
  onClose: () => void;
}) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [enabledEditions, setEnabledEditions] = useState(() => editions.filter(edition => edition !== 'Trouble Brewing'));
  const words = query.toLocaleLowerCase('de').trim().split(/\s+/);
  const matches = characters.filter(role => {
    const text = (role.title + ' ' + role.description).toLocaleLowerCase('de');
    return (category === 'all' || category === role.type) &&
      enabledEditions.includes(role.originalScript) && words.every(word => text.includes(word));
  });
  useLayoutEffect(() => {
    if (!focusOnOpen) return;
    const catalog = closeButton.current?.closest('aside');
    const overlay = catalog && getComputedStyle(catalog).position === 'fixed';
    (overlay ? closeButton.current : search.current)?.focus({preventScroll: true});
  }, [focusOnOpen]);

  return <aside id="catalog" aria-labelledby="catalog-title" onKeyDown={e => {
    if (e.key === 'Escape') onClose();
  }}>
    <div className="catalog-heading"><h2 id="catalog-title">Rollenkatalog</h2>
      <button ref={closeButton} onClick={onClose} aria-label="Rollenkatalog schließen">×</button></div>
    <label className="type-filter">Rollentyp
      <select value={category} onChange={e => onCategoryChange(e.target.value as RoleFilter)}>
        <option value="all">Alle Rollen</option>
        {groups.map(group => <option key={group.type} value={group.type}>{group.title}</option>)}
        <option value="fabled">Legenden</option>
        <option value="loric">Loric</option>
      </select>
    </label>
    <fieldset className="edition-filter"><legend>Editionen</legend>
      {editions.map(edition => <label key={edition}>
        <input type="checkbox" checked={enabledEditions.includes(edition)} onChange={e => {
          const checked = e.target.checked;
          setEnabledEditions(current => checked ? [...current, edition] : current.filter(value => value !== edition));
        }}/>{edition}
      </label>)}
    </fieldset>
    <input ref={search} type="search" aria-label="Rolle suchen" placeholder="Name oder Fähigkeit suchen" value={query}
      onChange={e => setQuery(e.target.value)}/>
    <div className="catalog-list">
      {groups.map(({type, title}) => {
        const roles = matches.filter(role => role.type === type);
        return roles.length > 0 && <div key={type}>
          <h3>{title}</h3>
          {roles.map(role => <button className="catalog-role" key={role.id}
            aria-pressed={roleIds.includes(role.id)} onClick={() => onToggle(role.id)}>
            {role.icon && <img src={process.env.PUBLIC_URL + role.icon} alt="" loading="lazy"/>}
            {role.title}{roleIds.includes(role.id) && <span aria-hidden="true">✓</span>}
          </button>)}
        </div>;
      })}
      {!matches.length && <p>Keine passende Rolle gefunden.</p>}
    </div>
  </aside>;
}

function balance(count: number, target: number) {
  if (count === target) return 'Ziel erreicht';
  if (count > target) return `${count - target} zu viel`;
  return target - count === 1 ? '1 fehlt' : `${target - count} fehlen`;
}

function dropAfter(event: DragEvent<HTMLLIElement>) {
  const {top, height} = event.currentTarget.getBoundingClientRect();
  return event.clientY > top + height / 2;
}

function ScriptRoster({roleIds, openCategory, onCatalogToggle, onRemove, onMove}: {
  roleIds: string[];
  openCategory: CatalogSelection;
  onCatalogToggle: (type: Character['type'], button: HTMLButtonElement) => void;
  onRemove: (id: string) => void;
  onMove: (id: string, target: string, after: boolean) => void;
}) {
  const [dragged, setDragged] = useState<Character>();
  const [marker, setMarker] = useState<{id: string; after: boolean}>();
  function endDrag() {
    setDragged(undefined);
    setMarker(undefined);
  }
  const characters = roleIds.map(id => lookupMap[id]);
  return <div className="roster">
    {groups.map(({type, title, target}) => {
      const roles = characters.filter(role => role.type === type);
      return <section key={type} aria-labelledby={`group-${type}`}>
        <h2 className="divider" id={`group-${type}`}>
          {title}<span className="divider-line"/>
          <span aria-live="polite" aria-atomic="true" className={target && roles.length !== target ? 'off-target' : ''}>
            {target ? `${roles.length}/${target} · ${balance(roles.length, target)}` : roles.length}
          </span>
        </h2>
        <ul>{roles.map(role => <li key={role.id}
          className={marker?.id === role.id ? (marker.after ? 'drop-after' : 'drop-before') : undefined}
          onDragOver={event => {
            if (dragged?.type !== type || dragged.id === role.id) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = 'move';
            setMarker({id: role.id, after: dropAfter(event)});
          }}
          onDragLeave={event => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setMarker(undefined);
          }}
          onDrop={event => {
            if (!dragged || dragged.type !== type) return;
            event.preventDefault();
            onMove(dragged.id, role.id, dropAfter(event));
            endDrag();
          }}>
          <button draggable title="Zum Verschieben innerhalb der Kategorie ziehen"
            onDragStart={event => {
              event.dataTransfer.effectAllowed = 'move';
              event.dataTransfer.setData('text/plain', role.id);
              setDragged(role);
            }} onDragEnd={endDrag}
            aria-label={`${role.title} entfernen`} onClick={() => onRemove(role.id)}>
            <span className="token">{role.icon && <img src={process.env.PUBLIC_URL + role.icon} alt="" draggable={false}/>}</span>
            <span><strong>{role.title}</strong><span className="ability">{role.description}</span></span>
          </button>
        </li>)}</ul>
        <button className="add-role" aria-expanded={openCategory === type}
          aria-controls={openCategory ? 'catalog' : undefined}
          onClick={e => onCatalogToggle(type, e.currentTarget)}>
          <span aria-hidden="true">＋</span> {title} hinzufügen
        </button>
      </section>;
    })}
  </div>;
}

function ScriptImport({onImport}: {onImport: (file: ScriptFile) => void}) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();
  const [reading, setReading] = useState(false);

  function importText(text: string) {
    let script: ScriptFile;
    try {
      script = parseScriptFile(text);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Der Import ist fehlgeschlagen.');
      return;
    }
    onImport(script);
  }

  function readFile(file: File) {
    setError(undefined);
    setReading(true);
    const reader = new FileReader();
    reader.onerror = () => setError('Die Datei konnte nicht gelesen werden.');
    reader.onloadend = () => setReading(false);
    reader.onload = () => importText(String(reader.result));
    reader.readAsText(file);
  }

  async function readClipboard() {
    if (!navigator.clipboard?.readText) {
      setError('Dieser Browser kann hier die Zwischenablage nicht lesen. Bitte eine JSON-Datei auswählen.');
      return;
    }
    setReading(true);
    let text: string;
    try {
      text = await navigator.clipboard.readText();
    } catch {
      setError('Zugriff auf die Zwischenablage fehlgeschlagen. Bitte die Browserberechtigung prüfen.');
      return;
    } finally {
      setReading(false);
    }
    if (!text.trim()) {
      setError('Die Zwischenablage ist leer oder enthält keinen Text.');
      return;
    }
    importText(text);
  }

  return <>
    <ActionDropdown label="Import" busy={reading} onOpen={() => setError(undefined)} options={[
      {label: 'JSON aus Datei', run: () => input.current?.click()},
      {label: 'JSON aus der Zwischenablage', run: readClipboard},
    ]}/>
    <input hidden ref={input} type="file" aria-label="Script-Datei" accept=".json,application/json"
      onChange={event => {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (file) readFile(file);
      }}/>
    {error && <span className="action-message" role="alert">{error}</span>}
  </>;
}

function scriptLabel(name: string) {
  return name.trim() ? name : 'Ohne Namen';
}

function Editor({template}: {template: ScriptFile}) {
  const {draft, drafts, updateDraft, newDraft, selectDraft, deleteDraft, error} = useScriptLibrary(template);
  const [catalogSelection, setCatalogSelection] = useState<Character['type'] | 'auto' | 'closed'>('auto');
  const hasRoom = useSyncExternalStore(subscribeToCatalogLayout, hasRoomBesideRoster);
  const openCategory = catalogSelection === 'auto' ? (hasRoom ? 'all' : undefined) :
    catalogSelection === 'closed' ? undefined : catalogSelection;
  const [category, setCategory] = useState<RoleFilter>('all');
  const [deleteCandidate, setDeleteCandidate] = useState<{id: string; name: string}>();
  const deleteDialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const workspace = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const catalogOpen = openCategory !== undefined;

  useLayoutEffect(() => {
    const toolbar = header.current;
    const region = workspace.current;
    if (!catalogOpen || !toolbar || !region) return;

    const updateCatalogBounds = () => {
      const headerBottom = Math.max(0, toolbar.getBoundingClientRect().bottom);
      region.style.setProperty('--header-bottom', `${headerBottom}px`);
    };
    updateCatalogBounds();
    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(updateCatalogBounds);
    resize?.observe(toolbar);
    window.addEventListener('resize', updateCatalogBounds);
    window.addEventListener('scroll', updateCatalogBounds, {passive: true});
    return () => {
      resize?.disconnect();
      window.removeEventListener('resize', updateCatalogBounds);
      window.removeEventListener('scroll', updateCatalogBounds);
    };
  }, [catalogOpen]);

  useLayoutEffect(() => {
    if (deleteCandidate) deleteDialog.current?.showModal();
  }, [deleteCandidate]);

  function toggleCatalog(type: Character['type'], button: HTMLButtonElement) {
    if (openCategory === type) {
      closeCatalog();
      return;
    }
    opener.current = button;
    setCategory(type);
    setCatalogSelection(type);
  }
  function closeCatalog() {
    setCatalogSelection('closed');
    opener.current?.focus();
  }
  function resetCatalog() {
    setCatalogSelection(current => current === 'auto' ? current : 'closed');
  }
  function toggleRole(id: string) {
    updateDraft(current => toggleDraftRole(current, id));
  }
  return <main className="script-editor">
    <header ref={header}><h1>Script-Editor</h1>
      <ActionDropdown label={scriptLabel(draft.name)} groupLabel="Script auswählen" options={drafts.map(item => ({
        id: item.id,
        label: scriptLabel(item.name),
        current: item.id === draft.id,
        run: () => {
          selectDraft(item.id);
          resetCatalog();
        },
      }))}/>
      <button onClick={() => {
        newDraft();
        resetCatalog();
      }}>Neues Script</button>
      <button aria-haspopup="dialog" onClick={() => {
        setDeleteCandidate({id: draft.id, name: scriptLabel(draft.name)});
      }}>Script löschen</button>
      <ScriptImport onImport={file => {
        newDraft(file);
        resetCatalog();
      }}/>
      <ScriptExport key={draft.id} draft={draft}/>
    </header>
    <dialog ref={deleteDialog} className="delete-script-dialog" aria-labelledby="delete-script-title"
      onClose={() => setDeleteCandidate(undefined)}>
      <h2 id="delete-script-title">Script „{deleteCandidate?.name}“ löschen?</h2>
      <div className="delete-script-actions">
        <button onClick={() => deleteDialog.current?.close()}>Abbrechen</button>
        <button onClick={() => {
          deleteDialog.current?.close();
          if (deleteCandidate && deleteDraft(deleteCandidate.id)) resetCatalog();
        }}>Script löschen</button>
      </div>
    </dialog>
    {error && <p role="alert">{error}</p>}
    <div className={openCategory ? 'workspace with-catalog' : 'workspace'} ref={workspace}>
      {openCategory && <CharacterCatalog roleIds={draft.roleIds} category={category}
        focusOnOpen={openCategory !== 'all'} onCategoryChange={setCategory} onToggle={toggleRole} onClose={closeCatalog}/>}
      <div className="sheet">
        <div className="metadata">
          <input aria-label="Scriptname" placeholder="Scriptname" value={draft.name}
            onChange={e => { const name = e.target.value; updateDraft(current => ({...current, name})); }}/>
          <input aria-label="Autor" placeholder="Autor" value={draft.author}
            onChange={e => { const author = e.target.value; updateDraft(current => ({...current, author})); }}/>
        </div>
        <ScriptRoster roleIds={draft.pdfOrder ?? draft.roleIds} openCategory={openCategory}
          onCatalogToggle={toggleCatalog} onRemove={toggleRole}
          onMove={(id, target, after) => updateDraft(current => moveRole(current, id, target, after))}/>
      </div>
    </div>
  </main>;
}

export function ScriptEditor() {
  const [template, setTemplate] = useState<ScriptFile>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    fetch(process.env.PUBLIC_URL + '/assets/scripts/Trouble Brewing.json')
      .then(response => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(file => { if (active) setTemplate(file); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [attempt]);
  if (template) return <Editor template={template}/>;
  return <main className="script-editor"><p role="status">
    {failed ? 'Trouble Brewing konnte nicht geladen werden.' : 'Trouble Brewing wird geladen …'}
  </p>{failed && <button onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Erneut laden</button>}</main>;
}
