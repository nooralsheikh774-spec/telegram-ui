import { useEffect } from 'react';
import { FlatList, Image, KeyboardAvoidingView, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';
import ChatWallpaper from '../components/ChatWallpaper';
import Composer from '../components/Composer';
import { DatePill } from '../components/Conversation';
import Header, { HeaderAvatar } from '../components/Header';
import { formatCount, formatDay, formatTime, plural } from '../components/format';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';

function Post({ post, chat, onPressImage }) {
  const { colors, textSize } = useSettings();
  const { toggleReaction } = useChats();
  const photo = chat.media.find((p) => p.id === post.mediaId);
  return (
    <View style={[styles.post, { backgroundColor: colors.bubbleIn }]}>
      {photo ? (
        <Pressable onPress={onPressImage} accessibilityRole="imagebutton" accessibilityLabel="Open photo">
          <Image source={photo.image} style={styles.image} />
        </Pressable>
      ) : null}
      <View style={{ padding: 12, paddingTop: 9 }}>
        <Text style={{ color: colors.accent, fontWeight: '600', fontSize: 15, marginBottom: 3 }}>{chat.name}</Text>
        <Text style={{ color: colors.text, fontSize: textSize, lineHeight: textSize * 1.35 }}>{post.text}</Text>
        <View style={styles.footer}>
          {post.reactions.map((r) => (
            <Pressable key={r.emoji} onPress={() => toggleReaction(chat.id, post.id, r.emoji)}
              accessibilityRole="button" accessibilityLabel={`React ${r.emoji}`} accessibilityState={{ selected: !!r.mine }}
              style={[styles.reaction, { backgroundColor: r.mine ? colors.accent : colors.field }]}>
              <Text style={{ fontSize: 14, color: r.mine ? '#fff' : colors.text }}>{r.emoji} {r.count}</Text>
            </Pressable>
          ))}
          <View style={styles.meta}>
            <Ionicons name="eye-outline" size={14} color={colors.secondary} />
            <Text style={{ fontSize: 12, color: colors.secondary }}>{formatCount(post.views)}  {formatTime(post.time)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

// Screen 16
export default function ChannelFeedScreen({ navigation, route }) {
  const { colors } = useSettings();
  const { getChat, sendMessage, markRead, toggleMuted } = useChats();
  const insets = useSafeAreaInsets();
  const chat = getChat(route.params.chatId);
  const openInfo = () => navigation.navigate('ChannelInfo', { chatId: chat.id });
  const data = [...chat.messages].reverse();

  useEffect(() => {
    if (chat.unread > 0) markRead(chat.id);
  }, [chat.id, chat.unread]);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <Header title={chat.name} subtitle={plural(chat.subscribers, 'subscriber')} onPressTitle={openInfo}
        right={<HeaderAvatar onPress={openInfo}><Avatar id={chat.id} name={chat.name} color={chat.color} size={36} /></HeaderAvatar>} />
      <ChatWallpaper style={{ flex: 1 }}>
        {data.length === 0 ? (
          <View style={{ flex: 1, justifyContent: 'center' }}><DatePill label={`Channel “${chat.name}” created`} /></View>
        ) : (
          <FlatList inverted data={data} keyExtractor={(p) => p.id} contentContainerStyle={{ paddingVertical: 8 }}
            renderItem={({ item, index }) => {
              const older = data[index + 1];
              const startsDay = !older || formatDay(older.time) !== formatDay(item.time);
              return (
                <View>
                  {startsDay ? <DatePill label={formatDay(item.time)} /> : null}
                  <Post post={item} chat={chat}
                    onPressImage={() => navigation.navigate('MediaViewer', { chatId: chat.id, index: chat.media.findIndex((p) => p.id === item.mediaId) })} />
                </View>
              );
            }} />
        )}
      </ChatWallpaper>
      {/* Only the owner can publish. Subscribers can mute the channel. */}
      {chat.isOwner ? (
        <Composer placeholder="Broadcast" onSend={(text) => sendMessage(chat.id, text)} />
      ) : (
        <Pressable onPress={() => toggleMuted(chat.id)} accessibilityRole="button" accessibilityLabel={chat.muted ? 'Unmute' : 'Mute'}
          style={{ backgroundColor: colors.header, paddingBottom: insets.bottom, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border }}>
          <Text style={{ textAlign: 'center', fontSize: 17, color: colors.accent, paddingVertical: 14 }}>{chat.muted ? 'Unmute' : 'Mute'}</Text>
        </Pressable>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  post: { marginHorizontal: 8, marginBottom: 8, marginRight: 34, borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 1px rgba(0,0,0,0.10)' },
  image: { width: '100%', height: 250 },
  footer: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10, alignItems: 'center' },
  reaction: { borderRadius: 15, height: 30, paddingHorizontal: 10, justifyContent: 'center' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginLeft: 'auto' },
});
