import {readFileSync} from 'fs';
import {join} from 'path';
import {webcrypto} from 'crypto';
import {act, createEvent, fireEvent, render, screen, waitFor, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {App} from './App';
import {renderScriptPdf} from './createScriptDocument';
import {lookupMap} from './lookupMap';
import {parseScriptFile, ScriptFile, sortRoleIds} from './scriptDraft';

jest.mock('./createScriptDocument', () => ({renderScriptPdf: jest.fn()}));

jest.mock('./lookupMap', () => {
  const {lookupMap} = jest.requireActual('./lookupMap');
  const iconless = {...lookupMap.imp, id: 'iconless', originalScript: 'Experimentelle', title: 'Testrolle', icon: undefined};
  return {...jest.requireActual('./lookupMap'), lookupMap: {...lookupMap, iconless}};
});

const template: ScriptFile = JSON.parse(readFileSync(join(__dirname, '../public/assets/scripts/Trouble Brewing.json'), 'utf8'));
beforeAll(() => Object.defineProperty(window, 'crypto', {value: webcrypto, configurable: true}));
beforeEach(() => {
  localStorage.clear();
  global.fetch = jest.fn().mockResolvedValue({ok: true, json: async () => template});
});

async function openEditor(category = 'Monster') {
  render(<App/>);
  return screen.findByRole('button', {name: category + ' hinzufügen'});
}

test.each([true, false])('passt die anfängliche Sichtbarkeit des Katalogs an die Fensterbreite an (schmal: %s)', async narrow => {
  const originalMatchMedia = Object.getOwnPropertyDescriptor(window, 'matchMedia');
  const layout = Object.assign(new EventTarget(), {matches: narrow});
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: () => layout,
  });
  const resize = (matches: boolean) => act(() => {
    layout.matches = matches;
    layout.dispatchEvent(new Event('change'));
  });
  try {
    const addDemons = await openEditor();
    if (narrow) {
      expect(screen.queryByRole('complementary', {name: 'Rollenkatalog'})).toBeNull();
      resize(false);
      expect(screen.getByRole('complementary', {name: 'Rollenkatalog'})).toBeVisible();
      resize(true);
      expect(screen.queryByRole('complementary', {name: 'Rollenkatalog'})).toBeNull();
    } else {
      const catalog = within(screen.getByRole('complementary', {name: 'Rollenkatalog'}));
      expect(catalog.getByRole('combobox')).toHaveValue('all');
      expect(catalog.getByRole('searchbox')).not.toHaveFocus();
    }

    userEvent.click(addDemons);
    expect(screen.getByRole('combobox')).toHaveValue('demon');
    userEvent.click(addDemons);
    expect(screen.queryByRole('complementary', {name: 'Rollenkatalog'})).toBeNull();
    resize(!narrow);
    expect(screen.queryByRole('complementary', {name: 'Rollenkatalog'})).toBeNull();
  } finally {
    if (originalMatchMedia) Object.defineProperty(window, 'matchMedia', originalMatchMedia);
    else Reflect.deleteProperty(window, 'matchMedia');
  }
});

function scriptOptions(name: string) {
  userEvent.click(screen.getByRole('button', {name}));
  return within(screen.getByRole('group', {name: 'Script auswählen'})).getAllByRole('button');
}

function uploadScript(text: string) {
  userEvent.upload(screen.getByLabelText('Script-Datei'), new File([text], 'script.json', {type: 'application/json'}));
}

test('öffnet eine Projektdatei separat und behält die Auswahl nach dem Neuladen', async () => {
  const view = render(<App/>);
  const button = await screen.findByRole('button', {name: 'Import'});
  const picker = jest.spyOn(screen.getByLabelText('Script-Datei'), 'click');
  userEvent.click(button);
  userEvent.click(screen.getByText('JSON aus Datei'));
  expect(picker).toHaveBeenCalled();
  picker.mockRestore();
  const text = readFileSync(join(__dirname, '../public/assets/scripts/No Dashii or not to be.json'), 'utf8');
  const [meta, ...roles]: ScriptFile = JSON.parse(text);
  uploadScript(text);
  await waitFor(() => expect(screen.getByLabelText('Scriptname')).toHaveValue(meta.name));
  expect(screen.getByLabelText('Autor')).toHaveValue(meta.author);
  expect(screen.getAllByRole('button', {name: / entfernen$/}).map(b => b.getAttribute('aria-label')))
    .toEqual(roles.map(id => lookupMap[id].title + ' entfernen'));
  view.unmount();
  render(<App/>);
  await waitFor(() => expect(screen.getByLabelText('Scriptname')).toHaveValue(meta.name));
  const options = scriptOptions(meta.name);
  expect(options).toHaveLength(2);
  userEvent.click(options[0]);
  expect(screen.getByLabelText('Scriptname')).toHaveValue(template[0].name);
});

