import Constants from 'expo-constants';
import { useState } from 'react';

import { ActionButton } from '../components/ActionLink';
import { BodyText, Screen } from '../components/Screen';
import type { Preferences } from '../features/prototype/fixtures';
import { PaceFields, SaveNotice } from '../features/prototype/PreferenceFields';
import { usePrototype } from '../features/prototype/PrototypeProvider';

export default function SettingsScreen() {
  const { progress, update, saving } = usePrototype();
  const [draft, setDraft] = useState<Pick<Preferences, 'comfort' | 'minutes'> | null>(null);
  const version = Constants.expoConfig?.version;
  const preferences = progress?.preferences;
  if (!preferences) return null;

  async function savePace() {
    const saved = await update((current) => current.preferences && draft ? {
      ...current,
      preferences: { ...current.preferences, ...draft },
    } : current);
    if (saved) setDraft(null);
  }

  return (
    <Screen title="Challenge preferences" description="These choices apply to your next suggestion.">
      <PaceFields pace={draft ?? preferences} onChange={setDraft} disabled={saving} />
      <SaveNotice />
      {draft ? <ActionButton label="Save preferences" disabled={saving} onPress={() => void savePace()} /> : null}
      <BodyText tone="label">{version ? 'Bearly There ' + version + ' · Local preview' : 'Local preview'}</BodyText>
    </Screen>
  );
}
