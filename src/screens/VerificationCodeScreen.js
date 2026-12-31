import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import { useSettings } from '../context/SettingsContext';
import { DEMO_CODE } from '../data/sampleData';

// Screen 3. One invisible TextInput covers the boxes; each box shows one digit of its value.
export default function VerificationCodeScreen({ navigation, route }) {
  const { colors } = useSettings();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const onChange = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, DEMO_CODE.length);
    setError(false);
    setCode(digits);
    if (digits.length < DEMO_CODE.length) return;
    if (digits === DEMO_CODE) {
      navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
    } else {
      setError(true);
      setCode('');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="" />
      <View style={styles.content}>
        <Ionicons name="chatbox-ellipses-outline" size={76} color={colors.accent} />
        <Text style={[styles.title, { color: colors.text }]}>{route.params.phone}</Text>
        <Text style={{ fontSize: 17, lineHeight: 23, textAlign: 'center', color: colors.secondary }}>Enter the verification code for this number.</Text>
        <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" style={{ padding: 12 }}>
          <Text style={{ fontSize: 17, color: colors.accent }}>Edit number</Text>
        </Pressable>

        <View style={styles.boxes}>
          {Array.from(DEMO_CODE).map((_, i) => (
            <View key={i} style={[styles.box, {
              backgroundColor: colors.field,
              borderColor: error ? '#FF3B30' : i === code.length ? colors.accent : 'transparent',
            }]}>
              <Text style={{ fontSize: 26, fontWeight: '600', color: colors.text }}>{code[i] || ''}</Text>
            </View>
          ))}
          <TextInput value={code} onChangeText={onChange} autoFocus keyboardType="number-pad" caretHidden
            accessibilityLabel="Verification code" style={styles.hiddenInput} />
        </View>

        <Text style={{ fontSize: 15, color: error ? '#FF3B30' : colors.secondary }}>
          {error ? 'Wrong code, please try again.' : `Demo code: ${DEMO_CODE}`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 34 },
  title: { fontSize: 26, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  boxes: { flexDirection: 'row', gap: 10, marginVertical: 22 },
  box: { width: 48, height: 56, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  hiddenInput: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, opacity: 0.02, color: 'transparent', outlineStyle: 'none' },
});
