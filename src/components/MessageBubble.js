import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import { formatTime } from './format';

/**
 * Reusable message bubble (private chat, group chat and the appearance preview).
 *
 * message     { text, time, read, from }
 * outgoing    true = my message: right side, accent color, read ticks
 * sender      { name, color } shown above the text in groups
 * media       { image, caption } shown above the text
 * isLast      last bubble of a series: gets the small "tail" corner
 */
export default function MessageBubble({ message, outgoing, sender, media, isLast = true, onPressMedia }) {
  const { colors, textSize } = useSettings();
  const text = message.text || media?.caption;
  const metaColor = outgoing ? colors.bubbleOutMeta : colors.secondary;

  const bubbleStyle = {
    backgroundColor: outgoing ? colors.bubbleOut : colors.bubbleIn,
    borderBottomRightRadius: outgoing && isLast ? 5 : 18,
    borderBottomLeftRadius: !outgoing && isLast ? 5 : 18,
  };

  return (
    <View style={[styles.row, { justifyContent: outgoing ? 'flex-end' : 'flex-start', marginBottom: isLast ? 6 : 2 }]}>
      <View style={[styles.bubble, bubbleStyle, media ? styles.withMedia : null]}>
        {sender ? <Text style={[styles.sender, { color: sender.color }]}>{sender.name}</Text> : null}
        {media ? (
          <Pressable onPress={onPressMedia} accessibilityRole="imagebutton" accessibilityLabel="Open photo">
            <Image source={media.image} style={styles.image} />
          </Pressable>
        ) : null}
        <View style={styles.content}>
          {text ? <Text style={{ color: colors.text, fontSize: textSize, lineHeight: textSize * 1.32, flexShrink: 1 }}>{text}</Text> : null}
          <View style={styles.meta}>
            <Text style={{ fontSize: 11, color: metaColor }}>{formatTime(message.time)}</Text>
            {outgoing ? (
              <MaterialCommunityIcons name={message.read ? 'check-all' : 'check'} size={16} color={colors.tick}
                accessibilityLabel={message.read ? 'Read' : 'Sent'} />
            ) : null}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', paddingHorizontal: 8, flexShrink: 1 },
  bubble: { maxWidth: '82%', borderRadius: 18, paddingHorizontal: 12, paddingTop: 6, paddingBottom: 6, boxShadow: '0 1px 1px rgba(0,0,0,0.10)' },
  withMedia: { width: 262, maxWidth: '100%' },
  sender: { fontSize: 14, fontWeight: '600', marginBottom: 2 },
  image: { width: '100%', height: 270, borderRadius: 12, marginVertical: 3 },
  // The time sits after a short text and wraps to its own line after a long one.
  content: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', columnGap: 10 },
  meta: { flexDirection: 'row', alignItems: 'center', columnGap: 3, marginLeft: 'auto' },
});
