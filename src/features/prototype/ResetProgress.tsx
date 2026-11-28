import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '../../components/ActionLink';
import { colors, spacing, typography } from '../../theme/honey';
import { usePrototype } from './PrototypeProvider';

export function ResetProgress() {
  const { resetProgress, saving } = usePrototype();
  const [failed, setFailed] = useState(false);

  async function erase() {
    setFailed(false);
    if (!await resetProgress()) setFailed(true);
  }

  function confirm() {
    Alert.alert(
      'Erase your saved progress?',
      'This permanently deletes your challenge history, reflections, honey, and preferences on this device.',
      [
        { text: 'Keep progress', style: 'cancel' },
        { text: 'Erase progress', style: 'destructive', onPress: () => void erase() },
      ],
      { cancelable: true },
    );
  }

  return (
    <View style={styles.actions}>
      <ActionButton label="Reset progress" variant="outline" disabled={saving} onPress={confirm} />
      {failed ? (
        <Text style={styles.notice} accessibilityRole="alert" accessibilityLiveRegion="polite">
          Progress couldn’t be erased. Try again.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { gap: spacing.small },
  notice: { ...typography.label, color: colors.action },
});
