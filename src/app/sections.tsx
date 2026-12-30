import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppFrame, PageHeader, useThemeStyles } from '@/components/gravefinder-components';
import type { GraveFinderColors } from '@/constants/gravefinder-theme';
import { CEMETERY_SECTIONS } from '@/data/graves';

export default function SectionsScreen() {
  const styles = useThemeStyles(createStyles);
  return (
    <AppFrame active="Map">
      <View style={styles.screen}>
        <PageHeader title="Cemetery Sections" />
        <Text style={styles.subtitle}>Choose a section to search its records.</Text>
        <ScrollView contentContainerStyle={styles.list}>
          {CEMETERY_SECTIONS.map((section) => (
            <Pressable key={section.id} accessibilityRole="button" onPress={() => router.push({ pathname: '/search', params: { section: section.id } })} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
              <Image source={require('@/assets/images/gravefinder-welcome.jpg')} style={styles.image} resizeMode="cover" />
              <View style={styles.copy}>
                <Text style={styles.title}>Section {section.id}</Text>
                <Text style={styles.count}>{section.graveCount} graves · sample count</Text>
              </View>
              <Text style={styles.chevron}>{'>'}</Text>
            </Pressable>
          ))}
          <Text style={styles.notice}>Section names and grave counts are demo content until the cemetery layout is verified.</Text>
        </ScrollView>
      </View>
    </AppFrame>
  );
}

function createStyles(theme: GraveFinderColors) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  subtitle: { color: theme.muted, fontSize: 11, paddingHorizontal: 18, paddingVertical: 12 },
  list: { paddingHorizontal: 14, paddingBottom: 16, gap: 10 },
  card: { minHeight: 104, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.white, borderRadius: 15, borderWidth: 1, borderColor: theme.line, padding: 10 },
  image: { width: 84, height: 82, borderRadius: 11, backgroundColor: '#E4EDF4' },
  copy: { flex: 1, paddingHorizontal: 13 },
  title: { color: theme.ink, fontSize: 14, fontWeight: '700' },
  count: { color: theme.muted, fontSize: 10, marginTop: 5 },
  chevron: { color: '#8192A9', fontSize: 17, paddingHorizontal: 5 },
  notice: { color: '#8C662D', backgroundColor: '#FFF5E3', padding: 10, borderRadius: 9, fontSize: 9, lineHeight: 14 },
  pressed: { opacity: 0.82 },
});
}
