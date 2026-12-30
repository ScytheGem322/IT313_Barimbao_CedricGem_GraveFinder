import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppFrame, PageHeader, PrimaryButton, useThemeStyles } from '@/components/gravefinder-components';
import type { GraveFinderColors } from '@/constants/gravefinder-theme';
import { useGraveFinder } from '@/context/gravefinder-context';

export default function AddGraveScreen() {
  const { addRecord } = useGraveFinder();
  const styles = useThemeStyles(createStyles);
  const [fullName, setFullName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [deathDate, setDeathDate] = useState('');
  const [section, setSection] = useState('A');
  const [graveId, setGraveId] = useState('');
  const [graveType, setGraveType] = useState('Ground burial');
  const [photoUri, setPhotoUri] = useState<string | undefined>();

  async function choosePhoto() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [4, 3], quality: 0.8 });
    if (!result.canceled) setPhotoUri(result.assets[0]?.uri);
  }

  function saveRecord() {
    const name = fullName.trim();
    const id = graveId.trim().toUpperCase();
    const sectionCode = section.trim().toUpperCase().replace(/^SECTION\s*/, '');
    if (!name || !id || !sectionCode) {
      Alert.alert('Required information', 'Enter the person’s name, section, and grave ID to save this record.');
      return;
    }

    const record = addRecord({
      name,
      graveId: id,
      section: sectionCode,
      birthDate: birthDate.trim(),
      deathDate: deathDate.trim(),
      cemetery: 'San Martin Cemetery',
      graveType: graveType.trim() || 'Ground burial',
      status: 'Occupied',
      photoUri,
    });
    Alert.alert('Record saved', 'This record is saved on this device. Add its surveyed GPS coordinates before using navigation.');
    router.replace({ pathname: '/details', params: { id: record.id } });
  }

  return (
    <AppFrame active="Add">
      <View style={styles.screen}>
        <PageHeader title="Add Grave Record" />
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
            <Field label="Full Name *" value={fullName} onChangeText={setFullName} placeholder="Enter full name" autoCapitalize="words" />
            <Field label="Date of Birth" value={birthDate} onChangeText={setBirthDate} placeholder="Example: June 15, 1990" />
            <Field label="Date of Death" value={deathDate} onChangeText={setDeathDate} placeholder="Example: March 12, 2020" />
            <Field label="Section *" value={section} onChangeText={setSection} placeholder="A" autoCapitalize="characters" />
            <Field label="Grave ID *" value={graveId} onChangeText={setGraveId} placeholder="Example: A-012" autoCapitalize="characters" />
            <Field label="Type" value={graveType} onChangeText={setGraveType} placeholder="Ground burial or mausoleum" />
            <Pressable accessibilityRole="button" onPress={() => void choosePhoto()} style={styles.photoPicker}>
              {photoUri ? <Image source={{ uri: photoUri }} style={styles.photoPreview} /> : <View style={styles.cameraMark}><Text style={styles.cameraPlus}>+</Text></View>}
              <View style={styles.photoCopy}>
                <Text style={styles.photoTitle}>{photoUri ? 'Change photo' : 'Add Photo (Optional)'}</Text>
                <Text style={styles.photoHint}>Choose an image from your phone</Text>
              </View>
            </Pressable>
            <View style={styles.notice}><Text style={styles.noticeText}>GPS coordinates are not collected in this form. Map the grave on site before offering directions.</Text></View>
            <PrimaryButton label="Save Record" onPress={saveRecord} />
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </AppFrame>
  );
}

function Field({ label, value, onChangeText, placeholder, autoCapitalize = 'sentences' }: { label: string; value: string; onChangeText: (value: string) => void; placeholder: string; autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters' }) {
  const styles = useThemeStyles(createStyles);
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#95A2B4" autoCapitalize={autoCapitalize} style={styles.input} />
    </View>
  );
}

function createStyles(theme: GraveFinderColors) {
return StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: theme.page },
  form: { paddingHorizontal: 18, paddingTop: 14, paddingBottom: 18, gap: 11 },
  field: { gap: 5 },
  label: { color: theme.ink, fontSize: 10, fontWeight: '600' },
  input: { minHeight: 43, borderRadius: 10, borderWidth: 1, borderColor: theme.line, backgroundColor: theme.white, paddingHorizontal: 12, color: theme.ink, fontSize: 12 },
  photoPicker: { minHeight: 66, borderRadius: 12, borderWidth: 1, borderColor: theme.line, backgroundColor: theme.white, padding: 9, flexDirection: 'row', alignItems: 'center' },
  cameraMark: { width: 42, height: 42, borderRadius: 10, backgroundColor: theme.pale, alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  cameraPlus: { color: theme.blue, fontSize: 24 },
  photoPreview: { width: 54, height: 42, borderRadius: 8, marginRight: 10 },
  photoCopy: { flex: 1 },
  photoTitle: { color: theme.ink, fontSize: 11, fontWeight: '700' },
  photoHint: { color: theme.muted, fontSize: 9, marginTop: 3 },
  notice: { padding: 9, borderRadius: 9, backgroundColor: '#FFF5E3' },
  noticeText: { color: '#8C662D', fontSize: 9, lineHeight: 14 },
});
}
