import { useRef, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { BackButton, IconButton } from '../components/Header';
import { formatDay, formatTime } from '../components/format';
import { useChats } from '../context/ChatsContext';
import { getContact } from '../data/sampleData';

// Screen 11. A horizontal list with one image per page: swipe or use the arrows.
export default function MediaViewerScreen({ route }) {
  const { getChat, user } = useChats();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const list = useRef(null);
  const [index, setIndex] = useState(route.params.index);
  const [height, setHeight] = useState(0);
  const chat = getChat(route.params.chatId);
  const photo = chat.media[index];
  const sender = photo.from === 'me' ? user.name : photo.from === 'channel' ? chat.name : getContact(photo.from).name;

  const goTo = (i) => {
    if (i < 0 || i >= chat.media.length) return;
    list.current.scrollToIndex({ index: i, animated: true });
    setIndex(i);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={[styles.bar, { paddingTop: insets.top }]}>
        <View style={styles.side}><BackButton color="#fff" /></View>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text numberOfLines={1} style={styles.sender}>{sender}</Text>
          <Text style={styles.date}>{formatDay(photo.time)} at {formatTime(photo.time)}</Text>
        </View>
        <View style={styles.side} />
      </View>
      <FlatList ref={list} style={{ flex: 1 }} onLayout={(e) => setHeight(e.nativeEvent.layout.height)} data={chat.media} horizontal pagingEnabled showsHorizontalScrollIndicator={false}
        initialScrollIndex={route.params.index} getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        keyExtractor={(p) => p.id}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => <Image source={item.image} style={{ width, height }} resizeMode="contain" />} />
      <View style={{ paddingBottom: insets.bottom + 8 }}>
        {photo.caption ? <Text style={styles.caption}>{photo.caption}</Text> : null}
        <View style={styles.controls}>
          <IconButton icon="chevron-back" label="Previous photo" color={index > 0 ? '#fff' : '#555'} onPress={() => goTo(index - 1)} />
          <Text style={{ color: '#fff', fontSize: 16 }}>{index + 1} of {chat.media.length}</Text>
          <IconButton icon="chevron-forward" label="Next photo" color={index < chat.media.length - 1 ? '#fff' : '#555'} onPress={() => goTo(index + 1)} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  bar: { flexDirection: 'row', alignItems: 'center', minHeight: 48 },
  side: { width: 84, alignItems: 'flex-start' },
  sender: { color: '#fff', fontSize: 17, fontWeight: '600' },
  date: { color: '#B8B8BD', fontSize: 13 },
  caption: { color: '#fff', fontSize: 17, textAlign: 'center', paddingHorizontal: 20, paddingTop: 12 },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, height: 48 },
});
