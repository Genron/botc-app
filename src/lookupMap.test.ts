import {lookupMap, mapToScript} from './lookupMap';

const meta = {id: '_meta', name: 'Testscript', author: 'Test'};

test('shows the Fang Gu rule once and only when both characters are selected', () => {
  expect(mapToScript([meta, 'fanggu']).djinnRules).toEqual([]);
  expect(mapToScript([meta, 'scarletwoman']).djinnRules).toEqual([]);

  for (const ids of [['fanggu', 'scarletwoman'], ['scarletwoman', 'fanggu']]) {
    const {djinnRules} = mapToScript([meta, ...ids]);
    expect(djinnRules).toEqual([{
      roles: [lookupMap.scarletwoman, lookupMap.fanggu],
      description: 'Würden durch die Verwandlung der Scharlachroten Frau zwei Monster entstehen, bleibt sie die Scharlachrote Frau.',
    }]);
  }
});

test('uses the canonical Pit Hag ID for the night order and Djinn rules', () => {
  for (const id of ['pithag', 'pit-hag']) {
    const script = mapToScript([meta, id, 'summoner']);
    expect(script.wakeOther).toContain(lookupMap.pithag);
    expect(script.wakeOther.find(role => role.id === 'pithag')?.title).toBe('Grubenweib');
    expect(script.djinnRules.map(rule => rule.roles)).toEqual([
      [lookupMap.summoner, lookupMap.pithag],
    ]);
  }
});

test('keeps all distinct rules for characters with more than one partner', () => {
  const script = mapToScript([meta, 'marionette', 'mathematician', 'summoner', 'widow', 'damsel']);
  expect(script.djinnRules.map(rule => rule.roles.map(role => role.id))).toEqual([
    ['damsel', 'widow'],
    ['marionette', 'mathematician'],
    ['marionette', 'summoner'],
  ]);
});

test('every catalog character has an ability description', () => {
  expect(Object.values(lookupMap).filter(role => !role.description.trim())).toEqual([]);
});
