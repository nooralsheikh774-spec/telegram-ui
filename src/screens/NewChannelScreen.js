import { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Avatar from '../components/Avatar';
import Header from '../components/Header';
import { PrimaryButton, Section } from '../components/Rows';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';
import { resetToChat } from '../navigation/openChat';

// Screen 18
export default function NewChannelScreen({ navigation }) {
  const { colors } = useSettings();
  const { createChannel } = useChats();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const create = () => {
    const id = createChannel(name.trim(), description.trim());
    resetToChat(navigation, { type: 'channel', id });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <Header title="New Channel" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: 20 }}>
        <Section>
          <View style={styles.row}>
            <Avatar icon="camera" color={colors.accent} size={64} />
            <TextInput value={name} onChangeText={setName} placeholder="Channel Name" placeholderTextColor={colors.secondary}
              maxLength={40} autoFocus accessibilityLabel="Channel name" style={[styles.name, { color: colors.text }]} />
          </View>
        </Section>
        <Section footer="People will see this text on the channel information screen.">
          <TextInput value={description} onChangeText={setDescription} placeholder="Description" placeholderTextColor={colors.secondary}
            multiline maxLength={200} accessibilityLabel="Channel description" style={[styles.description, { color: colors.text }]} />
        </Section>
        <PrimaryButton label="Create Channel" disabled={!name.trim()} onPress={create} style={{ marginHorizontal: 16 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  name: { flex: 1, minWidth: 0, fontSize: 20, marginLeft: 14, height: 48, outlineStyle: 'none' },
  description: { fontSize: 17, minHeight: 84, padding: 16, textAlignVertical: 'top', outlineStyle: 'none' },
});
