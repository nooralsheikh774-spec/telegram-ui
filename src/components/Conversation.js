import { useEffect } from 'react';
import { FlatList, KeyboardAvoidingView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getContact } from '../data/sampleData';
import { useChats } from '../context/ChatsContext';
import Avatar from './Avatar';
import ChatWallpaper from './ChatWallpaper';
import Composer from './Composer';
import MessageBubble from './MessageBubble';
import { formatDay } from './format';

export const DatePill = ({ label }) => (
  <View style={styles.pill}><Text style={styles.pillText}>{label}</Text></View>
);

const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

// Message list + composer. Private and group chats use it; `isGroup` adds avatars and sender names.
export default function Conversation({ chat, isGroup = false, emptyText }) {
  const navigation = useNavigation();
  const { sendMessage, markRead } = useChats();

  useEffect(() => {
    if (chat.unread > 0) markRead(chat.id);
  }, [chat.id, chat.unread]);

  // The list is inverted (newest first), so it opens at the last message.
  const data = [...chat.messages].reverse();

  const renderItem = ({ item, index }) => {
    const older = data[index + 1];
    const newer = data[index - 1];
    const startsDay = !older || !sameDay(older.time, item.time);
    const isFirst = startsDay || older.from !== item.from;
    const isLast = !newer || newer.from !== item.from || !sameDay(newer.time, item.time);
    const outgoing = item.from === 'me';
    const contact = outgoing ? null : getContact(item.from);
    const mediaIndex = chat.media.findIndex((p) => p.id === item.mediaId);

    return (
      <View>
        {startsDay ? <DatePill label={formatDay(item.time)} /> : null}
        <View style={styles.row}>
          {isGroup && !outgoing ? (
            <View style={styles.avatar}>{isLast ? <Avatar id={contact.id} name={contact.name} color={contact.color} size={36} /> : null}</View>
          ) : null}
          <View style={{ flex: 1 }}>
            <MessageBubble message={item} outgoing={outgoing} isLast={isLast}
              sender={isGroup && !outgoing && isFirst ? contact : null}
              media={mediaIndex >= 0 ? chat.media[mediaIndex] : null}
              onPressMedia={() => navigation.navigate('MediaViewer', { chatId: chat.id, index: mediaIndex })} />
          </View>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ChatWallpaper style={{ flex: 1 }}>
        {data.length === 0 ? (
          <View style={styles.empty}><DatePill label={emptyText || 'No messages here yet…'} /></View>
        ) : (
          <FlatList inverted data={data} keyExtractor={(item) => item.id} renderItem={renderItem}
            keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingVertical: 8 }} />
        )}
      </ChatWallpaper>
      <Composer onSend={(text) => sendMessage(chat.id, text)} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end' },
  avatar: { width: 38, marginLeft: 8, marginBottom: 6 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  pill: { alignSelf: 'center', backgroundColor: 'rgba(40,60,75,0.5)', borderRadius: 14, paddingHorizontal: 11, paddingVertical: 4, marginVertical: 8, maxWidth: '85%' },
  pillText: { color: '#fff', fontSize: 14, fontWeight: '500', textAlign: 'center' },
});
