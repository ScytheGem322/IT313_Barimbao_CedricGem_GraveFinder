import { useLocalSearchParams } from 'expo-router';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE, type Region } from 'react-native-maps';
import { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { AppFrame, PageHeader, PrimaryButton, useThemeStyles } from '@/components/gravefinder-components';
import type { ActiveGraveFinderTheme } from '@/constants/gravefinder-theme';
import { CemeteryLayout3D } from '@/components/cemetery-layout-3d';
import { SAN_MARTIN_CANDIDATE_CENTER } from '@/data/graves';
import { useDeviceLocation } from '@/hooks/use-device-location';
import { useAppTheme, useGraveFinder } from '@/context/gravefinder-context';
import { distanceInMeters, formatDistance } from '@/utils/geo';

export default function GraveLocationScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const { recordById, settings } = useGraveFinder();
  const theme = useAppTheme();
  const styles = useThemeStyles(createStyles);
  const record = recordById(typeof params.id === 'string' ? params.id : undefined);
  const { coordinates, accuracy, status } = useDeviceLocation();
  const [navigating, setNavigating] = useState(false);
  const [selectedLayoutBlock, setSelectedLayoutBlock] = useState<string | null>(null);
  const hasTarget = record?.latitude !== null && record?.latitude !== undefined && record.longitude !== null;

  const region: Region = useMemo(() => ({
    latitude: hasTarget ? record.latitude as number : SAN_MARTIN_CANDIDATE_CENTER.latitude,
    longitude: hasTarget ? record.longitude as number : SAN_MARTIN_CANDIDATE_CENTER.longitude,
    latitudeDelta: 0.0017,
    longitudeDelta: 0.0017,
  }), [hasTarget, record?.latitude, record?.longitude]);

  const directDistance = coordinates && hasTarget && record
    ? distanceInMeters(coordinates, { latitude: record.latitude as number, longitude: record.longitude as number })
    : null;

  function toggleNavigation() {
    if (!record) {
      Alert.alert('Location not recorded', 'This grave does not have a surveyed GPS coordinate yet.');
      return;
    }
    if (!hasTarget && record.block) {
      setSelectedLayoutBlock(record.block);
      setNavigating((current) => !current);
      return;
    }
    if (!hasTarget) {
      Alert.alert('Location not recorded', 'This grave does not have a surveyed GPS coordinate yet.');
      return;
    }
    if (status !== 'ready') {
      Alert.alert('GPS not ready', 'Allow location access and wait for your current location before navigating.');
      return;
    }
    setNavigating((current) => !current);
  }

  return (
    <AppFrame active="Map">
      <View style={styles.screen}>
        <PageHeader title="Grave Location" />
        <View style={styles.mapWrap}>
          {record?.block ? (
            <CemeteryLayout3D selectedCode={selectedLayoutBlock ?? record.block} onSelect={(block) => setSelectedLayoutBlock(block.code)} focusTarget={Boolean(record?.block) && navigating} />
          ) : <MapView
            style={StyleSheet.absoluteFill}
            initialRegion={region}
            mapType="standard"
            provider={PROVIDER_GOOGLE}
            pitchEnabled={false}
            rotateEnabled={false}
            showsCompass
            showsUserLocation={status === 'ready'}
            showsMyLocationButton={false}
            toolbarEnabled={false}>
            {hasTarget && record && (
              <Marker coordinate={{ latitude: record.latitude as number, longitude: record.longitude as number }} title={record.name} description={`Demo coordinates · ${record.graveId}`} pinColor={theme.blue} />
            )}
            {navigating && settings.showNavigationPath && coordinates && hasTarget && record && (
              <Polyline
                coordinates={[coordinates, { latitude: record.latitude as number, longitude: record.longitude as number }]}
                strokeColor={theme.blue}
                strokeWidth={4}
                lineDashPattern={[8, 6]}
              />
            )}
          </MapView>}
          <View pointerEvents="none" style={styles.mapBadge}><Text style={styles.demoBadgeText}>{navigating && record?.block && !hasTarget ? 'ILLUSTRATIVE ROUTE · FOLLOW TO HIGHLIGHTED BLOCK' : record?.block ? 'HAND-DRAWN PLAN · BLOCK HIGHLIGHTED' : '2D MAP · DEMO GRAVE COORDINATES'}</Text></View>
          <View style={styles.demoBadge}><Text style={styles.demoBadgeText}>2D MAP · DEMO GRAVE COORDINATES</Text></View>
        </View>
        <View pointerEvents="none" style={styles.planBadge}><Text style={styles.demoBadgeText}>{record?.block ? 'HAND-DRAWN PLAN · BLOCK HIGHLIGHTED' : '2D MAP · DEMO GRAVE COORDINATES'}</Text></View>
        <View style={styles.locationStatus}>
          <View style={[styles.dot, status === 'ready' && styles.dotReady, status === 'denied' && styles.dotDenied]} />
          <Text style={styles.statusText}>
            {status === 'ready' ? `GPS active · accuracy ±${Math.round(accuracy ?? 0)} m` : status === 'denied' ? 'Location permission denied' : status === 'error' ? 'GPS location unavailable' : 'Getting your location...'}
          </Text>
        </View>
        <View style={styles.bottomCard}>
          <View style={styles.cardTop}>
            <View style={styles.cardCopy}>
              <Text style={styles.person}>{record?.name ?? 'Unknown grave'}</Text>
              {record?.block && <Text style={styles.plotLocation}>Block {record.block} · Column {record.column} · Row {record.row}</Text>}
              <Text style={styles.meta}>{record ? `${record.graveId} · Section ${record.section}` : 'No grave selected'}</Text>
            </View>
            <View style={styles.distancePill}>
              <Text style={styles.distance}>{directDistance === null ? '--' : formatDistance(directDistance)}</Text>
              <Text style={styles.distanceLabel}>{directDistance !== null ? 'from GPS' : record?.block ? 'needs survey' : 'direct'}</Text>
            </View>
          </View>
          {record?.isDemo && <Text style={styles.warning}>Demo coordinates only. This is not a verified walking route. Cemetery paths must be mapped on site.</Text>}
          {!record?.isDemo && !hasTarget && !record?.block && <Text style={styles.warning}>No GPS pin saved for this record yet.</Text>}
          {!settings.showNavigationPath && navigating && hasTarget && <Text style={styles.warning}>Navigation path display is turned off in Settings.</Text>}
          {record?.block && !hasTarget && <Text style={styles.warning}>This plot is marked on the layout. Survey its GPS point before using distance or turn-by-turn directions.</Text>}
          <PrimaryButton
            label={navigating ? (hasTarget ? 'Stop Navigation' : 'Stop Block Guide') : (hasTarget ? 'Start Navigation' : 'Start Block Guide')}
            onPress={toggleNavigation}
            disabled={!record || (!hasTarget && !record.block) || (hasTarget && status !== 'ready')}
          />
          {navigating && record?.block && !hasTarget && <Text style={styles.navigationHint}>Follow the highlighted {record.block} block, then use Column {record.column} and Row {record.row} to find the plot. GPS distance and walking directions need a surveyed grave coordinate.</Text>}
          {navigating && hasTarget && <Text style={styles.navigationHint}>Blue dashed line shows straight-line direction, not a safe path along walkways.</Text>}
        </View>
      </View>
    </AppFrame>
  );
}

