import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useWindowDimensions, ImageBackground, Pressable, StyleSheet, Text, View, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const colors = {
  blue: '#0759BF',
  deepBlue: '#123F8F',
  ink: '#172B4D',
  muted: '#6B7C98',
  white: '#FFFFFF',
};

export default function WelcomeScreen() {
  const { height } = useWindowDimensions();
  const heroHeight = Math.max(300, Math.min(430, height * 0.47));

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.screen}>
        <View style={[styles.hero, { height: heroHeight }]}>
          <ImageBackground
            source={require('@/assets/images/gravefinder-welcome.jpg')}
            resizeMode="cover"
            style={styles.heroImage}>
            <View style={styles.heroShade} />
            <View style={styles.brandMark} accessibilityLabel="GraveFinder marker logo">
              <View style={styles.pinHead}>
                <Text style={styles.cross}>+</Text>
              </View>
              <View style={styles.pinTip} />
            </View>
          </ImageBackground>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>GraveFinder</Text>
          <Text style={styles.tagline}>Find. Remember. Always Near.</Text>
          <Text style={styles.description}>
            Search cemetery records and find the resting place of someone you love.
          </Text>

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Get started with GraveFinder"
              onPress={() => router.push('/onboarding')}
              style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
                <Text style={styles.primaryButtonText}>Get Started</Text>
                <Text style={styles.arrow}>›</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => Alert.alert('About GraveFinder', 'GraveFinder helps people search cemetery records and locate graves.')}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
              <Text style={styles.secondaryButtonText}>Learn More</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.white },
  screen: { flex: 1, backgroundColor: colors.white },
  hero: { width: '100%', overflow: 'hidden', backgroundColor: '#A8CFEA' },
  heroImage: { flex: 1, justifyContent: 'center' },
  heroShade: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(10, 39, 74, 0.13)' },
  brandMark: {
    width: 88,
    height: 100,
    alignItems: 'center',
    justifyContent: 'flex-start',
    alignSelf: 'flex-start',
    marginLeft: '12%',
    marginTop: 12,
  },
  pinHead: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    elevation: 5,
  },
  cross: { fontSize: 39, color: colors.blue, fontWeight: '700', marginTop: -3 },
  pinTip: {
    position: 'absolute',
    top: 61,
    width: 28,
    height: 28,
    backgroundColor: colors.white,
    transform: [{ rotate: '45deg' }],
    borderRadius: 5,
  },
  content: { flex: 1, paddingHorizontal: 26, paddingTop: 23, paddingBottom: 20 },
  title: { color: colors.deepBlue, fontSize: 34, fontWeight: '800', marginTop: 7 },
  tagline: { color: colors.ink, fontSize: 14, fontWeight: '500', marginTop: 4 },
  description: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 16, maxWidth: 330 },
  actions: { marginTop: 'auto', gap: 10 },
  primaryButton: {
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: colors.blue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  primaryButtonText: { color: colors.white, fontSize: 15, fontWeight: '700' },
  arrow: { position: 'absolute', right: 18, color: colors.white, fontSize: 25, lineHeight: 28 },
  secondaryButton: {
    minHeight: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#A9C9EB',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: { color: colors.blue, fontSize: 14, fontWeight: '700' },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
});
