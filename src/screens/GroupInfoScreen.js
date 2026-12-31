import { ScrollView, Text } from 'react-native';
import ProfileHeader from '../components/ProfileHeader';
import { ActionRow, ContactRow, InfoRow, Section, SwitchRow } from '../components/Rows';
import { plural } from '../components/format';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';
import { getContact } from '../data/sampleData';

// Screen 13
export default function GroupInfoScreen({ navigation, route }) {
  const { colors } = useSettings();
  const { getChat, toggleMuted, user } = useChats();
  const chat = getChat(route.params.chatId);
  const openMedia = () => navigation.navigate('SharedMedia', { chatId: chat.id });

  // The administrator is shown first.
  const members = chat.memberIds
    .map((id) => (id === 'me' ? { ...user, name: `${user.name} (You)`, status: 'online' } : getContact(id)))
    .sort((a, b) => Number(b.id === chat.adminId) - Number(a.id === chat.adminId));

  return (
    <ScrollView style={{ backgroundColor: colors.section }}>
      <ProfileHeader id={chat.id} name={chat.name} color={chat.color} subtitle={plural(members.length, 'member')} actions={[
        { icon: 'chatbubble', label: 'Message', onPress: () => navigation.goBack() },
        { icon: chat.muted ? 'notifications' : 'notifications-off', label: chat.muted ? 'Unmute' : 'Mute', onPress: () => toggleMuted(chat.id) },
        { icon: 'images', label: 'Media', onPress: openMedia },
      ]} />
      <Section><InfoRow label="description" value={chat.description} /></Section>
      <Section>
        <SwitchRow icon="notifications" iconColor="#FF3B30" label="Notifications" value={!chat.muted} onChange={() => toggleMuted(chat.id)} />
        <ActionRow icon="images" iconColor="#007AFF" label="Shared Media" value={String(chat.media.length)} onPress={openMedia} />
      </Section>
      <Section title={plural(members.length, 'member')} separatorInset={70}>
        {members.map((member) => (
          <ContactRow key={member.id} contact={member}
            onPress={member.id === 'me' ? undefined : () => navigation.navigate('ContactProfile', { contactId: member.id })}
            right={member.id === chat.adminId ? <Text style={{ color: colors.accent, fontSize: 14 }}>admin</Text> : null} />
        ))}
      </Section>
    </ScrollView>
  );
}
