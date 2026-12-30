import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppFrame, PageHeader, useThemeStyles } from '@/components/gravefinder-components';
import type { ActiveGraveFinderTheme } from '@/constants/gravefinder-theme';
import { GraveRecord } from '@/data/graves';
import { useGraveFinder } from '@/context/gravefinder-context';

type SearchFilter = 'All' | 'Name' | 'Grave ID' | 'Section';
const FILTERS: SearchFilter[] = ['All', 'Name', 'Grave ID', 'Section'];

export default function SearchScreen() {
  const params = useLocalSearchParams<{ q?: string; section?: string }>();
  const { records } = useGraveFinder();
  const styles = useThemeStyles(createStyles);
  const [query, setQuery] = useState(typeof params.q === 'string' ? params.q : typeof params.section === 'string' ? params.section : '');
  const [filter, setFilter] = useState<SearchFilter>(params.section ? 'Section' : 'All');

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return records.filter((record) => !record.isDemo).filter((record) => {
      if (!normalized) return true;
      if (filter === 'Name') return [record.name, ...(record.aliases ?? [])].some((value) => value.toLowerCase().includes(normalized));
      if (filter === 'Grave ID') return record.graveId.toLowerCase().includes(normalized);
      if (filter === 'Section') {
        const sectionQuery = normalized.replace('section', '').trim();
        return record.section.toLowerCase().includes(sectionQuery) || (record.block?.toLowerCase().includes(sectionQuery) ?? false);
      }
      return [record.name, ...(record.aliases ?? []), record.graveId, record.section, record.cemetery, record.block ?? '', String(record.column ?? ''), String(record.row ?? '')].some((value) => value.toLowerCase().includes(normalized));
    });
  }, [filter, query, records]);

  function openRecord(record: GraveRecord) {
    router.push({ pathname: '/details', params: { id: record.id } });
  }

  return (
    <AppFrame active="Search">
      <View style={styles.screen}>
        <PageHeader title="Search Graves" />
        <View style={styles.searchBox}>
          <View style={styles.searchLens} />
          <TextInput
            autoFocus
            accessibilityLabel="Search by name, grave ID, or section"
            placeholder="Search name, grave ID, or section..."
            placeholderTextColor="#8290A4"
            returnKeyType="search"
            value={query}
            onChangeText={setQuery}
            style={styles.input}
          />
          {query.length > 0 && <Pressable onPress={() => setQuery('')}><Text style={styles.clear}>x</Text></Pressable>}
        </View>
        <View style={styles.filters}>
          {FILTERS.map((item) => (
            <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, filter === item && styles.filterActive]}>
              <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.resultCount}>{results.length} {results.length === 1 ? 'result' : 'results'}</Text>
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          contentContainerStyle={results.length === 0 ? styles.emptyList : styles.list}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <Pressable accessibilityRole="button" onPress={() => openRecord(item)} style={({ pressed }) => [styles.resultCard, pressed && styles.pressed]}>
              <Image source={item.photoUri ? { uri: item.photoUri } : item.photoAsset ?? require('@/assets/images/gravefinder-headstone-demo.jpg')} style={styles.graveThumb} resizeMode="cover" />
              <View style={styles.resultCopy}>
                <Text style={styles.personName}>{item.name}</Text>
                <Text style={styles.detailLine}>{item.graveId} · Section {item.section}</Text>
                {item.block && <Text style={styles.detailLine}>Block {item.block} · Column {item.column} · Row {item.row}</Text>}
                {(item.birthDate || item.deathDate) && <Text style={styles.detailLine}>{item.birthDate}{item.deathDate ? ` - ${item.deathDate}` : ''}</Text>}
              </View>
              <Text style={styles.chevron}>{'>'}</Text>
            </Pressable>
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>No matching records. Try another name or grave ID.</Text>}
        />
      </View>
    </AppFrame>
  );
}

function createStyles(theme: ActiveGraveFinderTheme) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  searchBox: { height: 46, marginHorizontal: 16, marginTop: 14, borderRadius: 12, borderWidth: 1, borderColor: theme.line, backgroundColor: theme.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13 },
  searchLens: { width: 14, height: 14, borderRadius: 7, borderWidth: 1.7, borderColor: theme.blue, marginRight: 10 },
  input: { flex: 1, color: theme.ink, fontSize: 13, padding: 0, height: 44 },
  clear: { color: '#8795A8', fontSize: 18, paddingHorizontal: 5 },
  filters: { flexDirection: 'row', gap: 7, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 9 },
  filter: { flex: 1, minHeight: 29, alignItems: 'center', justifyContent: 'center', borderRadius: 15, backgroundColor: '#EAF2FB' },
  filterActive: { backgroundColor: theme.blue },
  filterText: { color: '#385270', fontSize: 9, fontWeight: '600' },
  filterTextActive: { color: theme.isDark ? '#0F1723' : '#FFFFFF' },
  resultCount: { color: theme.muted, fontSize: 10, paddingHorizontal: 18, paddingVertical: 6 },
  list: { paddingHorizontal: 14, paddingBottom: 16, gap: 8 },
  emptyList: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  resultCard: { minHeight: 80, backgroundColor: theme.white, borderRadius: 13, borderWidth: 1, borderColor: theme.line, padding: 10, flexDirection: 'row', alignItems: 'center' },
  graveThumb: { width: 52, height: 52, borderRadius: 11, backgroundColor: '#E6EEF5', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  thumbCross: { color: '#8596A8', fontSize: 22, fontWeight: '500' },
  resultCopy: { flex: 1 },
  personName: { color: theme.ink, fontSize: 12, fontWeight: '700' },
  detailLine: { color: theme.muted, fontSize: 9, marginTop: 4 },
  chevron: { color: '#8294AB', fontSize: 17, paddingHorizontal: 3 },
  emptyText: { color: theme.muted, fontSize: 13, textAlign: 'center', lineHeight: 20 },
  pressed: { opacity: 0.8 },
});
}
