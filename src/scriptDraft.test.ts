import {readFileSync} from 'fs';
import {join} from 'path';
import {mapToScript} from './lookupMap';
import {draftToScriptFile, ScriptFile, scriptFileToDraft} from './scriptDraft';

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

test('normalizes the legacy Pit Hag ID in place in the roster', () => {
  const meta = {id: '_meta', name: 'Test', author: 'Test'} as const;
  const file: ScriptFile = [meta, 'imp', 'pit-hag', 'summoner'];
  const draft = scriptFileToDraft('alias-test', file);
  expect(draft.roleIds).toEqual(['imp', 'pithag', 'summoner']);
  const exported = draftToScriptFile(draft);
  expect(exported).toEqual([meta, 'imp', 'pithag', 'summoner']);
  expect(mapToScript(exported)).toEqual(mapToScript(file));
});
