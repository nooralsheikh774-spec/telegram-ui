import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';

// Rounded grey iOS search field.
export default function SearchField({ value, onChangeText, placeholder = 'Search', autoFocus, style }) {
  const { colors } = useSettings();
  return (
    <View style={[styles.box, { backgroundColor: colors.field }, style]}>
      <Ionicons name="search" size={17} color={colors.secondary} />
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.secondary}
        autoFocus={autoFocus} autoCorrect={false} accessibilityLabel={placeholder} clearButtonMode="while-editing"
        style={[styles.input, { color: colors.text }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', height: 38, borderRadius: 11, paddingHorizontal: 9, marginHorizontal: 12, marginBottom: 9 },
  input: { flex: 1, fontSize: 17, height: 38, paddingHorizontal: 6, paddingVertical: 0, outlineStyle: 'none' },
});
