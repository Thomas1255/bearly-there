export const colors = {
  canvas: '#F9EFE5',
  paper: '#FFF9F1',
  ink: '#332333',
  secondaryText: '#5E4B5F',
  action: '#572643',
  divider: '#E5D6C9',
  plumWash: '#F0E1E8',
  rain: '#A6BECF',
  amber: '#DB9D49',
} as const;

export const spacing = {
  tight: 4,
  small: 8,
  control: 12,
  medium: 16,
  page: 24,
  section: 32,
} as const;

export const typography = {
  title: { fontSize: 32, lineHeight: 38, fontWeight: '600' },
  heading: { fontSize: 26, lineHeight: 32, fontWeight: '600' },
  body: { fontSize: 17, lineHeight: 25 },
  label: { fontSize: 14, lineHeight: 20 },
} as const;

export const controls = {
  minTarget: 48,
  radius: 12,
} as const;
