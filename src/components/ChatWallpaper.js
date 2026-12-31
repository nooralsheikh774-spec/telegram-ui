import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';

const icons = ['cat', 'star-outline', 'music-note', 'leaf', 'coffee-outline', 'heart-outline', 'camera-outline', 'rocket-outline', 'flower-outline', 'umbrella-outline'];
const doodles = Array.from({ length: 91 }, (_, i) => ({
  icon: icons[(i * 7) % icons.length],
  left: `${(i % 7) * 15 + (Math.floor(i / 7) % 2) * 6}%`,
  top: Math.floor(i / 7) * 74 + ((i * 13) % 17),
  rotate: `${((i * 37) % 50) - 25}deg`,
}));

// Plain color with faint doodles, used behind conversations.
export default function ChatWallpaper({ children, style }) {
  const { colors } = useSettings();
  return (
    <View style={[{ backgroundColor: colors.wallpaper, overflow: 'hidden' }, style]}>
      <View style={[StyleSheet.absoluteFill, { opacity: colors.dark ? 0.06 : 0.09, pointerEvents: 'none' }]}>
        {doodles.map((d, i) => (
          <MaterialCommunityIcons key={i} name={d.icon} size={30} color={colors.dark ? '#fff' : '#24435A'}
            style={{ position: 'absolute', left: d.left, top: d.top, transform: [{ rotate: d.rotate }] }} />
        ))}
      </View>
      {children}
    </View>
  );
}
