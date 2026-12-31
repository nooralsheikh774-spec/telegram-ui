import { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Avatar from '../components/Avatar';
import Header, { TextButton } from '../components/Header';
import { ContactRow, Section } from '../components/Rows';
import { plural } from '../components/format';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';
import { getContact } from '../data/sampleData';
import { resetToChat } from '../navigation/openChat';

// Screen 15
export default function NewGroupDetailsScreen({ navigation, route }) {
  const { colors } = useSettings();
  const { createGroup } = useChats();
  const [name, setName] = useState('');
  const { memberIds } = route.params;

  const create = () => {
    const id = createGroup(name.trim(), memberIds);
    resetToChat(navigation, { type: 'group', id });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <Header title="New Group" right={<TextButton label="Create" disabled={!name.trim()} onPress={create} />} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: 20 }}>
        <Section>
          <View style={styles.row}>
            <Avatar icon="camera" color={colors.accent} size={64} />
            <TextInput value={name} onChangeText={setName} placeholder="Group Name" placeholderTextColor={colors.secondary}
              maxLength={40} autoFocus accessibilityLabel="Group name" style={[styles.input, { color: colors.text }]} />
          </View>
        </Section>
        <Section title={plural(memberIds.length, 'selected member')} separatorInset={70}>
          {memberIds.map((id) => <ContactRow key={id} contact={getContact(id)} />)}
        </Section>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  input: { flex: 1, minWidth: 0, fontSize: 20, marginLeft: 14, height: 48, outlineStyle: 'none' },
});
