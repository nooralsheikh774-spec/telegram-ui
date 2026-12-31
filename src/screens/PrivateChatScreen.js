import { View } from 'react-native';
import Avatar from '../components/Avatar';
import Conversation from '../components/Conversation';
import Header, { HeaderAvatar } from '../components/Header';
import { useChats } from '../context/ChatsContext';
import { getContact } from '../data/sampleData';

// Screen 8
export default function PrivateChatScreen({ navigation, route }) {
  const { getChat } = useChats();
  const chat = getChat(route.params.chatId);
  const contact = getContact(chat.contactId);
  const openProfile = () => navigation.navigate('ContactProfile', { contactId: contact.id });

  return (
    <View style={{ flex: 1 }}>
      <Header title={contact.name} subtitle={contact.status} onPressTitle={openProfile}
        right={<HeaderAvatar onPress={openProfile}><Avatar id={contact.id} name={contact.name} color={contact.color} size={36} /></HeaderAvatar>} />
      <Conversation chat={chat} emptyText={`Say hello to ${contact.name.split(' ')[0]} 👋`} />
    </View>
  );
}
