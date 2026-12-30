import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppFrame, PageHeader, useThemeStyles } from '@/components/gravefinder-components';
import type { ActiveGraveFinderTheme } from '@/constants/gravefinder-theme';
import { useGraveFinder } from '@/context/gravefinder-context';

export default function MyRecordsScreen() {
  const { records } = useGraveFinder();
  const styles = useThemeStyles(createStyles);
  const mine = records.filter((record) => record.source === 'user');

  return (
    <AppFrame active="Profile">
      <View style={styles.screen}>
        <PageHeader title="My Records" />
        <FlatList
          data={mine}
          keyExtractor={(item) => item.id}
          contentContainerStyle={mine.length ? styles.list : styles.emptyList}
          renderItem={({ item }) => (
            <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/details', params: { id: item.id } })} style={styles.card}>
              <View style={styles.thumb}><Text style={styles.thumbPlus}>+</Text></View>
              <View style={styles.copy}><Text style={styles.name}>{item.name}</Text><Text style={styles.meta}>{item.graveId} · Section {item.section}</Text></View>
              <Text style={styles.chevron}>{'>'}</Text>
            </Pressable>
          )}
          ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyTitle}>No records added yet</Text><Text style={styles.emptyText}>Add a grave record to keep it in this list.</Text></View>}
          ListFooterComponent={<Pressable onPress={() => router.push('/add')} style={styles.addButton}><Text style={styles.addButtonText}>+ Add Grave Record</Text></Pressable>}
        />
      </View>
    </AppFrame>
  );
}

function createStyles(theme: ActiveGraveFinderTheme) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  list: { padding: 14, gap: 9 },
  emptyList: { flexGrow: 1, padding: 14 },
  card: { minHeight: 72, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.white, borderWidth: 1, borderColor: theme.line, borderRadius: 13, padding: 10 },
  thumb: { width: 48, height: 48, borderRadius: 10, backgroundColor: '#E5EDF4', alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  thumbPlus: { color: '#8798AA', fontSize: 22 },
  copy: { flex: 1 },
  name: { color: theme.ink, fontSize: 12, fontWeight: '700' },
  meta: { color: theme.muted, fontSize: 10, marginTop: 4 },
  chevron: { color: '#8192A9', fontSize: 17, paddingHorizontal: 5 },
  empty: { flex: 1, minHeight: 200, alignItems: 'center', justifyContent: 'center', gap: 7 },
  emptyTitle: { color: theme.ink, fontSize: 14, fontWeight: '700' },
  emptyText: { color: theme.muted, fontSize: 11, textAlign: 'center' },
  addButton: { minHeight: 46, borderRadius: 12, backgroundColor: theme.isDark ? '#1555A8' : theme.blue, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  addButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});
}
