const pad = (n) => String(n).padStart(2, '0');
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY = 24 * 60 * 60 * 1000;
const startOfDay = (t) => new Date(t).setHours(0, 0, 0, 0);
const dayDifference = (t) => Math.round((startOfDay(Date.now()) - startOfDay(t)) / DAY);

export const formatTime = (t) => `${pad(new Date(t).getHours())}:${pad(new Date(t).getMinutes())}`;

export const formatDay = (t) => {
  const diff = dayDifference(t);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return `${months[new Date(t).getMonth()]} ${new Date(t).getDate()}`;
};

// Chat list: time for today, weekday for this week, date for older messages.
export const formatListTime = (t) => {
  const diff = dayDifference(t);
  if (diff === 0) return formatTime(t);
  if (diff < 7) return days[new Date(t).getDay()];
  return `${months[new Date(t).getMonth()].slice(0, 3)} ${new Date(t).getDate()}`;
};

export const formatCount = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace('.0', '')}K` : String(n));
export const plural = (n, word) => `${n.toLocaleString('en-US')} ${word}${n === 1 ? '' : 's'}`;