test('behält beim Abbruch der Dateiauswahl den bearbeiteten Entwurf', async () => {
  await openEditor();
  fireEvent.change(screen.getByLabelText('Scriptname'), {target: {value: 'Mein Entwurf'}});
  const saved = localStorage.getItem('botc.scriptLibrary');
  userEvent.click(screen.getByRole('button', {name: 'Import'}));
  userEvent.click(screen.getByText('JSON aus Datei'));
  fireEvent.change(screen.getByLabelText('Script-Datei'), {target: {files: []}});
  expect(screen.getByLabelText('Scriptname')).toHaveValue('Mein Entwurf');
  expect(localStorage.getItem('botc.scriptLibrary')).toBe(saved);
  expect(screen.queryByRole('alert')).toBeNull();
});

describe('Import aus der Zwischenablage', () => {
  const readText = jest.fn<Promise<string>, []>();
  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {readText}});
  });
  afterEach(() => {
    Reflect.deleteProperty(navigator, 'clipboard');
  });

  test('öffnet per Tastatur ein eigenes gespeichertes Script und übernimmt die alte Pit-Hag-ID', async () => {
    const view = render(<App/>);
    const button = await screen.findByRole('button', {name: 'Import'});
    const meta = {id: '_meta', name: 'Über Nacht', author: 'Bärbel'};
    readText.mockResolvedValueOnce(JSON.stringify([meta, 'pit-hag']));
    userEvent.click(button);
    const options = within(screen.getByRole('group', {name: 'Import'})).getAllByRole('button');
    expect(options.map(option => option.textContent)).toEqual(['JSON aus Datei', 'JSON aus der Zwischenablage']);
    userEvent.tab();
    userEvent.tab();
    expect(options[1]).toHaveFocus();
    userEvent.keyboard('{Enter}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(screen.getByLabelText('Scriptname')).toHaveValue(meta.name));
    view.unmount();
    render(<App/>);
    await waitFor(() => expect(screen.getByLabelText('Scriptname')).toHaveValue(meta.name));
    expect(screen.getByLabelText('Autor')).toHaveValue(meta.author);
    expect(screen.getByLabelText(lookupMap.pithag.title + ' entfernen')).toBeVisible();
    const drafts = scriptOptions(meta.name);
    expect(drafts).toHaveLength(2);
    userEvent.click(drafts[0]);
    expect(screen.getByLabelText('Scriptname')).toHaveValue(template[0].name);
  });

  test.each<[string | null, RegExp]>([
    [null, /Zugriff auf die Zwischenablage fehlgeschlagen/],
    ['   ', /Zwischenablage ist leer/],
    ['[', /kein gültiges JSON/],
    [JSON.stringify([template[0], 'unbekannt']), /Unbekannte Rolle „unbekannt“/],
  ])('erhält Entwurf und Bibliothek bei fehlgeschlagenem Einlesen von %s', async (text, message) => {
    await openEditor();
    if (text === null) readText.mockRejectedValueOnce(new Error('denied'));
    else readText.mockResolvedValueOnce(text);
    userEvent.click(screen.getByLabelText('Imp entfernen'));
    const saved = localStorage.getItem('botc.scriptLibrary');
    const button = screen.getByRole('button', {name: 'Import'});
    userEvent.click(button);
    userEvent.click(screen.getByText('JSON aus der Zwischenablage'));
    expect(await screen.findByRole('alert')).toHaveTextContent(message);
    expect(button).toBeEnabled();
    expect(screen.queryByLabelText('Imp entfernen')).toBeNull();
    expect(localStorage.getItem('botc.scriptLibrary')).toBe(saved);
  });
});

