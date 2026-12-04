import React from 'react';
import {Document, Page, Text, View} from '@react-pdf/renderer';
import {styles} from '../styles';
import type {Script} from '../lookupMap';
import {DjinnRules, Header, NightOrder, PlayerCount, Role, Section} from '../Utils';

export const CharacterSheet = ({script}: {script: Script}) => {
  const markedRoles = new Set(script.djinnRules.flatMap(rule => rule.roles.map(role => role.id)));
  const sections = [
    {title: 'Dorfbewohner', roles: script.townsfolk},
    {title: 'Aussenseiter', roles: script.outsiders},
    {title: 'Handlanger', roles: script.minions},
    {title: 'Monster', roles: script.demons},
  ];

  return (
    <Document>
      <Page size="A4" dpi={300} style={styles.page}>
        <View>
          <Header title={script.title} subtitle={script.subtitle}/>
          {sections.map(({title, roles}) => (
            <Section key={title} title={title}>
              {roles.map(role => (
                <Role key={role.id} {...role} hasDjinnRule={markedRoles.has(role.id)}/>
              ))}
            </Section>
          ))}
        </View>
        <View style={styles.footNote}>
          <Text>© Steven Medway, bloodontheclocktower.com</Text>
          <Text>* Gilt nicht in der ersten Nacht</Text>
        </View>
      </Page>
      <Page size="A4" dpi={300} style={styles.page}>
        <View>
          <PlayerCount/>
          <NightOrder first={script.wakeFirst} other={script.wakeOther}/>
          <DjinnRules rules={script.djinnRules}/>
        </View>
        <View style={styles.footNote}>
          <Text>© Steven Medway, bloodontheclocktower.com</Text>
        </View>
      </Page>
    </Document>
  );
};
