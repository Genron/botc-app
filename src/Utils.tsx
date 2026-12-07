import React, {PropsWithChildren} from 'react';
import {Image, Path, Svg, Text, View} from '@react-pdf/renderer';
import {styles} from "./styles";
import type {DjinnRule, NightEntry} from './lookupMap';
import roleIconCenters from './lookup/roleIconCenters.json';

const keepWholeWord = (word: string) => [word];
// Midpoint of the PNG's visible area (alpha >= 64), as a fraction of its height.
const iconCenterByPath: Record<string, number> = roleIconCenters;

export function Role(props: { icon?: string, title: string, description: string, isEvil?: boolean, hasDjinnRule?: boolean }) {
  const iconCenter = props.icon ? iconCenterByPath[props.icon] ?? 0.5 : 0.5;
  const objectPositionY = styles.roleIcon.height * (0.5 - iconCenter);

  return (
    <View style={styles.roleContainer}>
      {props.icon ? <Image src={props.icon} style={[styles.roleIcon, {objectPositionY}]}/> : <View style={styles.roleIcon}/>}
      <View style={styles.roleTextContent}>
        <View style={styles.roleHeading}>
          <Text style={props.isEvil === true ? styles.roleTitleEvil : props.isEvil === false ? styles.roleTitleGood : styles.roleTitleNeutral}>
            {props.title}
          </Text>
          {props.hasDjinnRule && <DjinnMark/>}
        </View>
        <Text style={styles.roleDescription} hyphenationCallback={keepWholeWord}>{props.description}</Text>
      </View>
    </View>
  );
}

function DjinnMark() {
  return (
    <Svg width={8} height={8} viewBox="0 0 12 12">
      <Path d="M7 0 2 7h4l-1 5 5-7H6z" fill="#6B368A"/>
    </Svg>
  );
}

export function DjinnRules({rules}: {rules: DjinnRule[]}) {
  if (!rules.length) return null;

  return (
    <View>
      <SectionHeader title="Djinn-Regeln"/>
      {rules.map(({roles: [first, second], description}) => (
        <View key={`${first.id}/${second.id}`} style={styles.djinnRow} wrap={false}>
          <DjinnMark/>
          <View style={styles.djinnText}>
            <Text style={styles.roleTitleNeutral}>{first.title} / {second.title}</Text>
            <Text hyphenationCallback={keepWholeWord}>{description}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

export function NightOrder({first, other, reverseOther = false}: {
  first: NightEntry[], other: NightEntry[], reverseOther?: boolean
}) {
  return (
    <View style={styles.wakeSection}>
      <NightColumn title="Erste Nacht" entries={first}/>
      <NightColumn title="Weitere Nächte" entries={other} reverse={reverseOther}/>
    </View>
  );
}

function NightColumn({title, entries, reverse = false}: {title: string, entries: NightEntry[], reverse?: boolean}) {
  return (
    <View style={reverse ? styles.wakeRolesRev : styles.wakeRoles}>
      <SectionHeader title={title} reverse={reverse}/>
      {entries.map((entry, index) => {
        const isMonster = entry.type === 'demon';
        if (isMonster && entries[index + 1]?.type === 'demon') return null;

        const grouped = isMonster && entries[index - 1]?.type === 'demon';
        const icon = !grouped && entry.icon ? <Image src={entry.icon} style={styles.roleIconSmall}/> : <View style={styles.roleIconSmall}/>;
        const name = <Text>{grouped ? 'Monster' : entry.title}</Text>;

        return (
          <View key={entry.id} style={styles.wakeRow} wrap={false}>
            {reverse ? <>{name}{icon}</> : <>{icon}{name}</>}
          </View>
        );
      })}
    </View>
  );
}

export function Section(props: PropsWithChildren<{ title: string }>) {
  const cells = React.Children.toArray(props.children);
  const rows = Array.from({length: Math.ceil(cells.length / 2)}, (_, row) => cells.slice(row * 2, row * 2 + 2));
  const [firstRow, ...remainingRows] = rows.map((rowCells, row) => (
    <View key={row} style={styles.roleGridRow} wrap={false}>
      {rowCells}
    </View>
  ));

  return (
    <>
      <View wrap={false}>
        <SectionHeader title={props.title} roleGrid/>
        {firstRow}
      </View>
      {remainingRows}
    </>
  );
}

export function SectionHeader(props: { title: string, reverse?: boolean, roleGrid?: boolean }) {
  const headerStyles = [
    styles.sectionHeader,
    ...(props.reverse ? [styles.sectionHeaderReverse] : []),
    ...(props.roleGrid ? [styles.roleGridSectionHeader] : []),
  ];

  return (
    <View style={headerStyles} minPresenceAhead={18}>
      <Text style={styles.sectionTitle}>{props.title}</Text>
      <View style={styles.sectionHeaderSeparator}/>
    </View>
  );
}

export function RoleGridFootnote({children}: PropsWithChildren) {
  return (
    <View style={[styles.footNote, styles.roleGridFootnote]} fixed>
      <Text>© Steven Medway, bloodontheclocktower.com</Text>
      {children}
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
