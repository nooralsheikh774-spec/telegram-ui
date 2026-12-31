import { useEffect, useState } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';

// Rounded text field with a send button. The button is active only when there is text.
export default function Composer({ onSend, placeholder = 'Message' }) {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const canSend = text.trim().length > 0;

  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const show = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', () => setKeyboardOpen(true));
    const hide = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setKeyboardOpen(false));
    return () => { show.remove(); hide.remove(); };
  }, []);

  const send = () => {
    if (!canSend) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <View style={[styles.bar, { backgroundColor: colors.header, borderTopColor: colors.border, paddingBottom: 7 + (keyboardOpen ? 0 : insets.bottom) }]}>
      <TextInput value={text} onChangeText={setText} placeholder={placeholder} placeholderTextColor={colors.secondary}
        multiline accessibilityLabel="Message input"
        style={[styles.input, { color: colors.text, backgroundColor: colors.dark ? colors.field : '#fff', borderColor: colors.border }]} />
      <Pressable onPress={send} accessibilityRole="button" accessibilityLabel="Send" accessibilityState={{ disabled: !canSend }}
        style={[styles.send, { backgroundColor: canSend ? colors.accent : colors.badgeMuted }]}>
        <Ionicons name="arrow-up" size={22} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 10, paddingTop: 7, borderTopWidth: StyleSheet.hairlineWidth },
  input: { flex: 1, fontSize: 17, maxHeight: 120, minHeight: 38, borderRadius: 19, borderWidth: StyleSheet.hairlineWidth, paddingHorizontal: 14, paddingTop: 8, paddingBottom: 8, outlineStyle: 'none' },
  send: { width: 36, height: 36, borderRadius: 18, marginLeft: 8, marginBottom: 1, alignItems: 'center', justifyContent: 'center' },
});
