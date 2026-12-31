import { createContext, useContext, useMemo, useState } from 'react';

// iOS style palettes. Each accent changes the buttons, the outgoing bubble and the wallpaper.
export const accents = [
  { id: 'blue', name: 'Blue', accent: '#007AFF', darkAccent: '#3E9BFF', bubble: '#E1FFC7', tick: '#2DA52A', darkBubble: '#2B5C8A', wallpaper: '#C9DCE8' },
  { id: 'green', name: 'Green', accent: '#2E9E4F', darkAccent: '#4CC46F', bubble: '#D8F5D0', tick: '#2E9E4F', darkBubble: '#2A6140', wallpaper: '#CFE3CC' },
  { id: 'purple', name: 'Purple', accent: '#7D56C9', darkAccent: '#A98BEB', bubble: '#E9DEFC', tick: '#7D56C9', darkBubble: '#574287', wallpaper: '#D8D1E8' },
  { id: 'orange', name: 'Orange', accent: '#D9730D', darkAccent: '#F59A3C', bubble: '#FFE6CC', tick: '#D9730D', darkBubble: '#7D4A22', wallpaper: '#EBDDCB' },
  { id: 'pink', name: 'Pink', accent: '#D6417F', darkAccent: '#F272A5', bubble: '#FFDDEA', tick: '#D6417F', darkBubble: '#80385A', wallpaper: '#EBD3DE' },
  { id: 'red', name: 'Red', accent: '#D32F2F', darkAccent: '#FF6B66', bubble: '#FFD1CC', tick: '#D32F2F', darkBubble: '#7F3535', wallpaper: '#EBD3D1' }, 
];

const lightColors = {
  background: '#FFFFFF', section: '#EFEFF4', header: '#F7F7F7', field: '#E9E9EB', text: '#000000', secondary: '#77777C',
  border: '#C8C7CC', bubbleIn: '#FFFFFF', badgeMuted: '#B6B6BB', pinnedRow: '#F5F5F7',
};
const darkColors = {
  background: '#1C1C1E', section: '#000000', header: '#1C1C1E', field: '#2C2C2E', text: '#FFFFFF', secondary: '#98989F',
  border: '#38383A', bubbleIn: '#262628', badgeMuted: '#5A5A5F', pinnedRow: '#262628',
};

export const MIN_TEXT = 12;
export const MAX_TEXT = 24;

function buildColors(mode, a) {
  const dark = mode === 'dark';
  return {
    ...(dark ? darkColors : lightColors),
    dark,
    accent: dark ? a.darkAccent : a.accent,
    bubbleOut: dark ? a.darkBubble : a.bubble,
    bubbleOutMeta: dark ? '#C9D6E2' : '#5C7A52',
    tick: dark ? '#A9D6FF' : a.tick,
    wallpaper: dark ? '#0A0F14' : a.wallpaper,
  };
}

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [mode, setMode] = useState('light');
  const [accentId, setAccentId] = useState('blue');
  const [textSize, setTextSize] = useState(16);

  const value = useMemo(() => {
    const accent = accents.find((a) => a.id === accentId);
    return { mode, setMode, accentId, setAccentId, textSize, setTextSize, colors: buildColors(mode, accent) };
  }, [mode, accentId, textSize]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => useContext(SettingsContext);
