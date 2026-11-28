export const colors = {
  canvas: '#FBF2E5',
  paper: '#FFFAF1',
  ink: '#351A10',
  secondaryText: '#715443',
  action: '#6D3B16',
  divider: '#EBD8C3',
  honeyWash: '#FFF0CB',
  amber: '#FFC525',
  honeyLight: '#FFD951',
  honeyEdge: '#D98B02',
  peach: '#FBE4D2',
  blue: '#E5EDF6',
  meadow: '#EAF0D4',
} as const;

export const spacing = {
  tight: 4,
  small: 8,
  control: 12,
  medium: 16,
  page: 20,
  section: 32,
} as const;

export const typography = {
  title: { fontSize: 32, lineHeight: 38, fontWeight: '800' },
  heading: { fontSize: 24, lineHeight: 29, fontWeight: '800' },
  body: { fontSize: 16, lineHeight: 22 },
  label: { fontSize: 14, lineHeight: 19 },
} as const;

export const controls = {
  minTarget: 48,
  radius: 22,
} as const;

export const card = {
  backgroundColor: colors.paper,
  borderColor: colors.divider,
  borderRadius: controls.radius,
  borderWidth: 1,
  borderBottomWidth: 3,
} as const;