test.each<[string, RegExp]>([
  ['[', /kein gültiges JSON/],
  ['{}', /JSON-Array/],
  ['[{"id":"_meta","name":"Test"}]', /author/],
  [JSON.stringify([template[0], 42]), /Eintrag 2/],
  [JSON.stringify([template[0], 'constructor']), /Unbekannte Rolle „constructor“/],
  [JSON.stringify([template[0], 'pit-hag', 'pithag']), /mehrfach/],
])('erhält den Entwurf bei ungültigem Import %s', async (text, message) => {
  await openEditor();
  userEvent.click(screen.getByRole('button', {name: 'Imp entfernen'}));
  const saved = localStorage.getItem('botc.scriptLibrary');
  uploadScript(text);
  expect(await screen.findByRole('alert')).toHaveTextContent(message);
  expect(screen.queryByRole('button', {name: 'Imp entfernen'})).toBeNull();
  expect(localStorage.getItem('botc.scriptLibrary')).toBe(saved);
});

test('öffnet nach einem Fehler eine korrigierte Datei mit alter Pit-Hag-ID', async () => {
  await openEditor();
  uploadScript('[]');
  await screen.findByRole('alert');
  uploadScript(JSON.stringify([template[0], 'pit-hag']));
  await screen.findByRole('button', {name: lookupMap.pithag.title + ' entfernen'});
  expect(screen.queryByRole('alert')).toBeNull();
  expect(scriptOptions(template[0].name)).toHaveLength(2);
});

test('öffnet Trouble Brewing und setzt Änderungen mit Neues Script auf die vollständige Vorlage zurück', async () => {
  const add = await openEditor();
  expect(screen.queryByRole('complementary')).toBeNull();
  expect(screen.getByText('13/13 · Ziel erreicht')).toBeVisible();
  expect(screen.getAllByText('4/4 · Ziel erreicht')).toHaveLength(2);
  expect(screen.getByText('1/4 · 3 fehlen')).toBeVisible();
  userEvent.click(add);
  expect(screen.getAllByRole('button', {name: / entfernen$/})).toHaveLength(22);
  userEvent.click(screen.getByRole('checkbox', {name: 'Trouble Brewing'}));
  const imp = screen.getByRole('button', {name: 'Imp', pressed: true});
  userEvent.click(imp);
  expect(imp).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByText('0/4 · 4 fehlen')).toBeVisible();
  const name = screen.getByLabelText('Scriptname');
  const author = screen.getByLabelText('Autor');
  userEvent.clear(name);
  userEvent.type(name, 'Nachtwache');
  userEvent.clear(author);
  userEvent.type(author, 'Mara');
  expect(name).toHaveValue('Nachtwache');
  expect(author).toHaveValue('Mara');
  userEvent.click(screen.getByRole('button', {name: 'Neues Script'}));
  expect(name).toHaveValue(template[0].name);
  expect(author).toHaveValue(template[0].author);
  expect(screen.queryByRole('complementary')).toBeNull();
  expect(screen.getAllByRole('button', {name: / entfernen$/}).map(b => b.getAttribute('aria-label')))
    .toEqual((template.slice(1) as string[]).map(id => lookupMap[id].title + ' entfernen'));
});

test.each([lookupMap.gnome, lookupMap.iconless])(
  'schaltet eine Rolle direkt per Tastatur um', async role => {
    const add = await openEditor(role.type === 'traveller' ? 'Reisende' : 'Monster');
    add.focus();
    userEvent.keyboard('{Enter}');
    expect(screen.getByRole('searchbox')).toHaveFocus();
    userEvent.type(screen.getByRole('searchbox'), role.title);
    userEvent.tab();
    const toggle = screen.getByRole('button', {name: role.title, pressed: false});
    expect(toggle).toHaveFocus();
    userEvent.keyboard('{Enter}');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', {name: role.title + ' entfernen'})).toBeVisible();
    userEvent.keyboard(' ');
    expect(screen.queryByRole('button', {name: role.title + ' entfernen'})).toBeNull();
    userEvent.keyboard('{Escape}');
    expect(add).toHaveFocus();
  }
);

test('meldet Überschreitungen und aktualisiert den Katalog beim Entfernen aus der Mitte', async () => {
  userEvent.click(await openEditor('Aussenseiter'));
  const extra = Object.values(lookupMap).find(role => role.type === 'outsider' && !template.includes(role.id))!;
  const catalog = within(screen.getByRole('complementary'));
  const toggle = catalog.getByRole('button', {name: extra.title});
  userEvent.click(toggle);
  expect(screen.getByText('5/4 · 1 zu viel')).toBeVisible();
  userEvent.click(screen.getByRole('button', {name: extra.title + ' entfernen'}));
  expect(toggle).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getAllByText('4/4 · Ziel erreicht')).toHaveLength(2);
});

