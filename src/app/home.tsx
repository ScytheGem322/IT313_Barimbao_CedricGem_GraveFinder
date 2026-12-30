import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppFrame, useThemeStyles } from '@/components/gravefinder-components';
import type { GraveFinderColors } from '@/constants/gravefinder-theme';
import { SAN_MARTIN_LAYOUT } from '@/data/cemetery-layout';
import { useGraveFinder } from '@/context/gravefinder-context';

const QUICK_ACTIONS = [
  { title: 'Search graves', subtitle: 'Find a person or grave ID', mark: '⌕', route: '/search' as const },
  { title: 'Sections', subtitle: 'Browse cemetery blocks', mark: '▦', route: '/sections' as const },
  { title: 'Favorites', subtitle: 'View saved graves', mark: '♥', route: '/favorites' as const },
  { title: 'Add a record', subtitle: 'Save a grave listing', mark: '+', route: '/add' as const },
];

export default function HomeScreen() {
  const { records, favorites } = useGraveFinder();
  const styles = useThemeStyles(createStyles);
  const cemeteryRecords = records.filter((record) => !record.isDemo);
  const recentRecords = cemeteryRecords.slice(0, 3);

  return (
    <AppFrame active="Home">
      <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerCopy}>
            <Text style={styles.eyebrow}>GRAVEFINDER</Text>
            <Text style={styles.greeting}>Find a resting place</Text>
            <Text style={styles.location}>San Martin Public Cemetery · Villanueva</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Open profile" onPress={() => router.push('/profile')} style={styles.profileButton}>
            <Text style={styles.profileMark}>P</Text>
          </Pressable>
        </View>

        <Pressable accessibilityRole="button" onPress={() => router.push('/search')} style={({ pressed }) => [styles.searchCard, pressed && styles.pressed]}>
          <View style={styles.searchIcon}><Text style={styles.searchGlyph}>⌕</Text></View>
          <View style={styles.searchCopy}>
            <Text style={styles.searchTitle}>Search for a grave</Text>
            <Text style={styles.searchHint}>Name, block, or grave ID</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Cemetery map</Text>
            <Text style={styles.sectionHint}>Open the hand-drawn block layout</Text>
          </View>
          <Pressable accessibilityRole="button" onPress={() => router.push('/map')} hitSlop={8}>
            <Text style={styles.viewMap}>View map ›</Text>
          </Pressable>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Open cemetery map" onPress={() => router.push('/map')} style={({ pressed }) => [styles.mapCard, pressed && styles.pressed]}>
          <MiniLayout styles={styles} />
          <View style={styles.mapCaption}>
            <View style={styles.mapPin}><Text style={styles.mapPinText}>M</Text></View>
            <View style={styles.mapCaptionCopy}>
              <Text style={styles.mapName}>San Martin Public Cemetery</Text>
              <Text style={styles.mapSub}>Villanueva, Misamis Oriental</Text>
            </View>
            <Text style={styles.openArrow}>›</Text>
          </View>
          <Text style={styles.mapNote}>Illustrative layout · GPS paths need an on-site survey</Text>
        </Pressable>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{cemeteryRecords.length}</Text>
            <Text style={styles.statLabel}>Cemetery records</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Saved favorites</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{SAN_MARTIN_LAYOUT.length}</Text>
            <Text style={styles.statLabel}>Layout blocks</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Quick actions</Text>
            <Text style={styles.sectionHint}>Go straight to what you need</Text>
          </View>
        </View>
        <View style={styles.actionGrid}>
          {[0, 2].map((start) => (
            <View key={start} style={styles.actionRow}>
              {QUICK_ACTIONS.slice(start, start + 2).map((action, index) => (
                <Pressable key={action.title} accessibilityRole="button" onPress={() => router.push(action.route)} style={({ pressed }) => [styles.actionCard, pressed && styles.pressed]}>
                  <View style={[styles.actionMark, index === 1 && styles.actionMarkAlt]}><Text style={styles.actionMarkText}>{action.mark}</Text></View>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </Pressable>
              ))}
            </View>
          ))}
        </View>

        {recentRecords.length > 0 && <>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>Cemetery records</Text>
              <Text style={styles.sectionHint}>Recently added locations</Text>
            </View>
            <Pressable accessibilityRole="button" onPress={() => router.push('/search')} hitSlop={8}>
              <Text style={styles.viewMap}>See all ›</Text>
            </Pressable>
          </View>
          <View style={styles.recentList}>
            {recentRecords.map((record) => (
              <Pressable key={record.id} accessibilityRole="button" onPress={() => router.push({ pathname: '/details', params: { id: record.id } })} style={({ pressed }) => [styles.recordCard, pressed && styles.pressed]}>
                <Image source={record.photoUri ? { uri: record.photoUri } : record.photoAsset ?? require('@/assets/images/gravefinder-headstone-demo.jpg')} style={styles.recordPhoto} resizeMode="cover" />
                <View style={styles.recordCopy}>
                  <Text numberOfLines={1} style={styles.recordName}>{record.name}</Text>
                  <Text style={styles.recordMeta}>{record.graveId} · Block {record.block}</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
            ))}
          </View>
        </>}
      </ScrollView>
    </AppFrame>
  );
}

