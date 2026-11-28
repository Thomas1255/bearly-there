import { Image, StyleSheet, View } from 'react-native';

import connectBear from '../../../assets/bear-connect.png';
import exploreBear from '../../../assets/bear-explore.png';
import growBear from '../../../assets/bear-grow.png';
import hiveClearing from '../../../assets/hive-clearing.jpg';
import meadow from '../../../assets/hive-meadow.png';
import { colors, controls } from '../../theme/honey';
import type { Journey } from './fixtures';

export const bearPortraits = { connect: connectBear, grow: growBear, explore: exploreBear };
export const journeyColors: Record<Journey, string> = {
  connect: colors.peach,
  grow: colors.blue,
  explore: colors.meadow,
};

export function HiveClearing() {
  return (
    <View style={styles.frame} testID="hive-clearing-frame">
      <Image style={styles.illustration} source={hiveClearing} resizeMode="contain"
        alt="A smiling bear in a yellow scarf waves beside a woodland hive." />
    </View>
  );
}

export function Meadow({ background }: { background?: boolean }) {
  return <Image source={meadow} style={[styles.meadow, background ? styles.bottom : null]}
    resizeMode="contain" accessible={false} />;
}

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    aspectRatio: 2,
    backgroundColor: colors.meadow,
    borderRadius: controls.radius,
    overflow: 'hidden',
  },
  illustration: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  meadow: { width: '100%', aspectRatio: 3, height: undefined },
  bottom: { position: 'absolute', bottom: 0 },
});
