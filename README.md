# Telegram UI Prototype (React Native)

A user interface prototype of 20 Telegram screens for a course project. The visual reference is **Telegram for iOS**.
All contacts, messages and pictures are fictional and stored locally. There is no backend.

## Demo verification code

```
12345
```

On the phone number screen, tap **Use a sample number**, then **Continue**, and enter the code above.

## Setup

1. Install [Node.js](https://nodejs.org) (LTS version).
2. Install **Expo Go** from the App Store or Google Play on your phone. This project uses Expo SDK 58.
3. In the project folder, run:

```bash
npm install
npx expo start
```

4. Scan the QR code with the iPhone Camera app, or inside Expo Go on Android. The phone and the computer must use the same Wi-Fi.

If the phone cannot connect, run `npx expo start --tunnel`. To preview in a browser, run `npm run web`.

## Screens

| No. | Screen | File in `src/screens` |
|---|---|---|
| 1 | Welcome | `WelcomeScreen.js` |
| 2 | Phone Number | `PhoneNumberScreen.js` |
| 3 | Verification Code | `VerificationCodeScreen.js` |
| 4 | Chat List | `ChatListScreen.js` |
| 5 | Global Search | `GlobalSearchScreen.js` |
| 6 | Contacts | `ContactsScreen.js` |
| 7 | New Message | `NewMessageScreen.js` |
| 8 | Private Chat | `PrivateChatScreen.js` |
| 9 | Contact Profile | `ContactProfileScreen.js` |
| 10 | Shared Media | `SharedMediaScreen.js` |
| 11 | Media Viewer | `MediaViewerScreen.js` |
| 12 | Group Chat | `GroupChatScreen.js` |
| 13 | Group Information | `GroupInfoScreen.js` |
| 14 | New Group: Select Members | `NewGroupMembersScreen.js` |
| 15 | New Group: Group Details | `NewGroupDetailsScreen.js` |
| 16 | Channel Feed | `ChannelFeedScreen.js` |
| 17 | Channel Information | `ChannelInfoScreen.js` |
| 18 | New Channel | `NewChannelScreen.js` |
| 19 | Settings | `SettingsScreen.js` |
| 20 | Chat Appearance | `ChatAppearanceScreen.js` |

## Project structure

```
App.js               providers and navigator
assets/              logo and sample images
src/data/            fictional contacts, chats and countries
src/context/         shared state: chats and appearance settings
src/navigation/      stack and tab navigation
src/components/      reusable parts (MessageBubble, Avatar, Header, ...)
src/screens/         the 20 screens
docs/                AI usage and Arabic study guide
```

New messages, groups and channels are kept in memory, so they reset when the app reloads.

## AI usage

This project was built with the help of Claude. See [docs/AI_USAGE.md](docs/AI_USAGE.md).
