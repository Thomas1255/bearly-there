import Svg, { Circle, Defs, G, LinearGradient, Path, Polygon, Stop } from 'react-native-svg';

import { colors } from '../../theme/window-seat';
import type { Journey } from './fixtures';

const face = '48,3 87,26 87,72 48,95 9,72 9,26';
const bevel = '48,13 78,31 78,67 48,85 18,67 18,31';

export function MemoryTile({ journey, compact = false }: { journey: Journey; compact?: boolean }) {
  const fill = journey === 'explore' ? colors.rain : colors.amber;
  return (
    <Svg viewBox="0 0 96 98" width={compact ? 64 : 116} height={compact ? 65 : 118}
      accessible={false} importantForAccessibility="no">
      <Defs>
        <LinearGradient id="cell-glass" x1="0%" y1="0%" x2="85%" y2="100%">
          <Stop offset="0" stopColor={colors.paper} />
          <Stop offset="0.4" stopColor={fill} />
          <Stop offset="1" stopColor={fill} />
        </LinearGradient>
      </Defs>
      <Polygon points={face} fill="url(#cell-glass)" stroke={colors.action} strokeWidth={3} />
      <Polygon points={bevel} fill="none" stroke={colors.paper} strokeWidth={1.5} />
      <G stroke={colors.ink} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {journey === 'connect' ? (
          <Path d="M32 40 Q32 35 38 35 H58 Q64 35 64 41 V52 Q64 58 58 58 H45 L37 64 V58 Q32 57 32 52 Z M40 46 H56" />
        ) : journey === 'grow' ? (
          <Path d="M48 66 V44 Q47 36 58 32 Q64 44 48 48 Q43 36 33 39 Q34 51 48 55" />
        ) : (
          <>
            <Circle cx={48} cy={49} r={18} />
            <Path d="M55 41 L51 53 L41 57 L45 45 Z" />
          </>
        )}
      </G>
    </Svg>
  );
}
