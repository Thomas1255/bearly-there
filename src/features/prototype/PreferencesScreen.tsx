import Constants from 'expo-constants';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ActionButton, ActionLink } from '../../components/ActionLink';
import { BodyText, Heading, Screen } from '../../components/Screen';
import { card, spacing } from '../../theme/honey';
import { journeys, type Preferences } from './fixtures';
import { PaceFields, SaveNotice } from './PreferenceFields';
import { usePrototype } from './PrototypeProvider';
import { ResetProgress } from './ResetProgress';

export function PreferencesScreen({ topInset }: { topInset?: boolean }) {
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
    <Screen topInset={topInset} title={topInset ? 'You' : 'Challenge preferences'}>
      {topInset ? (
        <View style={styles.panel}>
          <Heading section>{journeys[preferences.journey].name}</Heading>
          <BodyText tone="muted">Current journey</BodyText>
          <BodyText>{progress.checkIns.filter(({ status }) => status === 'completed').length} steps completed</BodyText>
          <ActionLink href="/journeys" label="Change journey" variant="outline" />
        </View>
      ) : null}
      {topInset ? <Heading section>Challenge preferences</Heading> : null}
      <BodyText tone="muted">These choices apply to your next suggestion.</BodyText>
      <PaceFields pace={draft ?? preferences} onChange={setDraft} disabled={saving} />
      <SaveNotice />
      {draft ? <ActionButton label="Save preferences" disabled={saving} fullWidth onPress={() => void savePace()} /> : null}
      <View style={styles.panel}>
        <Heading section>On this device</Heading>
        <BodyText tone="muted">
          Your preferences, steps, honey, and reflections are stored on this device. Resetting progress takes you back to the welcome screen.
        </BodyText>
        <ResetProgress />
      </View>
      <BodyText tone="label">{version ? 'Bearly There ' + version + ' · Local preview' : 'Local preview'}</BodyText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  panel: { ...card, padding: spacing.medium, gap: spacing.small },
});
