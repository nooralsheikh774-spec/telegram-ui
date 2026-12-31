import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header, { TextButton } from '../components/Header';
import { PrimaryButton, Separator } from '../components/Rows';
import SearchField from '../components/SearchField';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';
import { countries, defaultCountry } from '../data/countries';

// Screen 2
export default function PhoneNumberScreen({ navigation }) {
  const { colors } = useSettings();
  const { setPhone } = useChats();
  const insets = useSafeAreaInsets();
  const [country, setCountry] = useState(defaultCountry);
  const [number, setNumber] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const valid = number.length >= 7;

  const results = countries.filter((c) => `${c.name} ${c.code}`.toLowerCase().includes(query.trim().toLowerCase()));
  const closePicker = () => { setPickerOpen(false); setQuery(''); };

  const submit = () => {
    const phone = `${country.code} ${number}`;
    setPhone(phone);
    navigation.navigate('VerificationCode', { phone });
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Your Phone</Text>
        <Text style={[styles.intro, { color: colors.secondary }]}>Please confirm your country code and enter your phone number.</Text>

        <Separator />
        <Pressable style={styles.line} onPress={() => setPickerOpen(true)} accessibilityRole="button" accessibilityLabel="Choose country">
          <Text style={{ fontSize: 20, color: colors.accent, flex: 1 }}>{country.flag}  {country.name}</Text>
          <Ionicons name="chevron-forward" size={20} color={colors.badgeMuted} />
        </Pressable>
        <Separator />
        <View style={styles.line}>
          <Text accessibilityLabel="Dialing code" style={{ fontSize: 20, color: colors.text, width: 76 }}>{country.code}</Text>
          <View style={{ width: StyleSheet.hairlineWidth, height: 54, backgroundColor: colors.border, marginRight: 14 }} />
          <TextInput value={number} onChangeText={(t) => setNumber(t.replace(/\D/g, '').slice(0, 12))} keyboardType="phone-pad"
            placeholder="Phone number" placeholderTextColor={colors.badgeMuted} accessibilityLabel="Phone number"
            style={[styles.input, { color: colors.text }]} />
        </View>
        <Separator />

        <Pressable onPress={() => setNumber(country.sample)} accessibilityRole="button" style={styles.sample}>
          <Text style={{ fontSize: 16, color: colors.accent }}>Use a sample number</Text>
        </Pressable>
      </ScrollView>
      <PrimaryButton label="Continue" disabled={!valid} onPress={submit} style={{ marginHorizontal: 24, marginBottom: insets.bottom + 20 }} />

      <Modal visible={pickerOpen} animationType="slide" onRequestClose={closePicker}>
        <View style={{ flex: 1, backgroundColor: colors.background }}>
          <Header title="Country" left={null} right={<TextButton label="Cancel" onPress={closePicker} />}>
            <SearchField value={query} onChangeText={setQuery} placeholder="Search country" />
          </Header>
          <FlatList data={results} keyExtractor={(c) => c.name} keyboardShouldPersistTaps="handled"
            ItemSeparatorComponent={() => <Separator inset={16} />}
            renderItem={({ item }) => (
              <Pressable style={styles.country} accessibilityRole="button" accessibilityLabel={item.name}
                onPress={() => { setCountry(item); closePicker(); }}>
                <Text style={{ flex: 1, fontSize: 17, color: colors.text }}>{item.flag}  {item.name}</Text>
                <Text style={{ fontSize: 17, color: colors.secondary }}>{item.code}</Text>
              </Pressable>
            )} />
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 24, paddingTop: 40 },
  title: { fontSize: 30, fontWeight: '600', textAlign: 'center' },
  intro: { fontSize: 17, lineHeight: 23, textAlign: 'center', marginTop: 10, marginBottom: 34 },
  line: { flexDirection: 'row', alignItems: 'center', height: 54, paddingHorizontal: 6 },
  input: { flex: 1, fontSize: 20, height: 54, outlineStyle: 'none' },
  sample: { alignSelf: 'center', padding: 16, marginTop: 6 },
  country: { flexDirection: 'row', alignItems: 'center', height: 48, paddingHorizontal: 16 },
});
