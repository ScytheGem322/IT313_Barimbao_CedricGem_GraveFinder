import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ComponentRef } from 'react';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const blue = '#0759BF';
const ink = '#172B4D';
const muted = '#6B7C98';

const slides = [
  {
    title: 'Locate Graves Easily',
    subtitle: 'Search cemetery records and find a grave on a clear map.',
    caption: 'Search, locate, and remember with confidence.',
  },
  {
    title: 'Find a Person Quickly',
    subtitle: 'Look up a name, section, or grave ID in the cemetery records.',
    caption: 'Helpful details make each search easier.',
  },
  {
    title: 'Navigate with Care',
    subtitle: 'See a grave location and your current position on a 2D map.',
    caption: 'Map pins are illustrative until surveyed on site.',
  },
];

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const pageWidth = width - 48;
  const scrollRef = useRef<ComponentRef<typeof ScrollView> | null>(null);
  const [page, setPage] = useState(0);

  function goToPage(nextPage: number) {
    const safePage = Math.max(0, Math.min(slides.length - 1, nextPage));
    setPage(safePage);
    scrollRef.current?.scrollTo({ x: safePage * pageWidth, animated: true });
  }

  function continueOnboarding() {
    if (page === slides.length - 1) {
      router.replace('/home');
    } else {
      goToPage(page + 1);
    }
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <View style={styles.topRow}>
          <Text style={styles.step}>{String(page + 1).padStart(2, '0')} <Text style={styles.stepMuted}>/ 03</Text></Text>
          <Pressable accessibilityRole="button" onPress={() => router.replace('/home')} hitSlop={12}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        </View>

        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          decelerationRate="fast"
          snapToInterval={pageWidth}
          snapToAlignment="start"
          disableIntervalMomentum
          showsHorizontalScrollIndicator={false}
          style={styles.slides}
          onMomentumScrollEnd={(event) => {
            const nextPage = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
            setPage(Math.max(0, Math.min(slides.length - 1, nextPage)));
          }}>
          {slides.map((slide, index) => (
            <View key={slide.title} style={[styles.slide, { width: pageWidth }]}>
              <View style={styles.copy}>
                <Text style={styles.title}>{slide.title}</Text>
                <Text style={styles.subtitle}>{slide.subtitle}</Text>
              </View>
              <SlideIllustration page={index} />
              <Text style={styles.caption}>{slide.caption}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.bottom}>
          <View style={styles.progress}>
            {slides.map((slide, index) => (
              <Pressable
                key={slide.title}
                accessibilityRole="button"
                accessibilityLabel={`Go to onboarding page ${index + 1}`}
                accessibilityState={{ selected: page === index }}
                onPress={() => goToPage(index)}
                hitSlop={10}
                style={styles.dotHitTarget}>
                <View style={[styles.dot, page === index && styles.activeDot]} />
              </Pressable>
            ))}
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={continueOnboarding}
            style={({ pressed }) => [styles.nextButton, pressed && styles.pressed]}>
            <Text style={styles.nextText}>{page === slides.length - 1 ? 'Explore the Map' : 'Next'}</Text>
            <Text style={styles.nextArrow}>{page === slides.length - 1 ? '✓' : '>'}</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

function SlideIllustration({ page }: { page: number }) {
  if (page === 1) {
    return (
      <View style={[styles.illustration, styles.searchIllustration]}>
        <View style={styles.searchBar}><Text style={styles.searchGlyph}>⌕</Text><Text style={styles.searchPlaceholder}>Search name or grave ID</Text></View>
        {['Juan D. Garcia', 'Maria L. Garcia', 'Pedro M. Garcia'].map((name, index) => (
          <View key={name} style={styles.resultRow}>
            <View style={[styles.resultPhoto, index === 1 && styles.resultPhotoAlt]}><Text style={styles.resultInitial}>{name.charAt(0)}</Text></View>
            <View style={styles.resultCopy}><Text style={styles.resultName}>{name}</Text><Text style={styles.resultMeta}>Section {String.fromCharCode(65 + index)}  ·  A-01{index + 2}</Text></View>
            <Text style={styles.resultArrow}>›</Text>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={[styles.illustration, page === 2 && styles.routeIllustration]}>
      <View style={styles.mapRoadHorizontal} />
      <View style={styles.mapRoadVertical} />
      <View style={styles.mapBlockOne} />
      <View style={styles.mapBlockTwo} />
      <View style={styles.mapBlockThree} />
      {page === 2 && <View style={styles.routeLine} />}
      <View style={[styles.markerShadow, page === 2 && styles.routeMarkerShadow]} />
      <View style={[styles.markerCircle, page === 2 && styles.routeMarker]}>
        <Text style={styles.markerGlyph}>{page === 2 ? '⌖' : '+'}</Text>
      </View>
      <View style={styles.graveTile}>
        <View style={styles.graveCross} />
        <View style={styles.graveStone} />
      </View>
      {page === 2 && <View style={styles.currentLocation}><View style={styles.currentLocationDot} /></View>}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  screen: { flex: 1, paddingHorizontal: 24, paddingTop: 14, paddingBottom: 18, backgroundColor: '#FFFFFF' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  step: { color: blue, fontSize: 15, fontWeight: '700' },
  stepMuted: { color: '#A7B4C5', fontWeight: '500' },
  skip: { color: muted, fontSize: 15, fontWeight: '600', padding: 4 },
  slides: { flex: 1, marginTop: 22 },
  slide: { flex: 1 },
  copy: { alignItems: 'center', minHeight: 110 },
  title: { color: ink, fontSize: 24, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: muted, fontSize: 14, lineHeight: 21, textAlign: 'center', maxWidth: 310, marginTop: 10 },
  illustration: { flex: 1, maxHeight: 390, minHeight: 200, marginTop: 18, borderRadius: 28, overflow: 'hidden', backgroundColor: '#EEF6FD' },
  mapRoadHorizontal: { position: 'absolute', left: -20, right: -20, top: '54%', height: 28, backgroundColor: '#FFFFFF', transform: [{ rotate: '-12deg' }] },
  mapRoadVertical: { position: 'absolute', top: -25, bottom: -25, left: '56%', width: 25, backgroundColor: '#FFFFFF', transform: [{ rotate: '18deg' }] },
  mapBlockOne: { position: 'absolute', left: 28, top: 30, width: 105, height: 94, borderRadius: 22, backgroundColor: '#D8EAD9' },
  mapBlockTwo: { position: 'absolute', right: 25, top: 36, width: 85, height: 115, borderRadius: 22, backgroundColor: '#D8EAD9' },
  mapBlockThree: { position: 'absolute', left: 36, bottom: 28, width: 110, height: 85, borderRadius: 22, backgroundColor: '#D8EAD9' },
  markerShadow: { position: 'absolute', width: 82, height: 82, borderRadius: 41, backgroundColor: '#DCEBFA', top: '32%', left: '42%' },
  markerCircle: { position: 'absolute', width: 58, height: 58, borderRadius: 29, backgroundColor: blue, top: '35%', left: '46%', alignItems: 'center', justifyContent: 'center', elevation: 5 },
  markerGlyph: { color: '#FFFFFF', fontSize: 34, fontWeight: '400', lineHeight: 38 },
  graveTile: { position: 'absolute', right: 35, bottom: 38, width: 70, height: 80, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', elevation: 3 },
  graveCross: { width: 4, height: 22, backgroundColor: blue, position: 'absolute', top: 15 },
  graveStone: { width: 35, height: 28, borderTopLeftRadius: 17, borderTopRightRadius: 17, backgroundColor: '#AAB9C6', marginTop: 18 },
  caption: { color: muted, fontSize: 13, textAlign: 'center', minHeight: 38, paddingTop: 12 },
  bottom: { paddingTop: 6 },
  progress: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 14 },
  dotHitTarget: { width: 22, height: 22, alignItems: 'center', justifyContent: 'center' },
  activeDot: { width: 18, height: 7, borderRadius: 5, backgroundColor: blue },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#D5E1EE' },
  nextButton: { minHeight: 50, borderRadius: 14, backgroundColor: blue, alignItems: 'center', justifyContent: 'center' },
  nextText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  nextArrow: { position: 'absolute', right: 18, color: '#FFFFFF', fontSize: 22, lineHeight: 27 },
  pressed: { opacity: 0.82 },
  searchIllustration: { padding: 16, gap: 11, justifyContent: 'center' },
  searchBar: { height: 44, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E1EAF4', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 },
  searchGlyph: { color: blue, fontSize: 24, width: 28 },
  searchPlaceholder: { color: '#8998AA', fontSize: 12 },
  resultRow: { minHeight: 62, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E1EAF4', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10 },
  resultPhoto: { width: 39, height: 39, borderRadius: 10, backgroundColor: '#D9E7D8', alignItems: 'center', justifyContent: 'center' },
  resultPhotoAlt: { backgroundColor: '#E2EAF5' },
  resultInitial: { color: blue, fontSize: 15, fontWeight: '800' },
  resultCopy: { flex: 1, marginLeft: 10 },
  resultName: { color: ink, fontSize: 12, fontWeight: '700' },
  resultMeta: { color: muted, fontSize: 9, marginTop: 4 },
  resultArrow: { color: blue, fontSize: 24, paddingHorizontal: 4 },
  routeIllustration: { backgroundColor: '#E8F2E8' },
  routeLine: { position: 'absolute', left: '28%', top: '27%', width: 5, height: '44%', borderRadius: 3, backgroundColor: blue, transform: [{ rotate: '-28deg' }] },
  routeMarkerShadow: { left: '27%', top: '23%' },
  routeMarker: { left: '31%', top: '27%' },
  currentLocation: { position: 'absolute', right: '20%', top: '63%', width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 5, borderColor: '#79A7F0', alignItems: 'center', justifyContent: 'center' },
  currentLocationDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: blue },
});
