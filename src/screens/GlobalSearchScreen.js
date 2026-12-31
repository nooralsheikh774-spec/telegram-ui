import { useState } from 'react';
import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import { TextButton } from '../components/Header';
import { ListLabel, Separator } from '../components/Rows';
import SearchField from '../components/SearchField';
import { formatListTime, plural } from '../components/format';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';
import { getContact } from '../data/sampleData';
import { openChat } from '../navigation/openChat';

const matches = (text, query) => text.toLowerCase().includes(query);

function subtitleOf(chat) {
  if (chat.type === 'private') return getContact(chat.contactId).status;
  return chat.type === 'group' ? plural(chat.memberIds.length, 'member') : plural(chat.subscribers, 'subscriber');
}

// Shows the text with the searched part in the accent color.
function Highlight({ text, query, style }) {
  const { colors } = useSettings();
  const start = text.toLowerCase().indexOf(query);
  if (start < 0) return <Text numberOfLines={1} style={style}>{text}</Text>;
  const from = Math.max(0, start - 24); // keep the match visible in long messages
  return (
    <Text numberOfLines={1} style={style}>
      {from > 0 ? '…' : ''}{text.slice(from, start)}
      <Text style={{ color: colors.accent }}>{text.slice(start, start + query.length)}</Text>
      {text.slice(start + query.length)}
    </Text>
  );
}

// Screen 5
export default function GlobalSearchScreen({ navigation }) {
  const { colors } = useSettings();
  const { chats } = useChats();
  const insets = useSafeAreaInsets();
  const [input, setInput] = useState('');
  const query = input.trim().toLowerCase();

  // With no text, all chats are listed. Messages appear only after typing.
  const chatResults = chats.filter((c) => matches(c.name, query)).map((chat) => ({ key: chat.id, chat }));
  const messageResults = !query ? [] : chats
    .flatMap((chat) => chat.messages.filter((msg) => matches(msg.text, query)).map((message) => ({ key: `${chat.id}_${message.id}`, chat, message })))
    .sort((a, b) => b.message.time - a.message.time);

  const sections = [
    { title: 'Chats', data: chatResults },
    { title: 'Messages', data: messageResults },
  ].filter((s) => s.data.length > 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ paddingTop: insets.top + 6, backgroundColor: colors.header, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }}>
        <SearchField value={input} onChangeText={setInput} placeholder="Search chats and messages" autoFocus style={{ flex: 1, marginRight: 0, marginBottom: 8 }} />
        <TextButton label="Cancel" onPress={() => navigation.goBack()} />
      </View>
      <SectionList sections={sections} keyExtractor={(item) => item.key} keyboardShouldPersistTaps="handled"
        renderSectionHeader={({ section }) => <ListLabel>{section.title}</ListLabel>}
        ItemSeparatorComponent={() => <Separator inset={74} />}
        ListEmptyComponent={<Text style={[styles.empty, { color: colors.secondary }]}>No results for “{input.trim()}”</Text>}
        renderItem={({ item: { chat, message } }) => (
          <Pressable onPress={() => openChat(navigation, chat)} style={styles.row} accessibilityRole="button"
            accessibilityLabel={message ? `Message in ${chat.name}` : `Chat ${chat.name}`}>
            <Avatar id={chat.id} name={chat.name} color={chat.color} size={46} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Highlight text={chat.name} query={message ? '\n' : query || '\n'} style={{ fontSize: 17, fontWeight: '500', color: colors.text }} />
              <Highlight text={message ? message.text : subtitleOf(chat)} query={message ? query : '\n'} style={{ fontSize: 15, color: colors.secondary }} />
            </View>
            {message ? <Text style={{ fontSize: 13, color: colors.secondary, marginLeft: 8 }}>{formatListTime(message.time)}</Text> : null}
          </Pressable>
        )} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', height: 62, paddingHorizontal: 16 },
  empty: { textAlign: 'center', marginTop: 60, fontSize: 17 },
});
