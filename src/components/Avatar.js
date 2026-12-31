import { Image, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getPhoto } from '../data/photos';

const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((w) => Array.from(w)[0]).join('').toUpperCase();

// Round profile picture. Shows the photo that belongs to `id`. Without a photo it shows
// the initials on a colored circle, or an icon when `icon` is given.
export default function Avatar({ id, name = '', color = '#65AADD', size = 50, icon, online, ringColor }) {
  const photo = getPhoto(id);
  return (
    <View style={{ width: size, height: size, flexShrink: 0 }}>
      <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }]}>
        {photo ? (
          <Image source={photo} style={{ width: size, height: size, borderRadius: size / 2 }} accessibilityLabel={`Photo of ${name}`} />
        ) : icon ? (
          <MaterialCommunityIcons name={icon} size={size * 0.5} color="#fff" />
        ) : (
          <Text style={[styles.text, { fontSize: size * 0.38 }]}>{initials(name)}</Text>
        )}
      </View>
      {online ? <View style={[styles.online, { borderColor: ringColor || '#fff' }]} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', fontWeight: '500' },
  online: { position: 'absolute', right: 0, bottom: 1, width: 14, height: 14, borderRadius: 7, borderWidth: 2, backgroundColor: '#4DCD5E' },
});
