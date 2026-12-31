import { View } from 'react-native';
import Avatar from '../components/Avatar';
import Conversation from '../components/Conversation';
import Header, { HeaderAvatar } from '../components/Header';
import { plural } from '../components/format';
import { useChats } from '../context/ChatsContext';

// Screen 12
export default function GroupChatScreen({ navigation, route }) {
  const { getChat } = useChats();
  const chat = getChat(route.params.chatId);
  const openInfo = () => navigation.navigate('GroupInfo', { chatId: chat.id });

  return (
    <View style={{ flex: 1 }}>
      <Header title={chat.name} subtitle={plural(chat.memberIds.length, 'member')} onPressTitle={openInfo}
        right={<HeaderAvatar onPress={openInfo}><Avatar id={chat.id} name={chat.name} color={chat.color} size={36} /></HeaderAvatar>} />
      <Conversation chat={chat} isGroup emptyText={`You created the group “${chat.name}”`} />
    </View>
  );
}
