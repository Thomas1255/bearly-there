import Svg, { Path } from 'react-native-svg';

import { colors } from '../theme/honey';

const paths = {
  home: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z',
  route: 'M6 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 5h7a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h7',
  hive: 'm12 2 4 2.5v5L12 12 8 9.5v-5L12 2Zm-5 9 4 2.5v5L7 21l-4-2.5v-5L7 11Zm10 0 4 2.5v5L17 21l-4-2.5v-5l4-2.5Z',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-2c0-3 3-4 8-4s8 1 8 4v2',
  connect: 'M3 5h18v12H9l-4 4v-4H3V5Zm4 6h.1m5 0h.1m5 0h.1',
  grow: 'M12 21v-9m0 3C5 15 3 11 3 6c6 0 9 4 9 9Zm0-2c0-6 4-9 9-9 0 6-4 9-9 9Z',
  explore: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm4-14-2 6-6 2 2-6 6-2Z',
  honey: 'M7 4h10m-8 0v3C5 8 4 11 4 15s2 6 8 6 8-2 8-6-1-7-5-8V4M5 13c3-2 5 2 8 1s4-3 6-1',
  bars: 'M5 19v-4m7 4V9m7 10V5',
  check: 'm5 12 4 4L19 6',
  left: 'm15 6-6 6 6 6',
  next: 'M4 12h15m-6-6 6 6-6 6',
  easier: 'M4 10a8 8 0 0 1 14-4l2 2m0-5v5h-5M20 14A8 8 0 0 1 6 18l-2-2m0 5v-5h5',
} as const;

export type IconName = keyof typeof paths;

export function AppIcon({ name, color = colors.action, size = 22 }: {
  name: IconName;
  color?: string;
  size?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
      <Path d={paths[name]} stroke={color} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
