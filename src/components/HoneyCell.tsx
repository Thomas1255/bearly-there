import Svg, { Defs, G, LinearGradient, Path, Stop } from 'react-native-svg';

import { colors } from '../theme/honey';

const hex = 'M42,4 Q48,1 54,4 L84,21 Q90,24 90,31 V65 Q90,72 84,76 L54,93 Q48,96 42,93 L12,76 Q6,72 6,65 V31 Q6,24 12,21 Z';

export function HoneyCell({ size = 72, filled = false, symbol }: {
  size?: number;
  filled?: boolean;
  symbol?: 'check' | 'sprout';
}) {
  const gradient = filled ? 'honey-filled' : 'honey-empty';
  return (
    <Svg width={size} height={size} viewBox="0 0 96 96" accessible={false} importantForAccessibility="no">
      <Defs>
        <LinearGradient id={gradient} x1="0%" y1="0%" x2="80%" y2="100%">
          <Stop offset="0" stopColor={filled ? '#FFE374' : '#FFFAEE'} />
          <Stop offset="1" stopColor={filled ? '#FFB400' : '#F9E5C8'} />
        </LinearGradient>
      </Defs>
      <Path d={hex} fill={'url(#' + gradient + ')'} stroke={filled ? '#EFA416' : '#E9CAAA'} strokeWidth={4} />
      <Path d="M20 29 42 16" stroke={filled ? '#FFF7BD' : '#FFFDF7'} strokeWidth={6} strokeLinecap="round" />
      {symbol === 'check' ? (
        <Path d="m32 50 11 11 21-23" stroke={colors.ink} fill="none" strokeWidth={7}
          strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
      {symbol === 'sprout' ? (
        <Path d="M47 69V49m0 7c-13 0-21-10-21-20 14 0 21 8 21 20Zm0-4c0-13 9-20 22-21 0 12-10 21-22 21Z"
          stroke="#BD7F0A" fill={colors.amber} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
    </Svg>
  );
}

export function HiveLogo({ size = 48 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 106 98" accessible={false} importantForAccessibility="no">
      <G fill={colors.amber} stroke={colors.honeyEdge} strokeWidth={2.5} strokeLinejoin="round">
        <Path d="m53 4 21 12v24L53 52 32 40V16Z" />
        <Path d="m31 42 21 12v23L31 90 10 77V54Z" />
        <Path d="m75 42 21 12v23L75 90 54 77V54Z" />
      </G>
      <Path d="m39 19 13-7M17 57l13-7m31 7 13-7" stroke="#FFF3A9" strokeWidth={5}
        strokeLinecap="round" />
    </Svg>
  );
}
