import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppFrame, PageHeader, PrimaryButton, useThemeStyles } from '@/components/gravefinder-components';
import type { GraveFinderColors } from '@/constants/gravefinder-theme';
import { CemeteryLayout3D } from '@/components/cemetery-layout-3d';
import { useGraveFinder } from '@/context/gravefinder-context';

export default function GraveLocationWebScreen() {
  const styles = useThemeStyles(createStyles);
  const params = useLocalSearchParams<{ id?: string }>();
  const { recordById } = useGraveFinder();
  const record = recordById(typeof params.id === 'string' ? params.id : undefined);
  const [selectedLayoutBlock, setSelectedLayoutBlock] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ latitude: number; longitude: number; accuracy?: number | null } | null>(null);
  const [gpsState, setGpsState] = useState<'idle' | 'loading' | 'ready' | 'denied' | 'error'>('idle');

  function readBrowserLocation() {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      Alert.alert('Location unavailable', 'This browser does not provide device location.');
      setGpsState('error');
      return;
    }
    setGpsState('loading');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({ latitude: position.coords.latitude, longitude: position.coords.longitude, accuracy: position.coords.accuracy });
        setGpsState('ready');
      },
      (error) => setGpsState(error.code === error.PERMISSION_DENIED ? 'denied' : 'error'),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 },
    );
  }

  return (
    <AppFrame active="Map">
      <View style={styles.screen}>
        <PageHeader title="Grave Location" />
        <View style={styles.details}>
          <Text style={styles.name}>{record?.name ?? 'San Martin Cemetery'}</Text>
          <Text style={styles.meta}>{record ? `${record.graveId} · Section ${record.section}` : 'Villanueva, Misamis Oriental'}</Text>
          {record?.block && <Text style={styles.plotLocation}>Block {record.block} · Column {record.column} · Row {record.row}</Text>}
          <View style={styles.warning}><Text style={styles.warningText}>The highlighted block comes from the hand-drawn plan. Grave GPS pins and measured walking routes still need an on-site survey.</Text></View>
        </View>

        <View style={styles.mapWrap}>
          <CemeteryLayout3D selectedCode={selectedLayoutBlock ?? record?.block ?? ''} onSelect={(block) => setSelectedLayoutBlock(block.code)} focusTarget={Boolean(record?.block)} />
        </View>

        <View style={styles.gpsCard}>
          <Text style={styles.gpsTitle}>Your browser GPS</Text>
          <Text style={styles.gpsText}>
            {gpsState === 'ready' && coords
              ? `Accuracy ±${Math.round(coords.accuracy ?? 0)} m`
              : gpsState === 'denied'
                ? 'Location access was denied in the browser.'
                : gpsState === 'error'
                  ? 'Could not read your browser location.'
                  : gpsState === 'loading'
                    ? 'Reading your current location…'
                    : 'Allow location access to read your current coordinates.'}
          </Text>
          {coords && <Text style={styles.coordinates}>{coords.latitude.toFixed(6)}, {coords.longitude.toFixed(6)}</Text>}
          {record?.block && <Text style={styles.note}>Distance to this plot: unavailable until its GPS point is surveyed.</Text>}
          <Text style={styles.note}>The hand-drawn plan is not GPS-calibrated, so your location cannot be placed accurately on it yet.</Text>
          <PrimaryButton label={gpsState === 'loading' ? 'Getting Location…' : 'Read My GPS'} onPress={readBrowserLocation} disabled={gpsState === 'loading'} />
          <Pressable accessibilityRole="button" onPress={() => router.replace('/map')} style={styles.backButton}>
            <Text style={styles.backText}>Back to Cemetery Layout</Text>
          </Pressable>
        </View>
      </View>
    </AppFrame>
  );
}

function createStyles(theme: GraveFinderColors) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  details: { paddingHorizontal: 18, paddingTop: 12, gap: 4 },
  name: { color: theme.ink, fontSize: 16, fontWeight: '800' },
  meta: { color: theme.muted, fontSize: 10 },
  plotLocation: { color: theme.blue, fontSize: 10, fontWeight: '700' },
  warning: { marginTop: 7, padding: 8, borderRadius: 9, backgroundColor: '#FFF5E3' },
  warningText: { color: '#8C662D', fontSize: 9, lineHeight: 14 },
  mapWrap: { flex: 1, minHeight: 170, margin: 10, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#B5CBB6', backgroundColor: '#D5E4D1' },
  gpsCard: { padding: 14, marginHorizontal: 12, marginBottom: 8, backgroundColor: theme.white, borderRadius: 15, borderWidth: 1, borderColor: theme.line, gap: 8 },
  gpsTitle: { color: theme.ink, fontSize: 12, fontWeight: '800' },
  gpsText: { color: theme.muted, fontSize: 10 },
  coordinates: { color: theme.blue, fontSize: 11, fontWeight: '700' },
  note: { color: '#8C662D', fontSize: 9, lineHeight: 14 },
  backButton: { minHeight: 34, alignItems: 'center', justifyContent: 'center' },
  backText: { color: theme.blue, fontSize: 10, fontWeight: '700' },
});
}
