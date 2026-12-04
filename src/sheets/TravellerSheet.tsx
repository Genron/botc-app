import React from 'react';
import {Document, Page, Text, View} from '@react-pdf/renderer';
import {styles} from "../styles";
import {Script} from "../lookupMap";
import {Header, Role, Section} from "../Utils";

// Create Document Component
export const TravellerSheet = ({script}: { script: Script }) => {
  return (
    <Document>
      <Page size="A4" dpi={300} style={styles.page}>
        <View>
          <Header title={script.title} subtitle={script.subtitle}/>
          <Section title={'Trouble Brewing'}>
            {script.travellers.filter(t => t.originalScript === 'Trouble Brewing').map(r => (
              <Role key={r.title} icon={r.icon} title={r.title} description={r.description}/>
            ))}
          </Section>
          <Section title={'Sects and Violets'}>
            {script.travellers.filter(t => t.originalScript === 'Sects and Violets').map(r => (
              <Role key={r.title} icon={r.icon} title={r.title} description={r.description}/>
            ))}
          </Section>
          <Section title={'Bad Moon Rising'}>
            {script.travellers.filter(t => t.originalScript === 'Bad Moon Rising').map(r => (
              <Role key={r.title} icon={r.icon} title={r.title} description={r.description}/>
            ))}
          </Section>
          <Section title={'Experimentelle'}>
            {script.travellers.filter(t => t.originalScript === 'Experimentelle').map(r => (
              <Role key={r.title} icon={r.icon} title={r.title} description={r.description}/>
            ))}
          </Section>
        </View>
        <View style={styles.footNote}>
          <Text>© Steven Medway, bloodontheclocktower.com</Text>
          <Text>* Gilt nicht in der ersten Nacht</Text>
        </View>
      </Page>
    </Document>
  );
};
