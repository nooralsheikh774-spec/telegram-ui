import { ScrollView } from 'react-native';
import ProfileHeader from '../components/ProfileHeader';
import { ActionRow, InfoRow, Section, SwitchRow } from '../components/Rows';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';
import { getContact, privateChatId } from '../data/sampleData';

// Screen 9
export default function ContactProfileScreen({ navigation, route }) {
  const { colors } = useSettings();
  const { getChat, toggleMuted } = useChats();
  const contact = getContact(route.params.contactId);
  const chat = getChat(privateChatId(contact.id));
  const openMedia = () => navigation.navigate('SharedMedia', { chatId: chat.id });

  return (
    <ScrollView style={{ backgroundColor: colors.section }}>
      <ProfileHeader id={contact.id} name={contact.name} color={contact.color} subtitle={contact.status} actions={[
        // popTo goes back to the open conversation instead of stacking a second copy of it.
        { icon: 'chatbubble', label: 'Message', onPress: () => navigation.popTo('PrivateChat', { chatId: chat.id }) },
        { icon: chat.muted ? 'notifications' : 'notifications-off', label: chat.muted ? 'Unmute' : 'Mute', onPress: () => toggleMuted(chat.id) },
        { icon: 'images', label: 'Media', onPress: openMedia },
      ]} />
      <Section>
        <InfoRow label="mobile" value={contact.phone} link />
        <InfoRow label="username" value={contact.username} link />
      </Section>
      <Section>
        <SwitchRow icon="notifications" iconColor="#FF3B30" label="Notifications" value={!chat.muted} onChange={() => toggleMuted(chat.id)} />
        <ActionRow icon="images" iconColor="#007AFF" label="Shared Media" value={String(chat.media.length)} onPress={openMedia} />
      </Section>
    </ScrollView>
  );
}
