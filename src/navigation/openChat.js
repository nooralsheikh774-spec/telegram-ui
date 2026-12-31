const screens = { private: 'PrivateChat', group: 'GroupChat', channel: 'ChannelFeed' };

// Opens the right conversation screen for any chat type.
export const openChat = (navigation, chat) => navigation.navigate(screens[chat.type], { chatId: chat.id });

// Used after sign-in or after creating a chat, so "back" leads to the main tabs and not to the form.
export const resetToChat = (navigation, chat) =>
  navigation.reset({
    index: 1,
    routes: [{ name: 'Main' }, { name: screens[chat.type], params: { chatId: chat.id } }],
  });
