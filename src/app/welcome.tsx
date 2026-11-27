import { useState } from 'react';

import { ActionButton } from '../components/ActionLink';
import { Screen } from '../components/Screen';
import { initialPace, type Journey, type Preferences } from '../features/prototype/fixtures';
import { JourneyChoices, PaceFields, SaveNotice } from '../features/prototype/PreferenceFields';
import { usePrototype } from '../features/prototype/PrototypeProvider';
import { WindowScene } from '../features/prototype/WindowScene';

export default function WelcomeScreen() {
  const [step, setStep] = useState<'journey' | 'pace'>('journey');
  const [journey, setJourney] = useState<Journey>('connect');
  const [pace, setPace] = useState<Pick<Preferences, 'minutes' | 'comfort'>>(initialPace);
  const { update, saving } = usePrototype();

  if (step === 'journey') {
    return (
      <Screen standalone lead={<WindowScene />} eyebrow="Bearly There" title="Choose a journey"
        description="A little braver. A little better. One day at a time.">
        <JourneyChoices selected={journey} onSelect={setJourney} />
        <ActionButton label="Continue" onPress={() => setStep('pace')} />
      </Screen>
    );
  }

  return (
    <Screen standalone title="What feels doable today?" description="You can change your pace anytime.">
      <PaceFields pace={pace} onChange={setPace} disabled={saving} />
      <SaveNotice />
      <ActionButton label="See my first challenge" disabled={saving}
        onPress={() => void update((current) => ({ ...current, preferences: { journey, ...pace } }))} />
      <ActionButton label="Back" variant="quiet" disabled={saving} onPress={() => setStep('journey')} />
    </Screen>
  );
}
