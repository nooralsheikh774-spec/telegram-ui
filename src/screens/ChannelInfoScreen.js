import { ScrollView } from 'react-native';
import ProfileHeader from '../components/ProfileHeader';
import { InfoRow, Section, SwitchRow } from '../components/Rows';
import { plural } from '../components/format';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';

// Screen 17
export default function ChannelInfoScreen({ navigation, route }) {
  const { colors } = useSettings();
  const { getChat, toggleMuted } = useChats();
  const chat = getChat(route.params.chatId);

  return (
    <ScrollView style={{ backgroundColor: colors.section }}>
      <ProfileHeader id={chat.id} name={chat.name} color={chat.color} subtitle={plural(chat.subscribers, 'subscriber')} actions={[
        { icon: 'megaphone', label: 'Open Feed', onPress: () => navigation.goBack() },
        { icon: chat.muted ? 'notifications' : 'notifications-off', label: chat.muted ? 'Unmute' : 'Mute', onPress: () => toggleMuted(chat.id) },
      ]} />
      <Section>
        <InfoRow label="share link" value={chat.link} link />
        <InfoRow label="description" value={chat.description || 'No description'} />
      </Section>
      <Section>
        <SwitchRow icon="notifications" iconColor="#FF3B30" label="Notifications" value={!chat.muted} onChange={() => toggleMuted(chat.id)} />
      </Section>
    </ScrollView>
  );
}