test('öffnet jede Kategorie, wechselt zwischen Kategorien und schließt beim zweiten Klick', async () => {
  await openEditor();
  for (const [title, type] of Object.entries({
    Dorfbewohner: 'townsfolk', Aussenseiter: 'outsider', Handlanger: 'minion', Monster: 'demon', Reisende: 'traveller',
  })) {
    const group = screen.getByRole('region', {name: new RegExp(title)});
    const button = within(group).getByRole('button', {name: title + ' hinzufügen'});
    userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('combobox', {name: 'Rollentyp'})).toHaveValue(type);
  }
  userEvent.click(screen.getByRole('button', {name: 'Reisende hinzufügen'}));
  expect(screen.queryByRole('complementary')).toBeNull();
});

test('zeigt nur den Scriptnamen ohne Nummerierung und behält Zahlen im Namen', async () => {
  await openEditor();
  expect(screen.queryByText('Gespeicherte Scripts')).toBeNull();
  const name = screen.getByLabelText('Scriptname');
  fireEvent.change(name, {target: {value: '2. Nacht 2026'}});
  expect(screen.getByRole('button', {name: '2. Nacht 2026'})).toBeVisible();
  userEvent.click(screen.getByRole('button', {name: 'Neues Script'}));
  fireEvent.change(name, {target: {value: ''}});
  const options = scriptOptions('Ohne Namen');
  expect(options.map(option => option.textContent)).toEqual(['2. Nacht 2026', 'Ohne Namen']);
  userEvent.keyboard('{Escape}');
  fireEvent.change(name, {target: {value: '   '}});
  expect(screen.getByRole('button', {name: 'Ohne Namen'})).toBeVisible();
});

test('speichert gleichnamige Scripts unabhängig und stellt das zuletzt aktive Script wieder her', async () => {
  const editor = render(<App/>);
  const author = await screen.findByLabelText('Autor');
  fireEvent.change(author, {target: {value: 'Mara'}});
  userEvent.click(screen.getByRole('button', {name: 'Imp entfernen'}));
  userEvent.click(screen.getByRole('button', {name: 'Neues Script'}));
  const options = scriptOptions(template[0].name);
  expect(options.map(option => option.textContent)).toEqual([template[0].name, template[0].name]);
  expect(options[1]).toHaveAttribute('aria-current', 'true');
  userEvent.tab();
  expect(options[0]).toHaveFocus();
  userEvent.keyboard('{Enter}');
  editor.unmount();
  render(<App/>);
  expect(await screen.findByLabelText('Autor')).toHaveValue('Mara');
  expect(screen.queryByRole('button', {name: 'Imp entfernen'})).toBeNull();
  const restored = scriptOptions(template[0].name);
  expect(restored[0]).toHaveAttribute('aria-current', 'true');
  userEvent.click(restored[1]);
  expect(screen.getByLabelText('Autor')).toHaveValue(template[0].author);
  expect(screen.getByRole('button', {name: 'Imp entfernen'})).toBeVisible();
});

