import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useChats } from '../context/ChatsContext';
import { useSettings } from '../context/SettingsContext';
import WelcomeScreen from '../screens/WelcomeScreen';
import PhoneNumberScreen from '../screens/PhoneNumberScreen';
import VerificationCodeScreen from '../screens/VerificationCodeScreen';
import ChatListScreen from '../screens/ChatListScreen';
import GlobalSearchScreen from '../screens/GlobalSearchScreen';
import ContactsScreen from '../screens/ContactsScreen';
import NewMessageScreen from '../screens/NewMessageScreen';
import PrivateChatScreen from '../screens/PrivateChatScreen';
import ContactProfileScreen from '../screens/ContactProfileScreen';
import SharedMediaScreen from '../screens/SharedMediaScreen';
import MediaViewerScreen from '../screens/MediaViewerScreen';
import GroupChatScreen from '../screens/GroupChatScreen';
import GroupInfoScreen from '../screens/GroupInfoScreen';
import NewGroupMembersScreen from '../screens/NewGroupMembersScreen';
import NewGroupDetailsScreen from '../screens/NewGroupDetailsScreen';
import ChannelFeedScreen from '../screens/ChannelFeedScreen';
import ChannelInfoScreen from '../screens/ChannelInfoScreen';
import NewChannelScreen from '../screens/NewChannelScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ChatAppearanceScreen from '../screens/ChatAppearanceScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const tabIcons = { Contacts: 'person-circle', ChatList: 'chatbubbles', Settings: 'settings' };

// Bottom tabs, like Telegram on iPhone: Contacts, Chats and Settings.
function MainTabs() {
  const { colors } = useSettings();
  const { chats } = useChats();
  const unread = chats.reduce((sum, c) => sum + (c.muted ? 0 : c.unread), 0);

  return (
    <Tab.Navigator initialRouteName="ChatList" screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: colors.accent,
      tabBarInactiveTintColor: colors.secondary,
      tabBarStyle: { backgroundColor: colors.header, borderTopColor: colors.border },
      tabBarIcon: ({ color }) => <Ionicons name={tabIcons[route.name]} size={27} color={color} />,
    })}>
      <Tab.Screen name="Contacts" component={ContactsScreen} />
      <Tab.Screen name="ChatList" component={ChatListScreen}
        options={{ title: 'Chats', tabBarBadge: unread || undefined, tabBarBadgeStyle: { backgroundColor: '#FF3B30', color: '#fff' } }} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { colors } = useSettings();
  const theme = { ...DefaultTheme, dark: colors.dark, colors: { ...DefaultTheme.colors, background: colors.background } };

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
        {/* 1-3: sign in */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
        <Stack.Screen name="VerificationCode" component={VerificationCodeScreen} />
        {/* 4, 6 and 19: chat list, contacts and settings live in the tabs */}
        <Stack.Screen name="Main" component={MainTabs} />
        {/* 5 and 7: search and compose */}
        <Stack.Screen name="GlobalSearch" component={GlobalSearchScreen} options={{ animation: 'fade' }} />
        <Stack.Screen name="NewMessage" component={NewMessageScreen} />
        {/* 8-11: private conversation */}
        <Stack.Screen name="PrivateChat" component={PrivateChatScreen} />
        <Stack.Screen name="ContactProfile" component={ContactProfileScreen} />
        <Stack.Screen name="SharedMedia" component={SharedMediaScreen} />
        <Stack.Screen name="MediaViewer" component={MediaViewerScreen} options={{ animation: 'fade' }} />
        {/* 12-15: groups */}
        <Stack.Screen name="GroupChat" component={GroupChatScreen} />
        <Stack.Screen name="GroupInfo" component={GroupInfoScreen} />
        <Stack.Screen name="NewGroupMembers" component={NewGroupMembersScreen} />
        <Stack.Screen name="NewGroupDetails" component={NewGroupDetailsScreen} />
        {/* 16-18: channels */}
        <Stack.Screen name="ChannelFeed" component={ChannelFeedScreen} />
        <Stack.Screen name="ChannelInfo" component={ChannelInfoScreen} />
        <Stack.Screen name="NewChannel" component={NewChannelScreen} />
        {/* 20: appearance */}
        <Stack.Screen name="ChatAppearance" component={ChatAppearanceScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
