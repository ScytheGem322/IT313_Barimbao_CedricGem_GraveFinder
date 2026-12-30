import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppFrame, useThemeStyles } from '@/components/gravefinder-components';
import type { ActiveGraveFinderTheme } from '@/constants/gravefinder-theme';
import { CemeteryLayout3D } from '@/components/cemetery-layout-3d';
import { SAN_MARTIN_LAYOUT, type CemeteryBlock } from '@/data/cemetery-layout';
import { useDeviceLocation } from '@/hooks/use-device-location';

export default function MapScreen() {
  const styles = useThemeStyles(createStyles);
  const { coordinates, accuracy, status } = useDeviceLocation();
  const [query, setQuery] = useState('');
  const [selectedBlock, setSelectedBlock] = useState<CemeteryBlock>(SAN_MARTIN_LAYOUT[0]);

  function submitSearch() {
    router.push({ pathname: '/search', params: { q: query } });
  }

  return (
    <AppFrame active="Map">
      <View style={styles.screen}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.brand}>GraveFinder</Text>
            <Text style={styles.subtitle}>San Martin Public Cemetery · Villanueva</Text>
          </View>
          <Pressable accessibilityRole="button" onPress={() => router.push('/profile')} style={styles.profileButton}>
            <Text style={styles.profileMark}>P</Text>
          </Pressable>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchLens}>⌕</Text>
          <TextInput
            accessibilityLabel="Search grave records"
            placeholder="Search name, grave ID, or section..."
            placeholderTextColor="#8290A4"
            returnKeyType="search"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={submitSearch}
            style={styles.searchInput}
          />
        </View>

        <View style={styles.mapTitleRow}>
          <View style={styles.liveBadge}><View style={[styles.statusDot, status === 'ready' && styles.statusDotOn, status === 'denied' && styles.statusDotOff]} /><Text style={styles.liveText}>{status === 'ready' ? 'GPS ON' : status === 'denied' ? 'GPS OFF' : 'GPS…'}</Text></View>
          <Text style={styles.mapTitle}>3D CEMETERY LAYOUT</Text>
        </View>

        <View style={styles.mapWrap}>
          <CemeteryLayout3D selectedCode={selectedBlock.code} onSelect={setSelectedBlock} />
        </View>

        <View style={styles.locationStatus}>
          <View style={[styles.statusDot, status === 'ready' && styles.statusDotOn, status === 'denied' && styles.statusDotOff]} />
          <View style={styles.locationCopy}>
            <Text style={styles.statusText}>
              {status === 'ready' ? `Phone GPS active · accuracy ±${Math.round(accuracy ?? 0)} m` : status === 'denied' ? 'Allow location access to read your phone GPS' : status === 'error' ? 'Phone GPS location unavailable' : 'Getting your phone GPS location…'}
            </Text>
            {coordinates && <Text style={styles.coordinates}>{coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}</Text>}
          </View>
        </View>

        <View style={styles.placeCard}>
          <View style={styles.placeCopy}>
            <Text style={styles.placeTitle}>{selectedBlock.code} · {selectedBlock.count} plots</Text>
            <Text style={styles.placeSubtitle}>Selected block from the hand-drawn plan</Text>
          </View>
          <Pressable accessibilityRole="button" onPress={() => router.push('/search')} style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Search</Text>
          </Pressable>
          <Text style={styles.disclaimer}>GPS is read separately; survey the cemetery boundary and paths before placing a GPS dot on this layout.</Text>
        </View>
      </View>
    </AppFrame>
  );
}

function createStyles(theme: ActiveGraveFinderTheme) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  topBar: { minHeight: 55, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: theme.deepBlue, fontSize: 20, fontWeight: '800' },
  subtitle: { color: theme.muted, fontSize: 10, marginTop: 2 },
  profileButton: { width: 38, height: 38, borderRadius: 20, backgroundColor: '#E5EFFA', alignItems: 'center', justifyContent: 'center' },
  profileMark: { color: theme.blue, fontWeight: '800', fontSize: 13 },
  searchBox: { height: 43, marginHorizontal: 16, backgroundColor: theme.white, borderRadius: 13, borderWidth: 1, borderColor: theme.line, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13 },
  searchLens: { color: theme.blue, fontSize: 21, width: 25, fontWeight: '700' },
  searchInput: { flex: 1, color: theme.ink, fontSize: 12, height: 42, padding: 0 },
  mapTitleRow: { minHeight: 35, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  mapTitle: { color: '#687C70', fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  liveBadge: { flexDirection: 'row', gap: 5, alignItems: 'center', backgroundColor: '#E7F5EC', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4 },
  liveText: { color: '#377B57', fontSize: 8, fontWeight: '800' },
  mapWrap: { flex: 1, minHeight: 210, marginHorizontal: 10, overflow: 'hidden', borderRadius: 17, backgroundColor: '#D5E4D1', borderWidth: 1, borderColor: '#B5CBB6' },
  locationStatus: { minHeight: 38, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 17 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E1A73B' },
  statusDotOn: { backgroundColor: theme.green },
  statusDotOff: { backgroundColor: '#D35B5B' },
  locationCopy: { flex: 1 },
  statusText: { color: theme.muted, fontSize: 9 },
  coordinates: { color: '#8A98A9', fontSize: 8, marginTop: 2 },
  placeCard: { marginHorizontal: 12, marginBottom: 8, padding: 12, paddingBottom: 22, borderRadius: 15, backgroundColor: theme.white, borderWidth: 1, borderColor: theme.line, flexDirection: 'row', alignItems: 'center' },
  placeCopy: { flex: 1 },
  placeTitle: { color: theme.ink, fontSize: 12, fontWeight: '700' },
  placeSubtitle: { color: theme.muted, fontSize: 9, marginTop: 3 },
  searchButton: { minWidth: 60, height: 34, borderRadius: 10, backgroundColor: theme.isDark ? '#1555A8' : theme.blue, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  searchButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  disclaimer: { position: 'absolute', left: 12, right: 10, bottom: 6, color: '#9B6F32', fontSize: 7 },
});
}
