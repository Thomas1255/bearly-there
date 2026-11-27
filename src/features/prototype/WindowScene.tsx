import { Image, StyleSheet, View } from 'react-native';

import windowSeat from '../../../assets/window-seat.png';
import { colors, controls } from '../../theme/window-seat';

export function WindowScene() {
  return (
    <View style={styles.frame} testID="window-seat-frame">
      <Image
        style={styles.illustration}
        source={windowSeat}
        resizeMode="contain"
        alt="A blue bear wearing a rust scarf sits beside a rainy window."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: colors.rain,
    borderRadius: controls.radius,
    overflow: 'hidden',
  },
  illustration: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
});
