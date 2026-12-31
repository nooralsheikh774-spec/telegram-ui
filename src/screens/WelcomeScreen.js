import { Image, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '../components/Rows';
import { useSettings } from '../context/SettingsContext';

// Screen 1
export default function WelcomeScreen({ navigation }) {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.center}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} resizeMode="contain" accessibilityLabel="App logo" />
        <Text style={[styles.title, { color: colors.text }]}>Telegram</Text>
        <Text style={[styles.intro, { color: colors.secondary }]}>
          Fast and simple messaging.{'\n'}Your chats, groups and channels in one place.
        </Text>
      </View>
      <PrimaryButton label="Start Messaging" onPress={() => navigation.navigate('PhoneNumber')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 140, height: 140, marginBottom: 30 },
  title: { fontSize: 32, fontWeight: '700', marginBottom: 12 },
  intro: { fontSize: 17, lineHeight: 24, textAlign: 'center' },
});
