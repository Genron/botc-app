import React from 'react';
import {Document, Image, Page, Text, View} from '@react-pdf/renderer';
import {styles} from "../styles";
import {Script} from "../lookupMap";
import {Header, PlayerCount, Role, Section, SectionHeader} from "../Utils";

// Create Document Component
export const StorytellerSheet = ({script}: { script: Script }) => {
  return (
    <Document>
      <Page size="A4" dpi={300} style={styles.pageSt}>
        <View>
          <Header title={script.title} subtitle={script.subtitle}/>
        </View>
        <View style={styles.wakeSection}>
          <View style={styles.wakeRoles}>
            <SectionHeader title={'Erste Nacht'}/>
            <View style={styles.wakeRoles}>
              {script.wakeFirst.map((r, i, a) => {
                if (r.type === 'demon' && a[i+1]?.type === 'demon') {
                  return null;
                }
                if (r.type === 'demon' && a[i-1]?.type === 'demon') {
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
          <View style={styles.wakeRolesRev}>
            <SectionHeader title={'Weitere Nächte'}/>
            <View style={styles.wakeRolesRev}>
              {script.wakeOther.map((r, i, a) => {
                if (r.type === 'demon' && a[i+1]?.type === 'demon') {
                  return null;
                }
                if (r.type === 'demon' && a[i-1]?.type === 'demon') {
                  return (
                    <View key={r.title} style={styles.wakeRow}>
                      <Text>Monster</Text>
                      <Image src={''} style={styles.roleIconSmall}/>
                    </View>
                  );
                }
                return (
                  <View key={r.title} style={styles.wakeRow}>
                    <Text>{r.title}</Text>
                    <Image src={r.icon} style={styles.roleIconSmall}/>
                  </View>
                );
              })}
            </View>
          </View>
        </View>
        <PlayerCount/>
        <View style={styles.footNote}>
          <Text>© Steven Medway, bloodontheclocktower.com</Text>
        </View>
      </Page>
    </Document>
  );
};
