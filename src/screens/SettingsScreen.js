import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Avatar from '../components/Avatar';
import Header from '../components/Header';
import { ActionRow, InfoRow, Section, SwitchRow } from '../components/Rows';
import { useChats } from '../context/ChatsContext';
import { accents, useSettings } from '../context/SettingsContext';

// Screen 19
export default function SettingsScreen({ navigation }) {
  const { colors, mode, accentId } = useSettings();
  const { user } = useChats();
  const [options, setOptions] = useState({ notifications: true, sounds: true, lastSeen: true, autoDownload: false });
  const option = (key) => ({ value: options[key], onChange: (value) => setOptions((o) => ({ ...o, [key]: value })) });
  const accentName = accents.find((a) => a.id === accentId).name;

  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <Header title="Settings" left={null} />
      <ScrollView>
        <View style={{ alignItems: 'center', paddingVertical: 22 }}>
          <Avatar id={user.id} name={user.name} color={user.color} size={96} />
          <Text style={{ fontSize: 26, fontWeight: '600', color: colors.text, marginTop: 10 }}>{user.name}</Text>
          <Text style={{ fontSize: 16, color: colors.secondary, marginTop: 2 }}>{user.phone} · {user.username}</Text>
        </View>
        <Section title="Account">
          <InfoRow label="phone" value={user.phone} />
          <InfoRow label="username" value={user.username} />
          <InfoRow label="bio" value={user.bio} />
        </Section>
        <Section title="Appearance" separatorInset={60}>
          <ActionRow icon="color-palette" iconColor="#32ADE6" label="Chat Appearance" value={`${mode === 'dark' ? 'Dark' : 'Light'}, ${accentName}`}
            onPress={() => navigation.navigate('ChatAppearance')} />
        </Section>
        <Section title="Notifications" separatorInset={60}>
          <SwitchRow icon="notifications" iconColor="#FF3B30" label="Message Notifications" {...option('notifications')} />
          <SwitchRow icon="musical-notes" iconColor="#FF2D55" label="In-App Sounds" {...option('sounds')} />
        </Section>
        <Section title="Privacy and Data" separatorInset={60}>
          <SwitchRow icon="lock-closed" iconColor="#8E8E93" label="Show Last Seen" {...option('lastSeen')} />
          <SwitchRow icon="cloud-download" iconColor="#34C759" label="Auto-Download Media" {...option('autoDownload')} />
        </Section>
        <Section>
          <ActionRow label="Log Out" color="#FF3B30" chevron={false}
            onPress={() => navigation.getParent().reset({ index: 0, routes: [{ name: 'Welcome' }] })} />
        </Section>
      </ScrollView>
    </View>
  );
}
