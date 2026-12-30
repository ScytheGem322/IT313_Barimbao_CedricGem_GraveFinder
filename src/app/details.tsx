import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppFrame, PageHeader, PrimaryButton, SecondaryButton, useThemeStyles } from '@/components/gravefinder-components';
import type { ActiveGraveFinderTheme } from '@/constants/gravefinder-theme';
import { useGraveFinder } from '@/context/gravefinder-context';

export default function GraveDetailsScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const { recordById, favorites, toggleFavorite, deleteRecord } = useGraveFinder();
  const styles = useThemeStyles(createStyles);
  const record = recordById(typeof params.id === 'string' ? params.id : undefined);

  if (!record) {
    return (
      <AppFrame active="Search">
        <View style={styles.screen}>
          <PageHeader title="Grave Details" />
          <View style={styles.missing}><Text style={styles.missingText}>Record not found.</Text><SecondaryButton label="Back to Search" onPress={() => router.replace('/search')} /></View>
        </View>
      </AppFrame>
    );
  }

  const isFavorite = favorites.includes(record.id);

  return (
    <AppFrame active="Search">
      <View style={styles.screen}>
        <PageHeader title="Grave Details" />
        <ScrollView contentContainerStyle={styles.content}>
          <Image source={record.photoUri ? { uri: record.photoUri } : record.photoAsset ?? require('@/assets/images/gravefinder-headstone-demo.jpg')} style={styles.photo} resizeMode="cover" />
          <View style={styles.nameBlock}>
            <Text style={styles.name}>{record.name}</Text>
            <Text style={styles.meta}>{record.graveId} · Section {record.section}</Text>
            {(record.birthDate || record.deathDate) && <Text style={styles.dates}>{record.birthDate}{record.deathDate ? ` - ${record.deathDate}` : ''}</Text>}
          </View>
          {record.isDemo && <View style={styles.demoNotice}><Text style={styles.demoNoticeText}>DEMO RECORD · Grave coordinates are not verified.</Text></View>}
          <View style={styles.infoCard}>
            <InfoRow label="Section" value={`Section ${record.section}`} />
            <InfoRow label="Grave ID" value={record.graveId} />
            <InfoRow label="Cemetery" value={record.cemetery} />
            {record.block && <InfoRow label="Block" value={record.block} />}
            {record.column !== undefined && <InfoRow label="Column" value={String(record.column)} />}
            {record.row !== undefined && <InfoRow label="Row" value={String(record.row)} />}
            {record.block && <InfoRow label="GPS distance" value="Needs on-site survey" />}
            <InfoRow label="Type" value={record.graveType} />
            <InfoRow label="Status" value={record.status} last />
          </View>
          <PrimaryButton label="View on Map" onPress={() => router.push({ pathname: '/location', params: { id: record.id } })} />
          <View style={styles.actions}>
            <SecondaryButton label="Share" onPress={() => Alert.alert('Sharing is not enabled', 'Grave details stay on this device in this pilot.')} />
            <Pressable onPress={() => toggleFavorite(record.id)} style={styles.favoriteButton} accessibilityRole="button">
              <Text style={[styles.heart, isFavorite && styles.heartActive]}>{isFavorite ? '♥' : '♡'}</Text>
              <Text style={styles.favoriteText}>{isFavorite ? 'Saved' : 'Add to Favorites'}</Text>
            </Pressable>
          </View>
          {record.source === 'user' && <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Delete ${record.name} record`}
            onPress={() => Alert.alert(
              'Delete this record?',
              `${record.name} will be removed from this device. This cannot be undone.`,
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => { deleteRecord(record.id); router.replace('/records'); } },
              ],
            )}
            style={styles.deleteButton}>
            <Text style={styles.deleteButtonText}>Delete Record</Text>
          </Pressable>}
          {record.latitude === null && <Text style={styles.coordinateNote}>This record has no GPS location. Add surveyed coordinates before using navigation.</Text>}
        </ScrollView>
      </View>
    </AppFrame>
  );
}

function InfoRow({ label, value, last = false }: { label: string; value: string; last?: boolean }) {
  const styles = useThemeStyles(createStyles);
  return <View style={[styles.infoRow, last && styles.infoRowLast]}><Text style={styles.infoLabel}>{label}</Text><Text style={styles.infoValue}>{value}</Text></View>;
}

function createStyles(theme: ActiveGraveFinderTheme) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  content: { padding: 16, gap: 12 },
  photo: { height: 180, width: '100%', borderRadius: 16, backgroundColor: '#D7E3EA' },
  nameBlock: { paddingTop: 1 },
  name: { color: theme.ink, fontSize: 22, fontWeight: '800' },
  meta: { color: theme.muted, fontSize: 11, marginTop: 4 },
  dates: { color: theme.muted, fontSize: 11, marginTop: 4 },
  demoNotice: { backgroundColor: '#FFF4DE', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },
  demoNoticeText: { color: '#8B6426', fontSize: 9, fontWeight: '800' },
  infoCard: { backgroundColor: theme.white, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: theme.line },
  infoRow: { minHeight: 42, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.line },
  infoRowLast: { borderBottomWidth: 0 },
  infoLabel: { width: '38%', color: theme.muted, fontSize: 10 },
  infoValue: { flex: 1, color: theme.ink, fontSize: 11, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 9 },
  favoriteButton: { flex: 1, minHeight: 48, borderRadius: 13, borderWidth: 1, borderColor: theme.line, backgroundColor: theme.white, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 6 },
  heart: { color: theme.blue, fontSize: 17 },
  heartActive: { color: '#0B69D2' },
  favoriteText: { color: theme.blue, fontSize: 11, fontWeight: '700' },
  deleteButton: { minHeight: 46, borderRadius: 12, borderWidth: 1, borderColor: '#D9534F', backgroundColor: theme.white, alignItems: 'center', justifyContent: 'center' },
  deleteButtonText: { color: '#C63D39', fontSize: 12, fontWeight: '700' },
  coordinateNote: { color: '#9B6F32', fontSize: 10, lineHeight: 15 },
  missing: { flex: 1, padding: 22, justifyContent: 'center', gap: 12 },
  missingText: { color: theme.ink, textAlign: 'center' },
});
}
