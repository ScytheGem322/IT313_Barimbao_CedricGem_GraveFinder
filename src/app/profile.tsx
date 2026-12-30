import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppFrame, PageHeader, useThemeStyles } from '@/components/gravefinder-components';
import type { GraveFinderColors } from '@/constants/gravefinder-theme';

const OPTIONS = [
  { title: 'My Favorites', detail: 'Saved grave records', route: '/favorites', mark: 'F' },
  { title: 'My Records', detail: 'Records added on this device', route: '/records', mark: 'R' },
  { title: 'Settings', detail: 'Map and notification preferences', route: '/settings', mark: 'S' },
  { title: 'About GraveFinder', detail: 'About this app and its data', route: '/about', mark: 'i' },
] as const;

export default function ProfileScreen() {
  const styles = useThemeStyles(createStyles);
  return (
    <AppFrame active="Profile">
      <View style={styles.screen}>
        <PageHeader title="Profile" back={false} right={<Pressable onPress={() => router.push('/settings')}><Text style={styles.gear}>*</Text></Pressable>} />
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.userBlock}>
            <View style={styles.avatar}><Text style={styles.avatarText}>U</Text></View>
            <View><Text style={styles.name}>User</Text><Text style={styles.email}>Local device profile</Text></View>
          </View>
          <View style={styles.optionList}>
            {OPTIONS.map((option) => (
              <Pressable key={option.title} accessibilityRole="button" onPress={() => router.push(option.route)} style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
                <View style={styles.optionMark}><Text style={styles.optionMarkText}>{option.mark}</Text></View>
                <View style={styles.optionCopy}><Text style={styles.optionTitle}>{option.title}</Text><Text style={styles.optionDetail}>{option.detail}</Text></View>
                <Text style={styles.chevron}>{'>'}</Text>
              </Pressable>
            ))}
            <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={styles.logout}>
              <Text style={styles.logoutText}>Return to Welcome</Text>
            </Pressable>
          </View>
          <Text style={styles.storageNote}>Records and favorites are stored locally on this phone. No account or cloud sync is connected.</Text>
        </ScrollView>
      </View>
    </AppFrame>
  );
}

function createStyles(theme: GraveFinderColors) {
return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  content: { padding: 16 },
  gear: { color: theme.blue, fontSize: 23, padding: 3 },
  userBlock: { flexDirection: 'row', alignItems: 'center', paddingVertical: 20, paddingHorizontal: 5 },
  avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#DCEAF8', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  avatarText: { color: theme.blue, fontSize: 27, fontWeight: '700' },
  name: { color: theme.ink, fontSize: 18, fontWeight: '800' },
  email: { color: theme.muted, fontSize: 11, marginTop: 4 },
  optionList: { backgroundColor: theme.white, borderRadius: 15, borderWidth: 1, borderColor: theme.line, paddingHorizontal: 12 },
  option: { minHeight: 65, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.line },
  optionMark: { width: 34, height: 34, borderRadius: 10, backgroundColor: theme.pale, alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  optionMarkText: { color: theme.blue, fontSize: 13, fontWeight: '800' },
  optionCopy: { flex: 1 },
  optionTitle: { color: theme.ink, fontSize: 12, fontWeight: '600' },
  optionDetail: { color: theme.muted, fontSize: 9, marginTop: 3 },
  chevron: { color: '#8192A9', fontSize: 17, paddingHorizontal: 4 },
  logout: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  logoutText: { color: '#C84D54', fontSize: 11, fontWeight: '700' },
  storageNote: { color: theme.muted, fontSize: 9, lineHeight: 14, marginTop: 14, textAlign: 'center', paddingHorizontal: 10 },
  pressed: { opacity: 0.8 },
});
}
