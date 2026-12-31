import { FlatList, View } from 'react-native';
import Header from '../components/Header';
import { ActionRow, ContactRow, ListLabel, Separator } from '../components/Rows';
import { useSettings } from '../context/SettingsContext';
import { contacts, privateChatId } from '../data/sampleData';
import { resetToChat } from '../navigation/openChat';

// Screen 7
export default function NewMessageScreen({ navigation }) {
  const { colors } = useSettings();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="New Message" />
      <FlatList data={contacts} keyExtractor={(c) => c.id}
        ListHeaderComponent={
          <View>
            <ActionRow icon="people-outline" label="New Group" color={colors.accent} onPress={() => navigation.navigate('NewGroupMembers')} />
            <Separator inset={60} />
            <ActionRow icon="megaphone-outline" label="New Channel" color={colors.accent} onPress={() => navigation.navigate('NewChannel')} />
            <ListLabel>Contacts</ListLabel>
          </View>
        }
        ItemSeparatorComponent={() => <Separator inset={70} />}
        renderItem={({ item }) => (
          <ContactRow contact={item} onPress={() => resetToChat(navigation, { type: 'private', id: privateChatId(item.id) })} />
        )} />
    </View>
  );
}
