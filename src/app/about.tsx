import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppFrame, PageHeader, useThemeStyles } from '@/components/gravefinder-components';
import type { GraveFinderColors } from '@/constants/gravefinder-theme';

export default function AboutScreen() {
  const styles = useThemeStyles(createStyles);
  return (
    <AppFrame active="Profile">
      <View style={styles.screen}>
        <PageHeader title="About" />
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.logo}><Text style={styles.logoCross}>+</Text></View>
          <Text style={styles.name}>GraveFinder</Text>
          <Text style={styles.version}>Version 1.0.0 · pilot</Text>
          <Text style={styles.description}>A cemetery record and grave-finding app intended to help families find and remember loved ones.</Text>
          <View style={styles.notice}><Text style={styles.noticeTitle}>About the San Martin map</Text><Text style={styles.noticeText}>The public cemetery point is approximate. Demo grave pins are fictional and have not been surveyed. Confirm the cemetery entrance, paths, sections, and each grave coordinate before relying on navigation.</Text></View>
          <View style={styles.links}>
            {['Features', 'Privacy Policy', 'Terms of Service'].map((label) => (
              <View key={label} style={styles.linkRow}><Text style={styles.linkMark}>i</Text><Text style={styles.linkLabel}>{label}</Text><Text style={styles.chevron}>{'>'}</Text></View>
            ))}
          </View>
        </ScrollView>
      </View>
    </AppFrame>
  );
}

function createStyles(theme: GraveFinderColors) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 24, alignItems: 'center' },
  logo: { width: 88, height: 88, borderRadius: 44, backgroundColor: '#E5F0FC', alignItems: 'center', justifyContent: 'center' },
  logoCross: { color: theme.blue, fontSize: 45, fontWeight: '600' },
  name: { color: theme.deepBlue, fontSize: 25, fontWeight: '800', marginTop: 14 },
  version: { color: theme.muted, fontSize: 10, marginTop: 4 },
  description: { color: theme.muted, fontSize: 12, lineHeight: 19, textAlign: 'center', marginTop: 18, maxWidth: 320 },
  notice: { alignSelf: 'stretch', borderRadius: 13, backgroundColor: theme.subtle, padding: 13, marginTop: 20 },
  noticeTitle: { color: theme.ink, fontSize: 11, fontWeight: '800', marginBottom: 6 },
  noticeText: { color: theme.muted, fontSize: 10, lineHeight: 16 },
  links: { alignSelf: 'stretch', backgroundColor: theme.white, borderWidth: 1, borderColor: theme.line, borderRadius: 13, marginTop: 18, paddingHorizontal: 13 },
  linkRow: { minHeight: 44, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.line },
  linkMark: { color: theme.blue, fontSize: 12, fontWeight: '800', width: 30 },
  linkLabel: { flex: 1, color: theme.ink, fontSize: 11 },
  chevron: { color: '#8192A9', fontSize: 16 },
});
}
