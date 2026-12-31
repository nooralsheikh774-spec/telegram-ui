import { SectionList, View } from 'react-native';
import Header, { IconButton } from '../components/Header';
import { ContactRow, ListLabel, Separator } from '../components/Rows';
import { useSettings } from '../context/SettingsContext';
import { contacts, privateChatId } from '../data/sampleData';

// Alphabetical order, one section per first letter.
const sections = [...contacts]
  .sort((a, b) => a.name.localeCompare(b.name))
  .reduce((list, contact) => {
    const letter = contact.name[0];
    const last = list[list.length - 1];
    if (last?.title === letter) last.data.push(contact);
    else list.push({ title: letter, data: [contact] });
    return list;
  }, []);

// Screen 6
export default function ContactsScreen({ navigation }) {
  const { colors } = useSettings();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="Contacts" left={null}
        right={<IconButton icon="search" label="Search" size={23} onPress={() => navigation.navigate('GlobalSearch')} />} />
      <SectionList sections={sections} keyExtractor={(c) => c.id}
        renderSectionHeader={({ section }) => <ListLabel>{section.title}</ListLabel>}
        ItemSeparatorComponent={() => <Separator inset={70} />}
        renderItem={({ item }) => (
          <ContactRow contact={item} onPress={() => navigation.navigate('PrivateChat', { chatId: privateChatId(item.id) })} />
        )} />
    </View>
  );
}