describe('Script löschen', () => {
  const storageKey = 'botc.scriptLibrary';

  beforeAll(() => {
    // JSDOM stellt die modalen Dialogmethoden noch nicht bereit.
    Object.defineProperties(HTMLDialogElement.prototype, {
      showModal: {configurable: true, value(this: HTMLDialogElement) { this.open = true; }},
      close: {configurable: true, value(this: HTMLDialogElement) {
        this.open = false;
        this.dispatchEvent(new Event('close'));
      }},
    });
  });

  afterAll(() => {
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'close');
  });

  function confirmDeletion(name: string) {
    userEvent.click(screen.getByRole('button', {name: 'Script löschen'}));
    return within(screen.getByRole('dialog', {name: `Script „${name}“ löschen?`}));
  }

  test('zeigt den Scriptnamen und erhält bei Abbrechen die Auswahl und Bibliothek', async () => {
    await openEditor();
    userEvent.click(screen.getByRole('button', {name: 'Neues Script'}));
    fireEvent.change(screen.getByLabelText('Scriptname'), {target: {value: 'Nachtwache'}});
    const saved = localStorage.getItem(storageKey);
    const dialog = confirmDeletion('Nachtwache');
    userEvent.click(dialog.getByRole('button', {name: 'Abbrechen'}));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByLabelText('Scriptname')).toHaveValue('Nachtwache');
    expect(localStorage.getItem(storageKey)).toBe(saved);
  });

  test('löscht nur die aktive ID und lädt nach dem Neuladen das gleichnamige verbleibende Script', async () => {
    const view = render(<App/>);
    const author = await screen.findByLabelText('Autor');
    fireEvent.change(author, {target: {value: 'Mara'}});
    const kept = JSON.parse(localStorage.getItem(storageKey)!).drafts[0];
    userEvent.click(screen.getByRole('button', {name: 'Neues Script'}));
    expect(author).toHaveValue(template[0].author);

    userEvent.click(confirmDeletion(template[0].name).getByRole('button', {name: 'Script löschen'}));
    expect(author).toHaveValue('Mara');
    expect(JSON.parse(localStorage.getItem(storageKey)!)).toEqual({version: 1, activeId: kept.id, drafts: [kept]});

    view.unmount();
    render(<App/>);
    expect(await screen.findByLabelText('Autor')).toHaveValue('Mara');
    expect(scriptOptions(template[0].name)).toHaveLength(1);
  });

  test('speichert nach dem Löschen des letzten Scripts einen neuen Trouble-Brewing-Entwurf', async () => {
    const view = render(<App/>);
    const name = await screen.findByLabelText('Scriptname');
    fireEvent.change(name, {target: {value: ''}});
    userEvent.click(screen.getByRole('button', {name: 'Imp entfernen'}));
    const deletedId = JSON.parse(localStorage.getItem(storageKey)!).activeId;

    userEvent.click(confirmDeletion('Ohne Namen').getByRole('button', {name: 'Script löschen'}));
    const saved = JSON.parse(localStorage.getItem(storageKey)!);
    expect(saved.activeId).not.toBe(deletedId);
    expect(saved.drafts).toEqual([{
      id: saved.activeId, name: template[0].name, author: template[0].author, roleIds: sortRoleIds(template.slice(1) as string[]),
    }]);
    view.unmount();
    render(<App/>);
    expect(await screen.findByLabelText('Scriptname')).toHaveValue(template[0].name);
    expect(screen.getByRole('button', {name: 'Imp entfernen'})).toBeVisible();
  });

  test('behält Script und Auswahl bei einem fehlgeschlagenen Schreibzugriff und erlaubt einen erneuten Versuch', async () => {
    await openEditor();
    fireEvent.change(screen.getByLabelText('Scriptname'), {target: {value: 'Nachtwache'}});
    const saved = localStorage.getItem(storageKey);
    const write = jest.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });
    try {
      userEvent.click(confirmDeletion('Nachtwache').getByRole('button', {name: 'Script löschen'}));
      expect(screen.getByRole('alert')).toHaveTextContent('Das Script konnte nicht gelöscht werden. Der lokale Browserspeicher ist voll oder gesperrt.');
      expect(screen.getByLabelText('Scriptname')).toHaveValue('Nachtwache');
      expect(localStorage.getItem(storageKey)).toBe(saved);

      userEvent.click(confirmDeletion('Nachtwache').getByRole('button', {name: 'Script löschen'}));
      expect(screen.queryByRole('alert')).toBeNull();
      expect(screen.getByLabelText('Scriptname')).toHaveValue(template[0].name);
    } finally {
      write.mockRestore();
    }
  });

  test('überschreibt eine zwischenzeitlich von einem anderen Tab gespeicherte Bibliothek nicht', async () => {
    await openEditor();
    const dialog = confirmDeletion(template[0].name);
    const saved = JSON.parse(localStorage.getItem(storageKey)!);
    saved.drafts[0].author = 'Mara';
    const external = JSON.stringify(saved);
    localStorage.setItem(storageKey, external);

    userEvent.click(dialog.getByRole('button', {name: 'Script löschen'}));
    expect(screen.getByRole('alert')).toHaveTextContent('Die Bibliothek wurde in einem anderen Tab geändert.');
    expect(screen.getByLabelText('Autor')).toHaveValue(template[0].author);
    expect(localStorage.getItem(storageKey)).toBe(external);
  });
});

