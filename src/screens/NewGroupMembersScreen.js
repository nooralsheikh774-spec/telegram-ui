import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header, { TextButton } from '../components/Header';
import { ContactRow, Separator } from '../components/Rows';
import SearchField from '../components/SearchField';
import { useSettings } from '../context/SettingsContext';
import { contacts, getContact } from '../data/sampleData';

// Screen 14
export default function NewGroupMembersScreen({ navigation }) {
  const { colors } = useSettings();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState([]);
  const visible = contacts.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));

  const toggle = (id) =>
    setSelected((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header title="New Group" subtitle={`${selected.length} of ${contacts.length} selected`}
        right={<TextButton label="Next" disabled={selected.length === 0} onPress={() => navigation.navigate('NewGroupDetails', { memberIds: selected })} />}>
        <SearchField value={query} onChangeText={setQuery} placeholder="Search contacts" />
        {selected.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.chips}>
            {selected.map((id) => (
              <Pressable key={id} onPress={() => toggle(id)} accessibilityLabel={`Remove ${getContact(id).name}`} style={[styles.chip, { backgroundColor: colors.accent }]}>
                <Text style={{ color: '#fff', fontSize: 15 }}>{getContact(id).name.split(' ')[0]}  ×</Text>
              </Pressable>
            ))}
          </ScrollView>
        ) : null}
      </Header>
      <FlatList data={visible} extraData={selected} keyExtractor={(c) => c.id} keyboardShouldPersistTaps="handled"
        ItemSeparatorComponent={() => <Separator inset={108} />}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 60, fontSize: 17, color: colors.secondary }}>No contacts found</Text>}
        renderItem={({ item }) => {
          const isSelected = selected.includes(item.id);
          return (
            <ContactRow contact={item} onPress={() => toggle(item.id)}
              left={<Ionicons name={isSelected ? 'checkmark-circle' : 'ellipse-outline'} size={26} style={{ marginRight: 12 }}
                color={isSelected ? colors.accent : colors.badgeMuted} accessibilityLabel={isSelected ? 'Selected' : 'Not selected'} />} />
          );
        }} />
    </View>
  );
}

const styles = StyleSheet.create({
  chips: { paddingHorizontal: 12, paddingBottom: 9, gap: 7 },
  chip: { borderRadius: 15, height: 30, paddingHorizontal: 12, justifyContent: 'center' },
});
