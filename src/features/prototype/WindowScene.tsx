import { Image, StyleSheet, View } from 'react-native';

import windowSeat from '../../../assets/window-seat.png';
import { colors, controls } from '../../theme/window-seat';

export function WindowScene() {
  return (
    <View style={styles.frame}>
      <Image
        style={styles.illustration}
        source={windowSeat}
        resizeMode="cover"
        alt="A blue bear wearing a rust scarf sits beside a rainy window."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: colors.rain,
    borderRadius: controls.radius,
    overflow: 'hidden',
  },
  illustration: {
    width: '100%',
    aspectRatio: 1.94,
  },
});
