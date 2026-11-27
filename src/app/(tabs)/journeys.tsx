import { useState } from 'react';

import { ActionButton } from '../../components/ActionLink';
import { BodyText, Screen } from '../../components/Screen';
import { journeys, type Journey } from '../../features/prototype/fixtures';
import { JourneyChoices, SaveNotice } from '../../features/prototype/PreferenceFields';
import { usePrototype } from '../../features/prototype/PrototypeProvider';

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
    <Screen title="Three ways to begin" description="Choose a journey for your next suggestion.">
      <JourneyChoices selected={selected} onSelect={setSelection} disabled={saving} />
      <BodyText tone="label">Current journey · {journeys[currentJourney].name}</BodyText>
      <SaveNotice />
      {selected !== currentJourney ? (
        <ActionButton label="Choose this journey" onPress={() => void chooseJourney()} disabled={saving} />
      ) : null}
    </Screen>
  );
}
