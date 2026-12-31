import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ChatsProvider } from './src/context/ChatsContext';
import { SettingsProvider } from './src/context/SettingsContext';
import RootNavigator from './src/navigation/RootNavigator';

// Providers wrap the navigator so that every screen shares the same data and theme.
export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <ChatsProvider>
          <StatusBar style="auto" />
          <RootNavigator />
        </ChatsProvider>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
