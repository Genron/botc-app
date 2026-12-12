import {render, screen} from '@testing-library/react';
import {createScriptDocument} from './createScriptDocument';
import {moveRole, scriptFileToDraft, toggleDraftRole} from './scriptDraft';
import jinxes from './lookup/jinxes.json';

// Nur die PDF-Primitiven ersetzen, damit Jest den Text des Charakterblatts prüfen kann.
jest.mock('@react-pdf/renderer', () => {
  const block = ({children}: React.PropsWithChildren) => <div>{children}</div>;
  return {
    Document: block, Page: block, View: block, Text: block,
    Image: () => null, Svg: () => null, Path: () => null,
    Font: {register: jest.fn()}, StyleSheet: {create: (styles: object) => styles},
  };
});

test.each([
  ['fanggu', 'Fang Gu', 'Verführerin'],
  ['scarletwoman', 'Verführerin', 'Fang Gu'],
])('aktualisiert das Charakterblatt nach Entfernen von %s', (id, removed, remaining) => {
  const draft = scriptFileToDraft('test', [
    {id: '_meta', name: 'Test', author: ''}, 'chef', 'librarian', 'scarletwoman',
  ]);
  const ordered = moveRole(draft, 'chef', 'librarian', false);
  const {rerender} = render(createScriptDocument(ordered));
  expect(screen.queryByText('Djinn-Regeln')).toBeNull();

  const pair = toggleDraftRole(ordered, 'fanggu');
  rerender(createScriptDocument(pair));
  expect(screen.getByText('Djinn-Regeln')).toBeInTheDocument();
  expect(screen.getByText('Verführerin / Fang Gu')).toBeInTheDocument();
  expect(screen.getByText(jinxes.scarletwoman.fanggu)).toBeInTheDocument();

  rerender(createScriptDocument(toggleDraftRole(pair, id)));
  expect(screen.queryByText('Djinn-Regeln')).toBeNull();
  expect(screen.queryByText(jinxes.scarletwoman.fanggu)).toBeNull();
  expect(screen.queryByText(removed)).toBeNull();
  expect(screen.getAllByText(remaining).length).toBeGreaterThan(0);
});
