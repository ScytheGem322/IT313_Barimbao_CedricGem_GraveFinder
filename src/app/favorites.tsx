import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppFrame, PageHeader, useThemeStyles } from '@/components/gravefinder-components';
import type { GraveFinderColors } from '@/constants/gravefinder-theme';
import { GraveRecord } from '@/data/graves';
import { useGraveFinder } from '@/context/gravefinder-context';

export default function FavoritesScreen() {
  const styles = useThemeStyles(createStyles);
  const { records, favorites, toggleFavorite } = useGraveFinder();
  const saved = records.filter((record) => favorites.includes(record.id));

  return (
    <AppFrame active="Profile">
      <View style={styles.screen}>
        <PageHeader title="My Favorites" />
        <FlatList
          data={saved}
          keyExtractor={(item) => item.id}
          contentContainerStyle={saved.length ? styles.list : styles.emptyList}
          renderItem={({ item }) => <FavoriteRow record={item} onOpen={() => router.push({ pathname: '/details', params: { id: item.id } })} onRemove={() => toggleFavorite(item.id)} />}
          ListEmptyComponent={<Text style={styles.emptyText}>No favorites yet. Save a grave from its details screen.</Text>}
        />
      </View>
    </AppFrame>
  );
}

function FavoriteRow({ record, onOpen, onRemove }: { record: GraveRecord; onOpen: () => void; onRemove: () => void }) {
  const styles = useThemeStyles(createStyles);
  return (
    <View style={styles.card}>
      <Pressable accessibilityRole="button" onPress={onOpen} style={styles.openArea}>
        <View style={styles.thumb}><Text style={styles.thumbPlus}>+</Text></View>
        <View style={styles.copy}>
          <Text style={styles.name}>{record.name}</Text>
          <Text style={styles.meta}>{record.graveId} · Section {record.section}</Text>
          <Text style={styles.meta}>{record.birthDate || 'Family plot'}{record.deathDate ? ` – ${record.deathDate}` : ''}</Text>
        </View>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Remove from favorites" onPress={onRemove} hitSlop={10}>
        <Text style={styles.heart}>♥</Text>
      </Pressable>
    </View>
  );
}

function createStyles(theme: GraveFinderColors) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  list: { padding: 14, gap: 9 },
  emptyList: { flexGrow: 1, padding: 28, alignItems: 'center', justifyContent: 'center' },
  card: { minHeight: 82, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.white, borderWidth: 1, borderColor: theme.line, borderRadius: 14, paddingHorizontal: 11 },
  openArea: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  thumb: { width: 50, height: 50, borderRadius: 10, backgroundColor: '#E5EDF4', alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  thumbPlus: { color: '#8798AA', fontSize: 24 },
  copy: { flex: 1 },
  name: { color: theme.ink, fontSize: 12, fontWeight: '700' },
  meta: { color: theme.muted, fontSize: 9, marginTop: 4 },
  heart: { color: theme.blue, fontSize: 20, paddingHorizontal: 5 },
  emptyText: { color: theme.muted, textAlign: 'center', fontSize: 13, lineHeight: 20 },
});
}
