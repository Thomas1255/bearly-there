import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '../../components/Screen';
import { colors, spacing, typography } from '../../theme/window-seat';

const journeys = [
  { name: 'Connect', description: 'Practice talking with people.' },
  { name: 'Grow', description: 'Try an everyday skill.' },
  { name: 'Explore', description: 'Try something different.' },
];

export default function JourneysScreen() {
  return (
    <Screen title="Three ways to begin">
      {journeys.map((journey) => (
        <View key={journey.name} style={styles.journey}>
          <Text accessibilityRole="header" style={styles.name}>
            {journey.name}
          </Text>
          <Text style={styles.description}>{journey.description}</Text>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  journey: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
    paddingTop: spacing.medium,
    gap: spacing.tight,
  },
  name: {
    ...typography.heading,
    color: colors.ink,
  },
  description: {
    ...typography.body,
    color: colors.secondaryText,
  },
});
