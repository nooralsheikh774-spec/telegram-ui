import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import Avatar from './Avatar';
import { BackButton } from './Header';

// Centered photo, name and quick actions, shared by contact, group and channel information.
export default function ProfileHeader({ id, name, color, subtitle, actions = [] }) {
  const insets = useSafeAreaInsets();
  const { colors } = useSettings();
  return (
    <View style={{ paddingTop: insets.top }}>
      <View style={{ height: 46, alignItems: 'flex-start', justifyContent: 'center' }}><BackButton /></View>
      <View style={{ alignItems: 'center', paddingHorizontal: 24 }}>
        <Avatar id={id} name={name} color={color} size={100} />
        <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
        <Text style={{ fontSize: 16, color: subtitle === 'online' ? colors.accent : colors.secondary }}>{subtitle}</Text>
      </View>
      <View style={styles.actions}>
        {actions.map((a) => (
          <Pressable key={a.label} onPress={a.onPress} accessibilityRole="button" accessibilityLabel={a.label}
            style={({ pressed }) => [styles.action, { backgroundColor: colors.background, opacity: pressed ? 0.5 : 1 }]}>
            <Ionicons name={a.icon} size={24} color={colors.accent} />
            <Text style={{ fontSize: 12, color: colors.accent, marginTop: 3 }}>{a.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: 26, fontWeight: '600', marginTop: 12, marginBottom: 3, textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 9, marginHorizontal: 16, marginTop: 20, marginBottom: 22 },
  action: { flex: 1, height: 58, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
