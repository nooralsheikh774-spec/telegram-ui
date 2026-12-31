// All people, conversations and pictures in this file are fictional.
export const DEMO_CODE = '12345';

export const initialUser = {
  id: 'me',
  name: 'Sami Demo',
  username: '@sami_demo',
  phone: '+970 590000142',
  bio: 'Building a chat app, one screen at a time',
  color: '#5CA6E0',
};

const images = {
  sunset: require('../../assets/media/sunset.jpg'),
  mountains: require('../../assets/media/mountains.jpg'),
  valley: require('../../assets/media/valley.jpg'),
  night: require('../../assets/media/night.jpg'),
  sea: require('../../assets/media/sea.jpg'),
  city: require('../../assets/media/city.jpg'),
  coffee: require('../../assets/media/coffee.jpg'),
  desk: require('../../assets/media/desk.jpg'),
};

export const contacts = [
  { id: 'adam', name: 'Adam Fields', username: '@adam_fields', phone: '+970 590000101', status: 'last seen recently', color: '#E17076' },
  { id: 'dana', name: 'Dana Waters', username: '@dana_waters', phone: '+970 590000102', status: 'online', color: '#7BC862' },
  { id: 'elias', name: 'Elias Stone', username: '@elias_stone', phone: '+970 590000103', status: 'last seen 5 minutes ago', color: '#65AADD' },
  { id: 'hana', name: 'Hana Brook', username: '@hana_brook', phone: '+970 590000104', status: 'last seen yesterday at 21:40', color: '#A695E7' },
  { id: 'karim', name: 'Karim Wells', username: '@karim_wells', phone: '+970 590000105', status: 'online', color: '#EE7AAE' },
  { id: 'lina', name: 'Lina Harbor', username: '@lina_harbor', phone: '+970 590000106', status: 'last seen 2 hours ago', color: '#6EC9CB' },
  { id: 'maya', name: 'Maya Frost', username: '@maya_frost', phone: '+970 590000107', status: 'online', color: '#FAA774' },
  { id: 'omar', name: 'Omar Vale', username: '@omar_vale', phone: '+970 590000108', status: 'last seen within a week', color: '#65AADD' },
  { id: 'rami', name: 'Rami Cliff', username: '@rami_cliff', phone: '+970 590000109', status: 'last seen recently', color: '#7BC862' },
  { id: 'yara', name: 'Yara Meadow', username: '@yara_meadow', phone: '+970 590000110', status: 'last seen 1 hour ago', color: '#E17076' },
];

export const getContact = (id) => contacts.find((c) => c.id === id);
export const privateChatId = (contactId) => `private_${contactId}`;

// Dates are relative to "now" so the demo always looks recent.
const MIN = 60 * 1000;
const DAY = 24 * 60 * MIN;
const now = Date.now();
const ago = (minutes) => now - minutes * MIN;
const daysAgo = (days, minutes = 0) => now - days * DAY - minutes * MIN;

const m = (id, from, text, time, extra = {}) => ({ id, from, text, time, read: true, ...extra });
const pic = (id, image, from, time, caption = '') => ({ id, image: images[image], from, time, caption });

// `media` is the gallery of a chat. A message with `mediaId` shows that gallery item.
const conversations = {
  maya: {
    pinned: true,
    messages: [
      m('1', 'maya', 'Good morning! Did you finish the design review?', daysAgo(1, 60)),
      m('2', 'me', 'Almost. The profile screen still needs spacing fixes', daysAgo(1, 55)),
      m('3', 'maya', '', daysAgo(1, 50), { mediaId: 'maya_p1' }),
      m('4', 'me', 'Wow, where is this?', daysAgo(1, 48)),
      m('5', 'maya', 'The hill behind our house. We should all go next week', daysAgo(1, 45)),
      m('6', 'me', 'I am in 👍', ago(42)),
      m('7', 'maya', 'Great! I will bring coffee', ago(18)),
      m('8', 'me', 'See you on Friday then', ago(12)),
    ],
    media: [
      pic('maya_p1', 'sunset', 'maya', daysAgo(1, 50), 'Tonight from the hill'),
      pic('maya_p2', 'coffee', 'maya', daysAgo(3), 'Coffee break'),
      pic('maya_p3', 'valley', 'me', daysAgo(5), 'Picnic spot?'),
      pic('maya_p4', 'sea', 'maya', daysAgo(9)),
      pic('maya_p5', 'night', 'me', daysAgo(12), 'Full moon'),
    ],
    files: [
      { id: 'f1', name: 'Design review.pdf', size: '2.4 MB', time: daysAgo(1) },
      { id: 'f2', name: 'Icons pack.zip', size: '8.1 MB', time: daysAgo(6) },
      { id: 'f3', name: 'Trip budget.xlsx', size: '64 KB', time: daysAgo(10) },
    ],
    links: [
      { id: 'l1', title: 'React Native documentation', url: 'reactnative.dev/docs', text: 'Learn the basics of components, props and state.' },
      { id: 'l2', title: 'Weekend hiking trails', url: 'example.com/trails', text: 'Ten easy routes with a view.' },
    ],
  },
  dana: {
    unread: 3,
    messages: [
      m('1', 'me', 'Is the lecture still at ten?', ago(95)),
      m('2', 'dana', 'Yes, room 204', ago(35)),
      m('3', 'dana', 'Bring your laptop', ago(34)),
      m('4', 'dana', 'And the charger, there is one socket only 😅', ago(33)),
    ],
    media: [
      pic('dana_p1', 'desk', 'dana', daysAgo(2), 'My study corner'),
      pic('dana_p2', 'city', 'me', daysAgo(4), 'View from the library'),
      pic('dana_p3', 'mountains', 'dana', daysAgo(8)),
    ],
    files: [{ id: 'f1', name: 'Lecture 7.pdf', size: '1.8 MB', time: daysAgo(2) }],
    links: [{ id: 'l1', title: 'Expo documentation', url: 'docs.expo.dev', text: 'Create apps that run on Android, iOS and web.' }],
  },
  elias: {
    muted: true,
    messages: [
      m('1', 'elias', 'Did you watch the match?', daysAgo(1, 200)),
      m('2', 'me', 'Only the second half', daysAgo(1, 190)),
      m('3', 'elias', 'You missed the best goal of the season', daysAgo(1, 185)),
    ],
    media: [pic('elias_p1', 'city', 'elias', daysAgo(3), 'Downtown'), pic('elias_p2', 'night', 'elias', daysAgo(7))],
    files: [{ id: 'f1', name: 'Schedule.pdf', size: '310 KB', time: daysAgo(4) }],
    links: [{ id: 'l1', title: 'Season calendar', url: 'example.com/calendar', text: 'All fixtures in one place.' }],
  },
  lina: {
    messages: [
      m('1', 'lina', 'Can you send me the project notes?', daysAgo(2, 30)),
      m('2', 'me', 'Sure, I will upload them tonight', daysAgo(2, 20), { read: false }),
    ],
    media: [pic('lina_p1', 'sea', 'lina', daysAgo(4), 'Summer!'), pic('lina_p2', 'valley', 'lina', daysAgo(6))],
    files: [{ id: 'f1', name: 'Project notes.docx', size: '92 KB', time: daysAgo(2) }],
    links: [{ id: 'l1', title: 'Note taking tips', url: 'example.com/notes', text: 'Write less, remember more.' }],
  },
};