function MiniLayout({ styles }: { styles: ReturnType<typeof createStyles> }) {
  return (
    <View style={styles.mapPreview}>
      <View style={styles.miniBoard}>
        <View pointerEvents="none" style={styles.miniPathVertical} />
        <View pointerEvents="none" style={styles.miniPathHorizontal} />
        {SAN_MARTIN_LAYOUT.map((block) => (
          <View key={block.code} style={[styles.miniBlock, { left: `${(block.x / 680) * 100}%`, top: `${(block.y / 680) * 100}%`, width: `${Math.max(2.4, (block.width / 680) * 100)}%`, height: `${Math.max(1.8, (block.height / 680) * 100)}%` }]} />
        ))}
        <View style={styles.miniCross}><View style={styles.miniCrossStem} /><View style={styles.miniCrossBar} /></View>
      </View>
      <View style={styles.previewBadge}><Text style={styles.previewBadgeText}>BLOCK PLAN</Text></View>
      <View style={styles.previewArrow}><Text style={styles.previewArrowText}>↗</Text></View>
    </View>
  );
}

function createStyles(theme: GraveFinderColors) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  content: { paddingHorizontal: 17, paddingTop: 11, paddingBottom: 22 },
  header: { minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  headerCopy: { flex: 1 },
  eyebrow: { color: theme.blue, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 },
  greeting: { color: theme.ink, fontSize: 21, fontWeight: '800', marginTop: 3 },
  location: { color: theme.muted, fontSize: 10, marginTop: 4 },
  profileButton: { width: 39, height: 39, borderRadius: 20, backgroundColor: theme.pale, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  profileMark: { color: theme.blue, fontSize: 14, fontWeight: '800' },
  searchCard: { minHeight: 66, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.white, borderWidth: 1, borderColor: theme.line, borderRadius: 15, paddingHorizontal: 12, marginBottom: 19 },
  searchIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: theme.pale, alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  searchGlyph: { color: theme.blue, fontSize: 26, lineHeight: 30 },
  searchCopy: { flex: 1 },
  searchTitle: { color: theme.ink, fontSize: 12, fontWeight: '700' },
  searchHint: { color: theme.muted, fontSize: 9, marginTop: 4 },
  chevron: { color: '#8495AA', fontSize: 23, paddingHorizontal: 3 },
  sectionHeading: { minHeight: 41, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  sectionTitle: { color: theme.ink, fontSize: 14, fontWeight: '800' },
  sectionHint: { color: theme.muted, fontSize: 9, marginTop: 3 },
  viewMap: { color: theme.blue, fontSize: 10, fontWeight: '700' },
  mapCard: { backgroundColor: theme.white, borderWidth: 1, borderColor: theme.line, borderRadius: 16, overflow: 'hidden', marginBottom: 13 },
  mapPreview: { height: 158, backgroundColor: '#EAF2E8', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  miniBoard: { width: 148, height: 148, backgroundColor: '#F8F7F2', borderWidth: 1, borderColor: '#CDD5CB', borderRadius: 7, overflow: 'hidden' },
  miniPathVertical: { position: 'absolute', left: '49%', top: '5%', bottom: '6%', width: 3, backgroundColor: '#E5E3DA' },
  miniPathHorizontal: { position: 'absolute', left: '8%', right: '7%', top: '33%', height: 3, backgroundColor: '#E5E3DA' },
  miniBlock: { position: 'absolute', backgroundColor: '#DCE8D9', borderWidth: 0.5, borderColor: '#879789', borderRadius: 1 },
  miniCross: { position: 'absolute', left: '56%', top: '49%', width: 16, height: 16, borderRadius: 8, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  miniCrossStem: { position: 'absolute', width: 2, height: 9, backgroundColor: theme.blue },
  miniCrossBar: { position: 'absolute', width: 8, height: 2, backgroundColor: theme.blue },
  previewBadge: { position: 'absolute', top: 10, left: 11, paddingHorizontal: 8, paddingVertical: 5, backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 8 },
  previewBadgeText: { color: theme.deepBlue, fontSize: 8, fontWeight: '800', letterSpacing: 0.5 },
  previewArrow: { position: 'absolute', right: 10, bottom: 10, width: 29, height: 29, borderRadius: 15, backgroundColor: theme.blue, alignItems: 'center', justifyContent: 'center' },
  previewArrowText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginTop: -1 },
  mapCaption: { minHeight: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 11 },
  mapPin: { width: 32, height: 32, borderRadius: 11, backgroundColor: theme.pale, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  mapPinText: { color: theme.blue, fontSize: 12, fontWeight: '800' },
  mapCaptionCopy: { flex: 1 },
  mapName: { color: theme.ink, fontSize: 11, fontWeight: '700' },
  mapSub: { color: theme.muted, fontSize: 9, marginTop: 3 },
  openArrow: { color: theme.blue, fontSize: 20 },
  mapNote: { color: '#8C662D', fontSize: 8, paddingHorizontal: 12, paddingBottom: 9 },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 17 },
  statCard: { flex: 1, minHeight: 59, backgroundColor: theme.pale, borderRadius: 13, paddingHorizontal: 9, paddingVertical: 8, justifyContent: 'center' },
  statValue: { color: theme.deepBlue, fontSize: 17, fontWeight: '800' },
  statLabel: { color: theme.muted, fontSize: 8, marginTop: 2 },
  actionGrid: { gap: 8, marginBottom: 16 },
  actionRow: { flexDirection: 'row', gap: 8 },
  actionCard: { flex: 1, minHeight: 91, backgroundColor: theme.white, borderRadius: 14, borderWidth: 1, borderColor: theme.line, padding: 10 },
  actionMark: { width: 28, height: 28, borderRadius: 9, backgroundColor: theme.pale, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  actionMarkAlt: { backgroundColor: theme.subtle },
  actionMarkText: { color: theme.blue, fontSize: 16, fontWeight: '800' },
  actionTitle: { color: theme.ink, fontSize: 10, fontWeight: '700' },
  actionSubtitle: { color: theme.muted, fontSize: 8, marginTop: 3 },
  recentList: { gap: 7 },
  recordCard: { minHeight: 58, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.white, borderWidth: 1, borderColor: theme.line, borderRadius: 12, paddingHorizontal: 9, paddingVertical: 7 },
  recordPhoto: { width: 40, height: 40, borderRadius: 9, backgroundColor: theme.pale, marginRight: 9 },
  recordCopy: { flex: 1 },
  recordName: { color: theme.ink, fontSize: 10, fontWeight: '700' },
  recordMeta: { color: theme.muted, fontSize: 8, marginTop: 3 },
  pressed: { opacity: 0.82 },
});
}
