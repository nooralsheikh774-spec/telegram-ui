export const countries = [
  { name: 'Algeria', code: '+213', flag: '🇩🇿', sample: '551234567' },
  { name: 'Canada', code: '+1', flag: '🇨🇦', sample: '6135550142' },
  { name: 'Egypt', code: '+20', flag: '🇪🇬', sample: '1005550142' },
  { name: 'France', code: '+33', flag: '🇫🇷', sample: '639980142' },
  { name: 'Germany', code: '+49', flag: '🇩🇪', sample: '15155550142' },
  { name: 'Jordan', code: '+962', flag: '🇯🇴', sample: '790000142' },
  { name: 'Lebanon', code: '+961', flag: '🇱🇧', sample: '71000142' },
  { name: 'Morocco', code: '+212', flag: '🇲🇦', sample: '650000142' },
  { name: 'Palestine', code: '+970', flag: '🇵🇸', sample: '590000142' },
  { name: 'Qatar', code: '+974', flag: '🇶🇦', sample: '33000142' },
  { name: 'Saudi Arabia', code: '+966', flag: '🇸🇦', sample: '500000142' },
  { name: 'Turkey', code: '+90', flag: '🇹🇷', sample: '5010000142' },
  { name: 'United Arab Emirates', code: '+971', flag: '🇦🇪', sample: '500000142' },
  { name: 'United Kingdom', code: '+44', flag: '🇬🇧', sample: '7700900142' },
];
export const defaultCountry = countries.find((c) => c.name === 'Palestine');
