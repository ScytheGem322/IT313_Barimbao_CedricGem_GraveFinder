import { useAppTheme, useGraveFinder } from '@/context/gravefinder-context';
import { AppFrame, PageHeader, useThemeStyles } from '@/components/gravefinder-components';
import type { GraveFinderColors } from '@/constants/gravefinder-theme';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

export default function SettingsScreen() {
  const { settings, updateSetting } = useGraveFinder();
  const styles = useThemeStyles(createStyles);
  return (
    <AppFrame active="Profile">
      <View style={styles.screen}>
        <PageHeader title="Settings" />
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.group}>
            <ModeRow label="Light Mode" selected={settings.appearance === 'light'} onPress={() => updateSetting('appearance', 'light')} />
            <ModeRow label="Dark Mode" selected={settings.appearance === 'dark'} onPress={() => updateSetting('appearance', 'dark')} />
            <ModeRow label="System Default" selected={settings.appearance === 'system'} onPress={() => updateSetting('appearance', 'system')} last />
          </View>

          <Text style={styles.sectionTitle}>Map Settings</Text>
          <View style={styles.group}>
            <ToggleRow label="Show Section Labels" value={settings.showSectionLabels} onValueChange={(value) => updateSetting('showSectionLabels', value)} />
            <ToggleRow label="Show Navigation Path" value={settings.showNavigationPath} onValueChange={(value) => updateSetting('showNavigationPath', value)} last />
          </View>

          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.group}>
            <ToggleRow label="New Records" value={settings.newRecordNotifications} onValueChange={(value) => updateSetting('newRecordNotifications', value)} />
            <ToggleRow label="Reminders" value={settings.reminders} onValueChange={(value) => updateSetting('reminders', value)} last />
          </View>
          <Text style={styles.note}>Settings are stored on this phone. Notification delivery is not connected yet.</Text>
        </ScrollView>
      </View>
    </AppFrame>
  );
}

function ModeRow({ label, selected = false, last = false, onPress }: { label: string; selected?: boolean; last?: boolean; onPress: () => void }) {
  const styles = useThemeStyles(createStyles);
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ selected }} onPress={onPress} style={[styles.modeRow, last && styles.lastRow]}>
      <Text style={styles.modeLabel}>{label}</Text>
      <View style={[styles.radio, selected && styles.radioSelected]}>{selected && <View style={styles.radioDot} />}</View>
    </Pressable>
  );
}

function ToggleRow({ label, value, onValueChange, last = false }: { label: string; value: boolean; onValueChange: (value: boolean) => void; last?: boolean }) {
  const styles = useThemeStyles(createStyles);
  const theme = useAppTheme();
  return (
    <View style={[styles.toggleRow, last && styles.lastRow]}>
      <Text style={styles.toggleLabel}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} trackColor={{ false: theme.line, true: theme.blue }} thumbColor={value ? (theme.isDark ? '#172232' : '#FFFFFF') : '#FFFFFF'} />
    </View>
  );
}

function createStyles(theme: GraveFinderColors) {
  return StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.page },
  content: { padding: 16, paddingBottom: 22 },
  sectionTitle: { color: theme.blue, fontSize: 11, fontWeight: '800', marginTop: 13, marginBottom: 7 },
  group: { backgroundColor: theme.white, borderRadius: 13, borderWidth: 1, borderColor: theme.line, paddingHorizontal: 13 },
  modeRow: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: theme.line },
  lastRow: { borderBottomWidth: 0 },
  modeLabel: { color: theme.ink, fontSize: 11 },
  radio: { width: 16, height: 16, borderRadius: 8, borderWidth: 1.5, borderColor: theme.muted, alignItems: 'center', justifyContent: 'center' },
  radioSelected: { borderColor: theme.blue },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.blue },
  toggleRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: theme.line },
  toggleLabel: { color: theme.ink, fontSize: 11 },
  note: { color: theme.muted, fontSize: 9, lineHeight: 14, marginTop: 12 },
  });
}
