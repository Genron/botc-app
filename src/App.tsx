import React, {useEffect, useState} from 'react';
import './App.css';
import {CharacterSheet} from "./sheets/CharacterSheet";
import {TravellerSheet} from "./sheets/TravellerSheet";
import {StorytellerSheet} from "./sheets/StorytellerSheet";
import {PDFViewer} from '@react-pdf/renderer';
import {styles} from "./styles";
import {defaultScript, mapToScript, Script} from "./lookupMap";
import {draftToScriptFile, scriptFileToDraft} from "./scriptDraft";

export function App() {
  const [script, setScript] = useState<Script>(defaultScript);

  useEffect(() => {
    // fetch('/assets/scripts/Everyone%20Can%20Play.json')
    //fetch('/assets/scripts/Trouble%20Brewing.json')
    //fetch('/assets/scripts/Bad%20Moon%20Rising.json')
    //fetch('/assets/scripts/Sects%20and%20Violets.json')
    //fetch('/assets/scripts/the%20summoning.json')
    // fetch('/assets/scripts/swappin\'%20around.json')
    // fetch('/assets/scripts/poppy\'s%20identity%20crisis.json')
    //fetch('/assets/scripts/Imp Lleech and Lunatic Walk Into a Bar.json')
    fetch('/assets/scripts/No Dashii or not to be.json')
    //fetch('/assets/scripts/Travellers.json')
      .then(res => res.json())
      .then(file => scriptFileToDraft('default-script', file))
      .then(draftToScriptFile)
      .then(mapToScript)
      .then(setScript);
  }, []);

  const PDFDoc = <CharacterSheet script={script}/>;
  // const PDFDoc = <StorytellerSheet script={script}/>;
  //const PDFDoc = <TravellerSheet script={script}/>;

  return (
    <>
      <PDFViewer style={styles.PDFViewer}>
        {PDFDoc}
      </PDFViewer>
    </>
  );
}
