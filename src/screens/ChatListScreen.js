import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';
import Header, { IconButton } from '../components/Header';
import { Separator } from '../components/Rows';
import { formatCount, formatListTime } from '../components/format';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';
import { getContact } from '../data/sampleData';
import { openChat } from '../navigation/openChat';

const lastOf = (chat) => chat.messages[chat.messages.length - 1];
const timeOf = (chat) => lastOf(chat)?.time || chat.createdAt;

function previewOf(chat) {
  const last = lastOf(chat);
  if (!last) return { text: chat.type === 'channel' ? 'Channel created' : 'Group created' };
  const text = last.text || 'Photo';
  if (chat.type !== 'group') return { text };
  return { author: last.from === 'me' ? 'You' : getContact(last.from).name.split(' ')[0], text };
}

function ChatRow({ chat, onPress }) {
  const { colors } = useSettings();
  const last = lastOf(chat);
  const preview = previewOf(chat);
  const online = chat.type === 'private' && getContact(chat.contactId).status === 'online';

  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Chat ${chat.name}`}
      style={({ pressed }) => ({ backgroundColor: chat.pinned ? colors.pinnedRow : colors.background, opacity: pressed ? 0.6 : 1 })}>
      <View style={styles.row}>
        <Avatar id={chat.id} name={chat.name} color={chat.color} size={58} online={online} ringColor={colors.background} />
        <View style={styles.body}>
          <View style={styles.line}>
            {chat.type === 'channel' ? <Ionicons name="megaphone" size={15} color={colors.text} style={{ marginRight: 5 }} /> : null}
            {chat.type === 'group' ? <Ionicons name="people" size={16} color={colors.text} style={{ marginRight: 5 }} /> : null}
            <Text numberOfLines={1} style={[styles.name, { color: colors.text }]}>{chat.name}</Text>
            {chat.muted ? <Ionicons name="volume-mute" size={15} color={colors.badgeMuted} accessibilityLabel="Muted" style={{ marginLeft: 4 }} /> : null}
            <View style={{ flex: 1 }} />
            {last?.from === 'me' ? (
              <MaterialCommunityIcons name={last.read ? 'check-all' : 'check'} size={17} color={colors.tick} style={{ marginRight: 3 }} />
            ) : null}
            <Text style={{ fontSize: 14, color: colors.secondary }}>{formatListTime(timeOf(chat))}</Text>
          </View>
          <View style={[styles.line, { alignItems: 'flex-start', marginTop: 2 }]}>
            <Text numberOfLines={2} style={[styles.preview, { color: colors.secondary }]}>
              {preview.author ? <Text style={{ color: colors.text }}>{preview.author}: </Text> : null}
              {preview.text}
            </Text>
            {chat.unread ? (
              <View style={[styles.badge, { backgroundColor: chat.muted ? colors.badgeMuted : colors.accent }]}>
                <Text style={styles.badgeText}>{formatCount(chat.unread)}</Text>
              </View>
            ) : chat.pinned ? (
              <MaterialCommunityIcons name="pin" size={18} color={colors.badgeMuted} accessibilityLabel="Pinned" style={{ transform: [{ rotate: '45deg' }] }} />
            ) : null}
          </View>
        </View>
      </View>
      <Separator inset={82} />
    </Pressable>
  );
}

// Screen 4
export default function ChatListScreen({ navigation }) {
  const { colors } = useSettings();
  const { chats } = useChats();

  // Pinned chats first, then the newest message.
  const visible = chats
    .filter((c) => timeOf(c) > 0)
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || timeOf(b) - timeOf(a));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="Chats" left={null} right={<IconButton icon="create-outline" label="Compose" onPress={() => navigation.navigate('NewMessage')} />}>
        <Pressable onPress={() => navigation.navigate('GlobalSearch')} accessibilityRole="button" accessibilityLabel="Search"
          style={[styles.search, { backgroundColor: colors.field }]}>
          <Ionicons name="search" size={17} color={colors.secondary} />
          <Text style={{ fontSize: 17, color: colors.secondary, marginLeft: 6 }}>Search</Text>
        </Pressable>
      </Header>
      <FlatList data={visible} keyExtractor={(c) => c.id}
        renderItem={({ item }) => <ChatRow chat={item} onPress={() => openChat(navigation, item)} />} />
    </View>
  );
}

const styles = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 38, borderRadius: 11, marginHorizontal: 12, marginBottom: 9 },
  row: { flexDirection: 'row', alignItems: 'center', height: 78, paddingLeft: 12, paddingRight: 14 },
  body: { flex: 1, marginLeft: 12, height: 62 },
  line: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 17, fontWeight: '600', flexShrink: 1 },
  preview: { flex: 1, fontSize: 15, lineHeight: 20, marginRight: 10 },
  badge: { minWidth: 21, height: 21, borderRadius: 11, paddingHorizontal: 6, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
