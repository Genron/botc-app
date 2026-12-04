import React from 'react';
import {Document, Image, Page, Text, View} from '@react-pdf/renderer';
import {styles} from "../styles";
import {Script} from "../lookupMap";
import {Header, PlayerCount, Role, Section, SectionHeader} from "../Utils";
import jinxes from '../lookup/jinxes.json';

// Create Document Component
export const CharacterSheet = ({script}: { script: Script }) => {
  const ids = [
    ...script.townsfolk,
    ...script.outsiders,
    ...script.minions,
    ...script.demons,
    ...script.travellers,
  ].map(c => c.id);

  const filter = Object.entries(jinxes["marionette"]).filter(([key]) => ids.includes(key));
  console.log(filter); // ["summoner", "Wenn eine Marionette im Spiel sein würde, kommt sie nach dem Monster ins Spiel und muss als dessen Nachbar beginnen."]

  return (
    <Document>
      <Page size="A4" dpi={300} style={styles.page}>
        <View>
          <Header title={script.title} subtitle={script.subtitle}/>
          <Section title={'Dorfbewohner'}>
            {script.townsfolk.map(r => (
              <Role key={r.title}
                    icon={r.icon} title={r.title} description={r.description}
                    isEvil={r.isEvil}/>
            ))}
          </Section>
          <Section title={'Aussenseiter'}>
            {script.outsiders.map(r => (
              <Role key={r.title}
                    icon={r.icon} title={r.title} description={r.description}
                    isEvil={r.isEvil}/>
            ))}
          </Section>
          <Section title={'Handlanger'}>
            {script.minions.map(r => (
              <Role key={r.title}
                    icon={r.icon} title={r.title} description={r.description}
                    isEvil={r.isEvil}/>
            ))}
          </Section>
          <Section title={'Monster'}>
            {script.demons.map(r => (
              <Role key={r.title}
                    icon={r.icon} title={r.title} description={r.description}
                    isEvil={r.isEvil}/>
            ))}
          </Section>
        </View>
        <View style={styles.footNote}>
          <Text>© Steven Medway, bloodontheclocktower.com</Text>
          <Text>* Nicht die erste Nacht</Text>
        </View>
      </Page>
      <Page size="A4" dpi={300} style={styles.page}>
        <PlayerCount/>
        <View style={styles.wakeSection}>
          <View style={styles.wakeRoles}>
            <SectionHeader title={'Erste Nacht'}/>
            <View style={styles.wakeRoles}>
              {script.wakeFirst.map((r, i, a) => {
                if (r.type === 'demon' && a[i + 1]?.type === 'demon') {
                  return null;
                }
                if (r.type === 'demon' && a[i - 1]?.type === 'demon') {
                  return (
                    <View key={r.title} style={styles.wakeRow}>
                      <Image src={''} style={styles.roleIconSmall}/>
                      <Text>Monster</Text>
                    </View>
                  );
                }
                return (
                  <View key={r.title} style={styles.wakeRow}>
                    <Image src={r.icon} style={styles.roleIconSmall}/>
                    <Text>{r.title}</Text>
                  </View>
                );
              })}
            </View>
          </View>
          <View style={styles.wakeRoles}>
            <SectionHeader title={'Weitere Nächte'}/>
            <View style={styles.wakeRoles}>
              {script.wakeOther.map((r, i, a) => {
                if (r.type === 'demon' && a[i + 1]?.type === 'demon') {
                  return null;
                }
                if (r.type === 'demon' && a[i - 1]?.type === 'demon') {
                  return (
                    <View key={r.title} style={styles.wakeRow}>
                      <Image src={''} style={styles.roleIconSmall}/>
                      <Text>Monster</Text>
                    </View>
                  );
                }
                return (
                  <View key={r.title} style={styles.wakeRow}>
                    <Image src={r.icon} style={styles.roleIconSmall}/>
                    <Text>{r.title}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>
        <View style={styles.footNote}>
          <Text>© Steven Medway, bloodontheclocktower.com</Text>
        </View>
      </Page>
    </Document>
  );
};
