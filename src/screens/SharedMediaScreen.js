import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import { Separator } from '../components/Rows';
import { formatDay, plural } from '../components/format';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';

const tabs = ['Media', 'Files', 'Links'];

// Screen 10. Works for any chat: the data comes from `chatId`.
export default function SharedMediaScreen({ navigation, route }) {
  const { colors } = useSettings();
  const { getChat } = useChats();
  const { width } = useWindowDimensions();
  const [tab, setTab] = useState('Media');
  const chat = getChat(route.params.chatId);
  const cell = width / 3;

  const lists = {
    Media: { data: chat.media, word: 'photo', renderItem: ({ item, index }) => (
      <Pressable onPress={() => navigation.navigate('MediaViewer', { chatId: chat.id, index })}
        accessibilityRole="imagebutton" accessibilityLabel={`Photo ${index + 1}`} style={{ width: cell, height: cell, padding: 1 }}>
        <Image source={item.image} style={{ width: '100%', height: '100%' }} />
      </Pressable>
    ) },
    Files: { data: chat.files, word: 'file', renderItem: ({ item }) => (
      <View style={styles.row}>
        <View style={[styles.square, { backgroundColor: colors.accent }]}>
          <Text style={styles.extension}>{item.name.split('.').pop()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={[styles.title, { color: colors.text }]}>{item.name}</Text>
          <Text style={{ fontSize: 14, color: colors.secondary }}>{item.size} · {formatDay(item.time)}</Text>
        </View>
      </View>
    ) },
    Links: { data: chat.links, word: 'link', renderItem: ({ item }) => (
      <View style={styles.row}>
        <View style={[styles.square, { backgroundColor: colors.field }]}><Ionicons name="link" size={23} color={colors.secondary} /></View>
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={[styles.title, { color: colors.text }]}>{item.title}</Text>
          <Text numberOfLines={2} style={{ fontSize: 14, color: colors.secondary, marginVertical: 2 }}>{item.text}</Text>
          <Text numberOfLines={1} style={{ fontSize: 14, color: colors.accent }}>{item.url}</Text>
        </View>
      </View>
    ) },
  };
  const { data, word, renderItem } = lists[tab];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title={chat.name} subtitle={plural(data.length, word)}>
        <View style={[styles.tabs, { backgroundColor: colors.field }]}>
          {tabs.map((t) => (
            <Pressable key={t} onPress={() => setTab(t)} accessibilityRole="tab" accessibilityLabel={t} accessibilityState={{ selected: t === tab }}
              style={[styles.tab, t === tab && { backgroundColor: colors.dark ? '#636366' : '#fff' }]}>
              <Text style={{ fontSize: 14, fontWeight: t === tab ? '600' : '400', color: colors.text }}>{t}</Text>
            </Pressable>
          ))}
        </View>
      </Header>
      {/* `key` rebuilds the list, because the number of columns cannot change on a live FlatList. */}
      <FlatList key={tab} data={data} numColumns={tab === 'Media' ? 3 : 1} keyExtractor={(item) => item.id} renderItem={renderItem}
        ItemSeparatorComponent={tab === 'Media' ? null : () => <Separator inset={74} />}
        ListEmptyComponent={<Text style={[styles.empty, { color: colors.secondary }]}>Nothing shared here yet</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', height: 34, borderRadius: 9, padding: 2, marginHorizontal: 12, marginBottom: 9 },
  tab: { flex: 1, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 11 },
  square: { width: 46, height: 46, borderRadius: 9, marginRight: 12, alignItems: 'center', justifyContent: 'center' },
  extension: { color: '#fff', fontSize: 13, fontWeight: '700' },
  title: { fontSize: 17, fontWeight: '500' },
  empty: { textAlign: 'center', marginTop: 70, fontSize: 17 },
});
