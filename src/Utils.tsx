import React, {PropsWithChildren} from 'react';
import {Image, Text, View} from '@react-pdf/renderer';
import {styles} from "./styles";
import jinxes from "./lookup/jinxes.json";

export function Role(props: { icon?: string, title: string, description: string, isEvil?: boolean }) {
  if (!props.icon) {
    console.warn(`no icon for role ${props.title} present`);
  }
  return (
    <View style={styles.roleContainer}>
      <Image src={props.icon} style={styles.roleIcon}/>
      <View style={styles.roleTextContent}>
        <Text
          style={props.isEvil === true ? styles.roleTitleEvil : props.isEvil === false ? styles.roleTitleGood : styles.roleTitleNeutral}>{props.title}</Text>
        <Text style={styles.roleDescription}>{props.description}</Text>
      </View>
    </View>
  );
}

export function Section(props: PropsWithChildren<{ title: string }>) {
  return (
    <>
      <SectionHeader title={props.title}/>
      <View style={styles.section}>
        {props.children}
      </View>
    </>
  );
}

export function SectionHeader(props: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{props.title}</Text>
      <View style={styles.sectionHeaderSeparator}/>
    </View>
  );
}

export function Header(props: { title: string, subtitle: string }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{props.title}</Text>
      <Text style={styles.subtitle}>{props.subtitle}</Text>
    </View>
  );
}

export function PlayerCount() {
  return (
    <View>
      <SectionHeader title={'Rollenverteilung'}/>
      <View style={styles.playerCount}>
        <Text style={styles.characterType}>Spieler</Text>
        <Text style={styles.characterCount}>5</Text>
        <Text style={styles.characterCount}>6</Text>
        <Text style={styles.characterCount}>7</Text>
        <Text style={styles.characterCount}>8</Text>
        <Text style={styles.characterCount}>9</Text>
        <Text style={styles.characterCount}>10</Text>
        <Text style={styles.characterCount}>11</Text>
        <Text style={styles.characterCount}>12</Text>
        <Text style={styles.characterCount}>13</Text>
        <Text style={styles.characterCount}>14</Text>
        <Text style={styles.characterCount}>15+</Text>
      </View>
      <View style={styles.playerCountGood}>
        <Text style={styles.characterType}>Dorfbewohner</Text>
        <Text style={styles.characterCount}>3</Text>
        <Text style={styles.characterCount}>3</Text>
        <Text style={styles.characterCount}>5</Text>
        <Text style={styles.characterCount}>5</Text>
        <Text style={styles.characterCount}>5</Text>
        <Text style={styles.characterCount}>7</Text>
        <Text style={styles.characterCount}>7</Text>
        <Text style={styles.characterCount}>7</Text>
        <Text style={styles.characterCount}>9</Text>
        <Text style={styles.characterCount}>9</Text>
        <Text style={styles.characterCount}>9</Text>
      </View>
      <View style={styles.playerCountGood}>
        <Text style={styles.characterType}>Aussenseiter</Text>
        <Text style={styles.characterCount}>0</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>0</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>2</Text>
        <Text style={styles.characterCount}>0</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>2</Text>
        <Text style={styles.characterCount}>0</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>2</Text>
      </View>
      <View style={styles.playerCountEvil}>
        <Text style={styles.characterType}>Handlanger</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>2</Text>
        <Text style={styles.characterCount}>2</Text>
        <Text style={styles.characterCount}>2</Text>
        <Text style={styles.characterCount}>3</Text>
        <Text style={styles.characterCount}>3</Text>
        <Text style={styles.characterCount}>3</Text>
      </View>
      <View style={styles.playerCountEvil}>
        <Text style={styles.characterType}>Monster</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
        <Text style={styles.characterCount}>1</Text>
      </View>
    </View>
  );
}