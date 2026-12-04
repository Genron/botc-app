import React from 'react';
import {Document, Page, Text, View} from '@react-pdf/renderer';
import {styles} from '../styles';
import type {Script} from '../lookupMap';
import {DjinnRules, Header, NightOrder, PlayerCount} from '../Utils';

export const StorytellerSheet = ({script}: {script: Script}) => (
  <Document>
    <Page size="A4" dpi={300} style={styles.pageSt}>
      <Header title={script.title} subtitle={script.subtitle}/>
      <NightOrder first={script.wakeFirst} other={script.wakeOther} reverseOther/>
      <PlayerCount/>
      <DjinnRules rules={script.djinnRules}/>
      <View style={styles.footNote}>
        <Text>© Steven Medway, bloodontheclocktower.com</Text>
      </View>
    </Page>
  </Document>
);
