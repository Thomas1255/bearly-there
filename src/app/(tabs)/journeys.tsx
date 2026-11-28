import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ActionButton, ActionLink } from '../../components/ActionLink';
import { BodyText, Screen } from '../../components/Screen';
import { journeys, type Journey } from '../../features/prototype/fixtures';
import { JourneyChoices, SaveNotice } from '../../features/prototype/PreferenceFields';
import { usePrototype } from '../../features/prototype/PrototypeProvider';
import { spacing } from '../../theme/honey';

export default function JourneysScreen() {
  const { progress, update, saving } = usePrototype();
  const [selection, setSelection] = useState<Journey | null>(null);
  const currentJourney = progress?.preferences?.journey;
  if (!currentJourney) return null;
  const selected = selection ?? currentJourney;

  async function chooseJourney() {
    const saved = await update((current) => current.preferences ? {
      ...current,
      preferences: { ...current.preferences, journey: selected },
    } : current);
    if (saved) setSelection(null);
  }

  return (
    <Screen topInset title="Journeys" description="Pick a path to explore.">
      <JourneyChoices selected={selected} onSelect={setSelection} disabled={saving} />
      <BodyText tone="label">Current journey · {journeys[currentJourney].name}</BodyText>
      <SaveNotice />
      <View style={styles.actions}>
        <ActionLink href={{ pathname: '/journey/[id]', params: { id: selected } }}
          label={'View ' + journeys[selected].name + ' Journey'} icon="route" fullWidth
          variant={selected === currentJourney ? 'primary' : 'outline'} />
        {selected !== currentJourney ? (
          <ActionButton label="Choose this journey" fullWidth onPress={() => void chooseJourney()} disabled={saving} />
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { gap: spacing.control },
});
