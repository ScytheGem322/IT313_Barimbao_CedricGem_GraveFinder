import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, type PropsWithChildren, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LIGHT_GRAVEFINDER_COLORS, type ActiveGraveFinderTheme } from '@/constants/gravefinder-theme';
import { useAppTheme } from '@/context/gravefinder-context';

export const GF = LIGHT_GRAVEFINDER_COLORS;

export function useThemeStyles<T>(createStyles: (theme: ActiveGraveFinderTheme) => T) {
  const theme = useAppTheme();
  return useMemo(() => createStyles(theme), [createStyles, theme]);
}

export type TabName = 'Home' | 'Search' | 'Map' | 'Add' | 'Profile';

const TABS: { label: TabName; route: '/' | '/home' | '/search' | '/map' | '/add' | '/profile'; mark: string }[] = [
  { label: 'Home', route: '/home', mark: 'H' },
  { label: 'Search', route: '/search', mark: 'S' },
  { label: 'Map', route: '/map', mark: 'M' },
  { label: 'Add', route: '/add', mark: '+' },
  { label: 'Profile', route: '/profile', mark: 'P' },
];

export function AppFrame({ active, children }: PropsWithChildren<{ active: TabName }>) {
  const theme = useAppTheme();
  const styles = useThemeStyles(createSharedStyles);
  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.safeArea, { backgroundColor: theme.page }]}>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      <View style={[styles.frame, { backgroundColor: theme.page }]}>
        <View style={styles.body}>{children}</View>
        <View style={[styles.tabBar, { backgroundColor: theme.white, borderTopColor: theme.line }]}>
          {TABS.map((tab) => {
            const selected = tab.label === active;
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected }}
                key={tab.label}
                onPress={() => {
                  router.replace(tab.route);
                }}
                style={styles.tabItem}>
                <View style={[styles.tabMark, selected && styles.tabMarkActive]}>
                  <Text style={[styles.tabMarkText, selected && styles.tabMarkTextActive]}>{tab.mark}</Text>
                </View>
                <Text style={[styles.tabLabel, selected && styles.tabLabelActive]}>{tab.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

export function PageHeader({ title, back = true, right }: { title: string; back?: boolean; right?: ReactNode }) {
  const theme = useAppTheme();
  const styles = useThemeStyles(createSharedStyles);
  return (
    <View style={[styles.header, { backgroundColor: theme.white, borderBottomColor: theme.line }]}>
      {back ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backGlyph}>{'<'}</Text>
        </Pressable>
      ) : <View style={styles.headerSide} />}
      <Text numberOfLines={1} style={styles.headerTitle}>{title}</Text>
      <View style={styles.headerSide}>{right}</View>
    </View>
  );
}

export function PrimaryButton({ label, onPress, disabled = false }: { label: string; onPress: () => void; disabled?: boolean }) {
  const styles = useThemeStyles(createSharedStyles);
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.primaryButton, disabled && styles.disabledButton, pressed && !disabled && styles.pressed]}>
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  const styles = useThemeStyles(createSharedStyles);
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
      <Text style={styles.secondaryButtonText}>{label}</Text>
    </Pressable>
  );
}

function createSharedStyles(theme: ActiveGraveFinderTheme) {
  return StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.page },
  frame: { flex: 1, backgroundColor: theme.page },
  body: { flex: 1 },
  header: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.line, backgroundColor: theme.white },
  backButton: { width: 38, height: 42, justifyContent: 'center' },
  backGlyph: { color: theme.blue, fontSize: 25, lineHeight: 30 },
  headerSide: { width: 38, alignItems: 'flex-end' },
  headerTitle: { flex: 1, textAlign: 'center', color: theme.ink, fontSize: 16, fontWeight: '700' },
  tabBar: { minHeight: 63, borderTopWidth: 1, borderTopColor: theme.line, backgroundColor: theme.white, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 5 },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, minHeight: 55 },
  tabMark: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent' },
  tabMarkActive: { backgroundColor: '#E8F2FE' },
  tabMarkText: { fontSize: 11, fontWeight: '800', color: '#8191A8' },
  tabMarkTextActive: { color: theme.blue },
  tabLabel: { color: '#8191A8', fontSize: 9, fontWeight: '500' },
  tabLabelActive: { color: theme.blue, fontWeight: '700' },
  primaryButton: { minHeight: 50, borderRadius: 13, backgroundColor: theme.blue, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  secondaryButton: { minHeight: 48, borderRadius: 13, borderWidth: 1, borderColor: theme.line, backgroundColor: theme.white, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  secondaryButtonText: { color: theme.blue, fontSize: 14, fontWeight: '700' },
  disabledButton: { opacity: 0.45 },
  pressed: { opacity: 0.82 },
  });
}
