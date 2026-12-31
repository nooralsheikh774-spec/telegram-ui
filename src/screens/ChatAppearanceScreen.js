import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ChatWallpaper from '../components/ChatWallpaper';
import Header from '../components/Header';
import MessageBubble from '../components/MessageBubble';
import { Section } from '../components/Rows';
import { accents, MAX_TEXT, MIN_TEXT, useSettings } from '../context/SettingsContext';

const now = Date.now();
const preview = [
  { id: '1', from: 'maya', text: 'How does the new theme look?', time: now - 120000 },
  { id: '2', from: 'me', text: 'Really clear, and the text is easy to read', time: now - 60000, read: true },
];

// Slider without extra libraries: the touch position is converted to a whole number.
function TextSizeSlider() {
  const { colors, textSize, setTextSize } = useSettings();
  const [width, setWidth] = useState(1);
  const ratio = (textSize - MIN_TEXT) / (MAX_TEXT - MIN_TEXT);

  const update = (e) => {
    const position = Math.min(1, Math.max(0, e.nativeEvent.locationX / width));
    setTextSize(Math.round(MIN_TEXT + position * (MAX_TEXT - MIN_TEXT)));
  };
  const step = (n) => setTextSize(Math.min(MAX_TEXT, Math.max(MIN_TEXT, textSize + n)));

  return (
    <View style={styles.sliderRow}>
      <Pressable onPress={() => step(-1)} accessibilityRole="button" accessibilityLabel="Smaller text" style={styles.letter}>
        <Text style={{ fontSize: 15, color: colors.text }}>A</Text>
      </Pressable>
      <View style={styles.slider} accessibilityLabel="Text size" onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true} onResponderTerminationRequest={() => false}
        onResponderGrant={update} onResponderMove={update}>
        <View style={[styles.track, { backgroundColor: colors.field }]}>
          <View style={{ width: `${ratio * 100}%`, height: 4, borderRadius: 2, backgroundColor: colors.accent }} />
        </View>
        <View style={[styles.thumb, { left: ratio * (width - 28) }]} />
      </View>
      <Pressable onPress={() => step(1)} accessibilityRole="button" accessibilityLabel="Larger text" style={styles.letter}>
        <Text style={{ fontSize: 25, color: colors.text }}>A</Text>
      </Pressable>
    </View>
  );
}

// Screen 20. The preview uses the real MessageBubble, so it always matches the chats.
export default function ChatAppearanceScreen() {
  const { colors, mode, setMode, accentId, setAccentId, textSize } = useSettings();
  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <Header title="Chat Appearance" />
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        <ChatWallpaper style={{ paddingVertical: 18, marginBottom: 22 }}>
          {preview.map((m) => <MessageBubble key={m.id} message={m} outgoing={m.from === 'me'} />)}
        </ChatWallpaper>

        <Section title="Theme">
          <View style={styles.themes}>
            {[{ id: 'light', label: 'Light', icon: 'sunny' }, { id: 'dark', label: 'Dark', icon: 'moon' }].map((t) => (
              <Pressable key={t.id} onPress={() => setMode(t.id)} accessibilityRole="radio" accessibilityLabel={`${t.label} theme`}
                accessibilityState={{ checked: mode === t.id }}
                style={[styles.theme, { backgroundColor: colors.field, borderColor: mode === t.id ? colors.accent : 'transparent' }]}>
                <Ionicons name={t.icon} size={23} color={mode === t.id ? colors.accent : colors.secondary} />
                <Text style={{ fontSize: 16, marginLeft: 8, color: colors.text }}>{t.label}</Text>
              </Pressable>
            ))}
          </View>
        </Section>

        <Section title="Accent color">
          <View style={styles.accents}>
            {accents.map((a) => (
              <Pressable key={a.id} onPress={() => setAccentId(a.id)} accessibilityRole="radio" accessibilityLabel={`${a.name} accent`}
                accessibilityState={{ checked: accentId === a.id }}
                style={[styles.ring, { borderColor: accentId === a.id ? a.accent : 'transparent' }]}>
                <View style={[styles.dot, { backgroundColor: a.accent }]}>
                  {accentId === a.id ? <Ionicons name="checkmark" size={20} color="#fff" /> : null}
                </View>
              </Pressable>
            ))}
          </View>
        </Section>

        <Section title={`Text size: ${textSize}`}><TextSizeSlider /></Section>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  themes: { flexDirection: 'row', gap: 10, padding: 12 },
  theme: { flex: 1, flexDirection: 'row', height: 52, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  accents: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 12 },
  ring: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  sliderRow: { flexDirection: 'row', alignItems: 'center', height: 60, paddingHorizontal: 6 },
  letter: { width: 42, height: 50, alignItems: 'center', justifyContent: 'center' },
  slider: { flex: 1, height: 50, justifyContent: 'center' },
  track: { height: 4, borderRadius: 2, pointerEvents: 'none' },
  thumb: { position: 'absolute', width: 28, height: 28, borderRadius: 14, backgroundColor: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.35)', pointerEvents: 'none' },
});
