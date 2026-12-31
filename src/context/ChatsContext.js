import { createContext, useContext, useMemo, useRef, useState } from 'react';
import { initialChats, initialUser } from '../data/sampleData';

const ChatsContext = createContext(null);
const palette = ['#E17076', '#7BC862', '#65AADD', '#A695E7', '#EE7AAE', '#6EC9CB', '#FAA774'];

export function ChatsProvider({ children }) {
  const [chats, setChats] = useState(initialChats);
  const [user, setUser] = useState(initialUser);
  const nextId = useRef(1000);

  const value = useMemo(() => {
    const newId = (prefix) => `${prefix}_${nextId.current++}`;

    // Changes one chat and leaves the others untouched.
    const updateChat = (chatId, change) =>
      setChats((all) => all.map((c) => (c.id === chatId ? { ...c, ...change(c) } : c)));

    const sendMessage = (chatId, text) => {
      const id = newId('msg');
      updateChat(chatId, (chat) => {
        const message = { id, from: 'me', text, time: Date.now(), read: false };
        if (chat.type === 'channel') {
          Object.assign(message, { from: 'channel', views: 1, reactions: [{ emoji: '👍', count: 0 }, { emoji: '❤️', count: 0 }] });
        }
        return { messages: [...chat.messages, message] };
      });
      // Simulate the other side reading the message: one tick becomes two.
      setTimeout(() => {
        updateChat(chatId, (chat) => ({
          messages: chat.messages.map((msg) => (msg.id === id ? { ...msg, read: true } : msg)),
        }));
      }, 1500);
    };

    const createChat = (type, fields) => {
      const id = newId(type);
      const chat = {
        id, type, color: palette[nextId.current % palette.length], createdAt: Date.now(),
        pinned: false, muted: false, unread: 0, messages: [], media: [], files: [], links: [], ...fields,
      };
      setChats((all) => [...all, chat]);
      return id;
    };

    return {
      chats,
      user,
      setPhone: (phone) => setUser((u) => ({ ...u, phone })),
      getChat: (chatId) => chats.find((c) => c.id === chatId),
      sendMessage,
      markRead: (chatId) => updateChat(chatId, () => ({ unread: 0 })),
      toggleMuted: (chatId) => updateChat(chatId, (c) => ({ muted: !c.muted })),
      toggleReaction: (chatId, messageId, emoji) =>
        updateChat(chatId, (chat) => ({
          messages: chat.messages.map((msg) =>
            msg.id !== messageId ? msg : {
              ...msg,
              reactions: msg.reactions.map((r) =>
                r.emoji !== emoji ? r : { ...r, mine: !r.mine, count: r.count + (r.mine ? -1 : 1) }),
            }),
        })),
      createGroup: (name, memberIds) =>
        createChat('group', { name, memberIds: ['me', ...memberIds], adminId: 'me', description: 'No description yet' }),
      createChannel: (name, description) => {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'my_channel';
        return createChat('channel', { name, description, link: `t.me/${slug}_demo`, subscribers: 1, isOwner: true });
      },
    };
  }, [chats, user]);

  return <ChatsContext.Provider value={value}>{children}</ChatsContext.Provider>;
}

export const useChats = () => useContext(ChatsContext);