function createStyles(theme: ActiveGraveFinderTheme) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  mapWrap: { flex: 1, minHeight: 250, margin: 10, borderRadius: 16, overflow: 'hidden', backgroundColor: '#E7EEDC' },
  demoBadge: { display: 'none' },
  planBadge: { display: 'none' },
  mapBadge: { position: 'absolute', top: 10, left: 10, zIndex: 10, backgroundColor: 'rgba(255,255,255,0.95)', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 8 },
  demoBadgeText: { color: '#765B2A', fontSize: 8, fontWeight: '800' },
  locationStatus: { minHeight: 34, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 17 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#D5A644' },
  dotReady: { backgroundColor: theme.green },
  dotDenied: { backgroundColor: '#D85858' },
  statusText: { color: theme.muted, fontSize: 10 },
  bottomCard: { backgroundColor: theme.white, marginHorizontal: 12, marginBottom: 9, borderWidth: 1, borderColor: theme.line, borderRadius: 17, padding: 14, gap: 10 },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  cardCopy: { flex: 1 },
  person: { color: theme.ink, fontSize: 14, fontWeight: '700' },
  plotLocation: { color: theme.blue, fontSize: 10, fontWeight: '700', marginTop: 4 },
  meta: { color: theme.muted, fontSize: 10, marginTop: 4 },
  distancePill: { borderRadius: 10, backgroundColor: theme.pale, paddingHorizontal: 10, paddingVertical: 6, alignItems: 'center' },
  distance: { color: theme.blue, fontSize: 12, fontWeight: '800' },
  distanceLabel: { color: theme.muted, fontSize: 8 },
  warning: { color: '#8C662D', backgroundColor: '#FFF6E5', borderRadius: 8, padding: 8, fontSize: 9, lineHeight: 14 },
  navigationHint: { color: theme.muted, fontSize: 9, lineHeight: 13 },
});
}
