import { Children } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import Avatar from './Avatar';

const pressedStyle = ({ pressed }) => ({ opacity: pressed ? 0.5 : 1 });

export function Separator({ inset = 0 }) {
  const { colors } = useSettings();
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: colors.border, marginLeft: inset }} />;
}

export function ContactRow({ contact, onPress, left, right, subtitle }) {
  const { colors } = useSettings();
  const status = subtitle ?? contact.status;
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={pressedStyle}
      accessibilityRole={onPress ? 'button' : undefined} accessibilityLabel={contact.name}>
      <View style={styles.contact}>
        {left}
        <Avatar id={contact.id} name={contact.name} color={contact.color} size={42} />
        <View style={styles.contactTexts}>
          <Text numberOfLines={1} style={{ fontSize: 17, fontWeight: '500', color: colors.text }}>{contact.name}</Text>
          <Text numberOfLines={1} style={{ fontSize: 14, color: status === 'online' ? colors.accent : colors.secondary }}>{status}</Text>
        </View>
        {right}
      </View>
    </Pressable>
  );
}

// Small colored square behind the icon, as in iOS settings.
function RowIcon({ icon, iconColor }) {
  const { colors } = useSettings();
  if (!iconColor) return <Ionicons name={icon} size={24} color={colors.accent} style={{ width: 30, textAlign: 'center' }} />;
  return <View style={[styles.rowIcon, { backgroundColor: iconColor }]}><Ionicons name={icon} size={19} color="#fff" /></View>;
}

export function ActionRow({ icon, iconColor, label, value, onPress, color, chevron = true }) {
  const { colors } = useSettings();
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={pressedStyle}
      accessibilityRole={onPress ? 'button' : undefined} accessibilityLabel={label}>
      <View style={styles.row}>
        {icon ? <RowIcon icon={icon} iconColor={iconColor} /> : null}
        <Text style={{ flex: 1, fontSize: 17, color: color || colors.text, marginLeft: icon ? 14 : 0 }}>{label}</Text>
        {value ? <Text style={{ fontSize: 17, color: colors.secondary }}>{value}</Text> : null}
        {onPress && chevron ? <Ionicons name="chevron-forward" size={18} color={colors.badgeMuted} style={{ marginLeft: 6 }} /> : null}
      </View>
    </Pressable>
  );
}

export function SwitchRow({ icon, iconColor, label, value, onChange }) {
  const { colors } = useSettings();
  return (
    <View style={styles.row}>
      {icon ? <RowIcon icon={icon} iconColor={iconColor} /> : null}
      <Text style={{ flex: 1, fontSize: 17, color: colors.text, marginLeft: icon ? 14 : 0 }}>{label}</Text>
      <Switch value={value} onValueChange={onChange} accessibilityLabel={label}
        trackColor={{ true: '#34C759', false: colors.badgeMuted }} thumbColor="#fff" activeThumbColor="#fff" />
    </View>
  );
}

export function InfoRow({ label, value, link }) {
  const { colors } = useSettings();
  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 9 }}>
      <Text style={{ fontSize: 14, color: colors.secondary, marginBottom: 2 }}>{label}</Text>
      <Text style={{ fontSize: 17, color: link ? colors.accent : colors.text, lineHeight: 23 }}>{value}</Text>
    </View>
  );
}

// iOS grouped section: small grey title, then a rounded card with separators between the rows.
export function Section({ title, footer, children, separatorInset = 16 }) {
  const { colors } = useSettings();
  const rows = Children.toArray(children);
  return (
    <View style={{ marginHorizontal: 16, marginBottom: 22 }}>
      {title ? <Text style={[styles.sectionTitle, { color: colors.secondary }]}>{title.toUpperCase()}</Text> : null}
      <View style={{ backgroundColor: colors.background, borderRadius: 12, overflow: 'hidden' }}>
        {rows.map((row, i) => (
          <View key={row.key}>
            {i > 0 ? <Separator inset={separatorInset} /> : null}
            {row}
          </View>
        ))}
      </View>
      {footer ? <Text style={[styles.footer, { color: colors.secondary }]}>{footer}</Text> : null}
    </View>
  );
}

export function ListLabel({ children }) {
  const { colors } = useSettings();
  return <Text style={[styles.listLabel, { color: colors.secondary, backgroundColor: colors.section }]}>{children}</Text>;
}

export function PrimaryButton({ label, onPress, disabled, style }) {
  const { colors } = useSettings();
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      style={[styles.primary, { backgroundColor: disabled ? colors.badgeMuted : colors.accent }, style]}>
      <Text style={{ color: '#fff', fontSize: 17, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  contact: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 58 },
  contactTexts: { flex: 1, marginLeft: 12 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, minHeight: 48 },
  rowIcon: { width: 30, height: 30, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: 13, marginLeft: 16, marginBottom: 7 },
  footer: { fontSize: 13, marginHorizontal: 16, marginTop: 7, lineHeight: 18 },
  listLabel: { fontSize: 14, fontWeight: '600', paddingHorizontal: 16, paddingVertical: 5 },
  primary: { height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