test.each([
  [template[0].name, 'Script auswählen'],
  ['Import', 'Import'],
  ['Export', 'Export'],
])('öffnet %s beim Hovern und schließt erst beim Verlassen des Menüs', async (name, group) => {
  await openEditor();
  const trigger = screen.getByRole('button', {name});
  const enter = createEvent.pointerOver(trigger);
  fireEvent(trigger, Object.assign(enter, {pointerType: 'mouse'}));
  const menu = screen.getByRole('group', {name: group});
  const option = within(menu).getAllByRole('button')[0];
  fireEvent(trigger, Object.assign(createEvent.pointerOut(trigger), {pointerType: 'mouse', relatedTarget: option}));
  expect(menu).toBeVisible();
  fireEvent(option, Object.assign(createEvent.pointerOut(option), {pointerType: 'mouse'}));
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(menu).not.toBeInTheDocument();
});

test('behält den Entwurf bei einem Schreibfehler und speichert bei der nächsten Änderung erneut', async () => {
  await openEditor();
  const write = jest.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
    throw new DOMException('Quota exceeded', 'QuotaExceededError');
  });
  try {
    fireEvent.change(screen.getByLabelText('Scriptname'), {target: {value: 'Nachtwache'}});
    expect(screen.getByRole('alert')).toHaveTextContent('Speichern fehlgeschlagen');
    expect(screen.getByLabelText('Scriptname')).toHaveValue('Nachtwache');
    fireEvent.change(screen.getByLabelText('Autor'), {target: {value: 'Mara'}});
    expect(screen.queryByRole('alert')).toBeNull();
    expect(JSON.parse(localStorage.getItem('botc.scriptLibrary')!).drafts[0])
      .toMatchObject({name: 'Nachtwache', author: 'Mara'});
  } finally {
    write.mockRestore();
  }
});

test('kombiniert Typ, Edition und Fähigkeitssuche ohne die Besetzung zu ändern', async () => {
  userEvent.click(await openEditor());
  const catalog = within(screen.getByRole('complementary'));
  const imp = () => catalog.queryByRole('button', {name: 'Imp'});
  const tb = catalog.getByRole('checkbox', {name: 'Trouble Brewing'});
  expect(tb).not.toBeChecked();
  expect(imp()).toBeNull();
  userEvent.click(tb);
  userEvent.type(catalog.getByRole('searchbox'), 'selbst tötest');
  expect(imp()).toHaveAttribute('aria-pressed', 'true');
  userEvent.click(tb);
  expect(imp()).toBeNull();
  userEvent.selectOptions(catalog.getByRole('combobox'), 'all');
  expect(imp()).toBeNull();
  userEvent.click(tb);
  expect(imp()).toBeVisible();
  userEvent.selectOptions(catalog.getByRole('combobox'), 'loric');
  expect(catalog.getByText('Keine passende Rolle gefunden.')).toBeVisible();
  expect(screen.getAllByRole('button', {name: / entfernen$/})).toHaveLength(22);
});

test('lädt das aktuelle Script nach einer Änderung erneut herunter und lässt den Editor offen', async () => {
  await openEditor();
  const renderPdf = jest.mocked(renderScriptPdf);
  const blob = new Blob(['PDF'], {type: 'application/pdf'});
  renderPdf.mockResolvedValue(blob);
  const click = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  const originalURL = window.URL;
  window.URL = class extends originalURL {
    static createObjectURL = jest.fn(() => 'blob:test');
    static revokeObjectURL = jest.fn();
  };
  try {
    const button = screen.getByRole('button', {name: 'Export'});
    const name = screen.getByLabelText('Scriptname');
    userEvent.click(button);
    userEvent.click(screen.getByText('PDF als Datei'));
    expect(button).toBeDisabled();
    await waitFor(() => expect(button).toBeEnabled());
    expect(click.mock.instances[0]).toMatchObject({download: 'Trouble Brewing.pdf', href: 'blob:test', target: ''});
    expect(window.URL.createObjectURL).toHaveBeenCalledWith(blob);
    expect(renderPdf.mock.calls[0][0].roleIds).toContain('imp');

    fireEvent.change(name, {target: {value: 'Nächte: Test.pdf'}});
    fireEvent.dragStart(screen.getByRole('button', {name: 'Koch entfernen'}), {dataTransfer: {setData: jest.fn()}});
    fireEvent.drop(screen.getByRole('button', {name: 'Bibliothekar entfernen'}));
    userEvent.click(screen.getByRole('button', {name: 'Imp entfernen'}));
    userEvent.click(button);
    userEvent.click(screen.getByText('PDF als Datei'));
    await waitFor(() => expect(button).toBeEnabled());
    expect(click).toHaveBeenCalledTimes(2);
    expect(click.mock.instances[1]).toMatchObject({download: 'Nächte- Test.pdf'});
    const updated = renderPdf.mock.calls[1][0];
    expect(updated.id).toBe(renderPdf.mock.calls[0][0].id);
    expect(updated.roleIds).not.toContain('imp');
    expect(updated.pdfOrder?.slice(0, 2)).toEqual(['chef', 'librarian']);
    expect(name).toHaveValue('Nächte: Test.pdf');
  } finally {
    click.mockRestore();
    window.URL = originalURL;
  }
});

