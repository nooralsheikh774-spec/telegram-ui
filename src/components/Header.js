import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';

export function IconButton({ icon, label, onPress, color, size = 25 }) {
  const { colors } = useSettings();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label}
      style={({ pressed }) => [styles.icon, { opacity: pressed ? 0.4 : 1 }]}>
      <Ionicons name={icon} size={size} color={color || colors.accent} />
    </Pressable>
  );
}

// Text button of the iOS navigation bar: "Next", "Create"...
export function TextButton({ label, onPress, disabled }) {
  const { colors } = useSettings();
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }} style={({ pressed }) => [styles.textButton, { opacity: pressed ? 0.4 : 1 }]}>
      <Text style={{ fontSize: 17, fontWeight: '600', color: disabled ? colors.badgeMuted : colors.accent }}>{label}</Text>
    </Pressable>
  );
}

export function BackButton({ color }) {
  const navigation = useNavigation();
  const { colors } = useSettings();
  return (
    <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Back"
      style={({ pressed }) => [styles.back, { opacity: pressed ? 0.4 : 1 }]}>
      <Ionicons name="chevron-back" size={27} color={color || colors.accent} />
      <Text style={{ fontSize: 17, color: color || colors.accent, marginLeft: -3 }}>Back</Text>
    </Pressable>
  );
}

// Round photo on the right side of a conversation header.
export function HeaderAvatar({ onPress, children }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Open info from photo" style={{ paddingHorizontal: 12 }}>
      {children}
    </Pressable>
  );
}

// iOS navigation bar: back on the left, centered title, action or avatar on the right.
// `onPressTitle` makes the title tappable (chat headers open the profile).
export default function Header({ title, subtitle, onPressTitle, left, right, children }) {
  const insets = useSafeAreaInsets();
  const { colors } = useSettings();

  return (
    <View style={{ backgroundColor: colors.header, paddingTop: insets.top, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }}>
      <View style={styles.bar}>
        <View style={[styles.side, { alignItems: 'flex-start' }]}>{left === undefined ? <BackButton /> : left}</View>
        <Pressable style={styles.titleArea} disabled={!onPressTitle} onPress={onPressTitle}
          accessibilityRole={onPressTitle ? 'button' : undefined} accessibilityLabel={onPressTitle ? 'Open info' : undefined}>
          <Text numberOfLines={1} style={{ color: colors.text, fontSize: 17, fontWeight: '600' }}>{title}</Text>
          {subtitle ? (
            <Text numberOfLines={1} style={{ color: subtitle === 'online' ? colors.accent : colors.secondary, fontSize: 13 }}>{subtitle}</Text>
          ) : null}
        </Pressable>
        <View style={[styles.side, { alignItems: 'flex-end' }]}>{right}</View>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { height: 46, flexDirection: 'row', alignItems: 'center' },
  side: { width: 84, justifyContent: 'center' },
  icon: { width: 46, height: 44, alignItems: 'center', justifyContent: 'center' },
  textButton: { height: 44, justifyContent: 'center', paddingHorizontal: 16 },
  back: { height: 44, flexDirection: 'row', alignItems: 'center', paddingLeft: 6, paddingRight: 8 },
  titleArea: { flex: 1, height: 46, alignItems: 'center', justifyContent: 'center' },
});