// Every contact owns one private chat. Chats without messages stay hidden in the chat list.
const privateChats = contacts.map((c) => ({
  id: privateChatId(c.id),
  type: 'private',
  contactId: c.id,
  name: c.name,
  color: c.color,
  createdAt: 0,
  pinned: false,
  muted: false,
  unread: 0,
  messages: [],
  media: [],
  files: [],
  links: [],
  ...conversations[c.id],
}));

const groups = [
  {
    id: 'group_project',
    type: 'group',
    name: 'Mobile Project Team',
    color: '#FAA774',
    description: 'Planning, questions and progress for the mobile course project.',
    adminId: 'karim',
    memberIds: ['me', 'karim', 'dana', 'yara', 'omar', 'maya'],
    createdAt: 0,
    pinned: false,
    muted: false,
    unread: 2,
    messages: [
      m('1', 'karim', 'Welcome everyone! Let us use this group for the project', daysAgo(2, 100)),
      m('2', 'yara', 'I can work on the search screen', daysAgo(2, 90)),
      m('3', 'me', 'I will take the chat bubbles', daysAgo(2, 85)),
      m('4', 'omar', '', daysAgo(1, 120), { mediaId: 'project_p1' }),
      m('5', 'karim', 'Looks clean. Keep the same colors on every screen', daysAgo(1, 110)),
      m('6', 'me', 'Navigation is connected now', ago(80)),
      m('7', 'yara', 'Search works too, it filters while typing', ago(50)),
      m('8', 'dana', 'Shall we record the video on Sunday?', ago(25)),
    ],
    media: [
      pic('project_p1', 'desk', 'omar', daysAgo(1, 120), 'First draft on my screen'),
      pic('project_p2', 'coffee', 'dana', daysAgo(3), 'Fuel for the team'),
      pic('project_p3', 'mountains', 'yara', daysAgo(6), 'Wallpaper idea'),
      pic('project_p4', 'city', 'karim', daysAgo(7)),
    ],
    files: [
      { id: 'f1', name: 'Requirements.pdf', size: '420 KB', time: daysAgo(2) },
      { id: 'f2', name: 'Screens list.xlsx', size: '38 KB', time: daysAgo(3) },
    ],
    links: [{ id: 'l1', title: 'React Navigation', url: 'reactnavigation.org', text: 'Routing and navigation for React Native apps.' }],
  },
];

const channels = [
  {
    id: 'channel_daily',
    type: 'channel',
    name: 'Daily Code Tips',
    color: '#A695E7',
    description: 'One short programming tip every day. Fictional channel for a course project.',
    link: 't.me/daily_code_tips_demo',
    subscribers: 12480,
    isOwner: false,
    createdAt: 0,
    pinned: false,
    muted: true,
    unread: 1,
    messages: [
      m('1', 'channel', 'Tip 41: Keep components small. If a component does two jobs, split it into two components and give each one a clear name.', daysAgo(1, 300), {
        views: 9320, reactions: [{ emoji: '👍', count: 214 }, { emoji: '❤️', count: 87 }, { emoji: '🔥', count: 45 }],
      }),
      m('2', 'channel', 'A tidy desk helps you focus. How does your workspace look today?', ago(150), {
        mediaId: 'daily_p1', views: 4105, reactions: [{ emoji: '👍', count: 132 }, { emoji: '😍', count: 61 }, { emoji: '👏', count: 18 }],
      }),
    ],
    media: [pic('daily_p1', 'desk', 'channel', ago(150), 'Workspace of the day')],
    files: [],
    links: [],
  },
];

export const initialChats = [...privateChats, ...groups, ...channels];
