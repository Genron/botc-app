import {readFileSync} from 'fs';
import {join} from 'path';
import {mapToScript} from './lookupMap';
import {draftToPdfScript, draftToScriptFile, moveRole, ScriptFile, scriptFileToDraft, toggleDraftRole} from './scriptDraft';

test('round-trips the default script in order and preserves its PDF data', () => {
  const path = join(__dirname, '../public/assets/scripts/No Dashii or not to be.json');
  const file: ScriptFile = JSON.parse(readFileSync(path, 'utf8'));
  const draft = scriptFileToDraft('default-script', file);

  expect(draft).toEqual({
    id: 'default-script',
    name: file[0].name,
    author: file[0].author,
    roleIds: file.slice(1),
  });
  const exported = draftToScriptFile(draft);
  expect(exported).toEqual(file);
  expect(mapToScript(exported)).toEqual(mapToScript(file));
});

test('normalizes the Pit Hag alias and sorts imports and exports by group and German name', () => {
  const meta = {id: '_meta', name: 'Test', author: 'Test'} as const;
  const file: ScriptFile = [meta, 'imp', 'pit-hag', 'summoner'];
  const draft = scriptFileToDraft('alias-test', file);
  expect(draft.roleIds).toEqual(['summoner', 'pithag', 'imp']);
  const exported = draftToScriptFile({...draft, roleIds: ['imp', 'pithag', 'summoner']});
  expect(exported).toEqual([meta, 'summoner', 'pithag', 'imp']);
  expect(mapToScript(exported).minions.map(role => role.id)).toEqual(['summoner', 'pithag']);
});

test('übernimmt die Druckreihenfolge nur für die Besetzung und behält sie bei Katalogänderungen', () => {
  const file: ScriptFile = [{id: '_meta', name: 'Test', author: ''}, 'librarian', 'chef', 'imp'];
  const draft = scriptFileToDraft('test', file);
  const moved = moveRole(draft, 'chef', 'librarian', false);
  const pdf = draftToPdfScript(moved);
  expect(pdf.townsfolk.map(role => role.id)).toEqual(['chef', 'librarian']);
  expect(pdf.wakeFirst).toEqual(mapToScript(file).wakeFirst);
  expect(pdf.wakeOther).toEqual(mapToScript(file).wakeOther);
  expect(draftToScriptFile(moved)).toEqual(file);
  expect(moveRole(moved, 'chef', 'imp', true)).toBe(moved);
  expect(moveRole(moved, 'chef', 'librarian', true).pdfOrder).toEqual(draft.roleIds);
  const added = toggleDraftRole(moved, 'monk');
  expect(draftToPdfScript(added).townsfolk.map(role => role.id)).toEqual(['chef', 'librarian', 'monk']);
  expect(toggleDraftRole(added, 'monk')).toEqual(moved);
});