test('meldet einen PDF-Fehler und gibt den Download wieder frei', async () => {
  await openEditor();
  jest.mocked(renderScriptPdf).mockRejectedValueOnce(new Error('PDF'));
  userEvent.click(screen.getByRole('button', {name: 'Export'}));
  userEvent.click(screen.getByText('PDF als Datei'));
  expect(await screen.findByRole('alert')).toHaveTextContent('PDF konnte nicht erstellt werden');
  expect(screen.getByRole('button', {name: 'Export'})).toBeEnabled();
});

test('zeigt die Exportoptionen in Reihenfolge und schließt mit Escape oder Fokuswechsel', async () => {
  await openEditor();
  const button = screen.getByRole('button', {name: 'Export'});
  userEvent.click(button);
  const options = within(screen.getByRole('group', {name: 'Export'})).getAllByRole('button');
  expect(options.map(option => option.textContent)).toEqual([
    'JSON als Datei', 'PDF als Datei', 'JSON in die Zwischenablage',
  ]);
  userEvent.tab();
  expect(options[0]).toHaveFocus();
  userEvent.keyboard('{Escape}');
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute('aria-expanded', 'false');
  userEvent.click(button);
  userEvent.click(screen.getByLabelText('Autor'));
  expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('exportiert denselben importierbaren Entwurf als Datei und in die Zwischenablage', async () => {
  await openEditor();
  const writeText = jest.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {writeText}});
  const click = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  const originalURL = window.URL;
  const createURL = jest.fn((blob: Blob) => 'blob:json');
  window.URL = class extends originalURL {
    static createObjectURL = createURL;
    static revokeObjectURL = jest.fn();
  };
  try {
    const button = screen.getByRole('button', {name: 'Export'});
    fireEvent.change(screen.getByLabelText('Scriptname'), {target: {value: 'Nächte: Test.json'}});
    fireEvent.change(screen.getByLabelText('Autor'), {target: {value: 'Jörg'}});
    fireEvent.dragStart(screen.getByLabelText('Koch entfernen'), {dataTransfer: {setData: jest.fn()}});
    fireEvent.drop(screen.getByLabelText('Bibliothekar entfernen'));
    userEvent.click(screen.getByLabelText('Imp entfernen'));
    userEvent.click(button);
    userEvent.click(screen.getByText('JSON als Datei'));
    expect(click.mock.instances[0]).toMatchObject({download: 'Nächte- Test.json', href: 'blob:json'});
    const blob = createURL.mock.calls[0][0];
    expect(blob.type).toBe('application/json');
    const json = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsText(blob);
    });
    const [, ...ids] = template;
    expect(parseScriptFile(json)).toEqual([
      {id: '_meta', name: 'Nächte: Test.json', author: 'Jörg'},
      ...sortRoleIds(ids.filter(id => id !== 'imp')),
    ]);
    userEvent.click(button);
    userEvent.click(screen.getByText('JSON in die Zwischenablage'));
    expect(await screen.findByRole('status')).toHaveTextContent('kopiert');
    expect(writeText).toHaveBeenCalledWith(json);
    writeText.mockRejectedValueOnce(new Error('denied'));
    userEvent.click(button);
    userEvent.click(screen.getByText('JSON in die Zwischenablage'));
    expect(await screen.findByRole('alert')).toHaveTextContent('Zugriff auf die Zwischenablage fehlgeschlagen');
    expect(button).toBeEnabled();
    expect(screen.getByLabelText('Scriptname')).toHaveValue('Nächte: Test.json');
  } finally {
    Reflect.deleteProperty(navigator, 'clipboard');
    click.mockRestore();
    window.URL = originalURL;
  }
});
