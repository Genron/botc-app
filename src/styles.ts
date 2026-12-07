import {Font, StyleSheet} from "@react-pdf/renderer";

const FontFamily = {
  DUMBLEDOR: {
    family: 'Dumbledor',
    src: `${process.env.PUBLIC_URL}/assets/fonts/dumbledor.1.ttf`
  },
  DUMBLEDOR_ITALIC: {
    family: 'Dumbledor Italic',
    src: `${process.env.PUBLIC_URL}/assets/fonts/dumbledor.1-italic.ttf`
  },
  DUMBLEDOR_THIN: {
    family: 'Dumbledor Thin',
    src: `${process.env.PUBLIC_URL}/assets/fonts/dumbledor.1-thin.ttf`
  },
  SEGOE_UI: {
    family: 'Segoe UI',
    src: `${process.env.PUBLIC_URL}/assets/fonts/Segoe%20UI.ttf`
  },
  SEGOE_UI_BOLD: {
    family: 'Segoe UI Bold',
    src: `${process.env.PUBLIC_URL}/assets/fonts/Segoe%20UI%20Bold.ttf`
  },
  SEGOE_UI_ITALIC: {
    family: 'Segoe UI Italic',
    src: `${process.env.PUBLIC_URL}/assets/fonts/Segoe%20UI%20Italic.ttf`
  },
  SEGOE_UI_BOLD_ITALIC: {
    family: 'Segoe UI Bold Italic',
    src: `${process.env.PUBLIC_URL}/assets/fonts/Segoe%20UI%20Bold%20Italic.ttf`
  },
}

Object.values(FontFamily).forEach(Font.register)

const fontSizeTitle = '1.25rem';
const fontSizeSubTitle = '0.7rem';
const fontSizeSectionTitle = '0.55rem';
const fontSizeText = '0.45rem';

export const styles = StyleSheet.create({
  PDFViewer: {
    width: '99dvw',
    height: '99dvh',
  },
  page: {
    fontFamily: FontFamily.DUMBLEDOR.family,
    padding: '20 27 10 27',
    justifyContent: 'space-between',
  },
  pageSt: {
    fontFamily: FontFamily.DUMBLEDOR.family,
    padding: '20 27 10 27',
    justifyContent: 'flex-start',
  },
  roleGridPage: {
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    //justifyContent: 'center',
  },
  title: {
    fontSize: fontSizeTitle,
  },
  subtitle: {
    fontFamily: FontFamily.DUMBLEDOR_ITALIC.family,
    fontSize: fontSizeSubTitle,
    margin: '0 0 1 10',
  },
  roleGridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    marginBottom: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    //justifyContent: 'center',
    margin: '10 0 7 0',
  },
  sectionHeaderReverse: {
    alignSelf: 'stretch',
    flexDirection: 'row-reverse',
  },
  roleGridSectionHeader: {
    margin: '8 0 5 0',
  },
  sectionTitle: {
    fontFamily: FontFamily.DUMBLEDOR.family,
    color: 'gray',
    textTransform: 'uppercase',
    fontSize: fontSizeSectionTitle,
  },
  sectionHeaderSeparator: {
    borderColor: 'gray',
    borderWidth: 0.5,
    flexGrow: 1,
    margin: '0 5 0 5',
  },
  sectionHeaderSeparatorSt: {
    borderColor: 'gray',
    borderWidth: 0.5,
    width: 17, // 27 - 5 - 5
    margin: '0 5 0 -22',
  },
  sectionHeaderSeparatorStRev: {
    borderColor: 'gray',
    borderWidth: 0.5,
    flexGrow: 1,
    margin: '0 -22 0 5',
    //margin: '0 5 0 5',
  },
  roleContainer: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 4,
  },
  roleIcon: {
    width: 32,
    height: 32,
    flexShrink: 0,
  },
  roleIconSmall: {
    width: 26,
    height: 26,
    flexShrink: 0,
  },
  roleTextContent: {
    fontFamily: FontFamily.SEGOE_UI.family,
    fontSize: fontSizeText,

    alignSelf: 'flex-start',
    paddingTop: 2,
    flex: 1,
    minWidth: 0,
  },
  roleHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 4,
  },
  djinnRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    columnGap: 5,
    marginBottom: 6,
  },
  djinnText: {
    flex: 1,
    fontFamily: FontFamily.SEGOE_UI.family,
    fontSize: 9,
  },
  roleTitleEvil: {
    fontFamily: FontFamily.SEGOE_UI_BOLD.family,
    color: '#940A0D',
  },
  roleTitleGood: {
    fontFamily: FontFamily.SEGOE_UI_BOLD.family,
    color: '#0064B1',
  },
  roleTitleNeutral: {
    fontFamily: FontFamily.SEGOE_UI_BOLD.family,
    //color: '#0064B1',
  },
  roleDescription: {
    fontFamily: FontFamily.SEGOE_UI.family,
  },
  footNote: {
    fontFamily: FontFamily.SEGOE_UI.family,
    flexDirection: 'row',
    justifyContent: 'space-between',
    color: 'gray',
    fontSize: fontSizeText,
    height: 'auto',
  },
  roleGridFootnote: {
    position: 'absolute',
    bottom: 10,
    left: 27,
    right: 27,
  },
  playerCount: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'space-between',
    paddingBottom: 6,
  },
  playerCountGood: {
    color: '#0064B1',
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'space-between',
    paddingBottom: 6,
  },
  playerCountEvil: {
    color: '#940A0D',
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'space-between',
    paddingBottom: 6,
  },
  characterType: {
    fontSize: 12,
    width: '18%',
    textAlign: 'right',
  },
  characterCount: {
    fontSize: 12,
    width: '5%',
    textAlign: 'center',
  },
  wakeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  wakeRoles: {
    flexGrow: 1,
  },
  wakeRolesRev: {
    flexGrow: 1,
    alignItems: 'flex-end',
  },
  wakeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 4,
    fontSize: 12,
  },
});
