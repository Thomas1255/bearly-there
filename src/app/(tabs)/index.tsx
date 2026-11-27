import { useNavigation, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ActionButton, ActionLink } from '../../components/ActionLink';
import { BodyText, Heading, Screen } from '../../components/Screen';
import { challengeById, challengeDuration, journeys, suggestChallenge } from '../../features/prototype/fixtures';
import { MemoryTile } from '../../features/prototype/MemoryTile';
import { SaveNotice } from '../../features/prototype/PreferenceFields';
import { checkInOn, isExperience, openStep, previousOpenStep } from '../../features/prototype/progress';
import { usePrototype } from '../../features/prototype/PrototypeProvider';
import { WindowScene } from '../../features/prototype/WindowScene';
import { colors, controls, spacing } from '../../theme/window-seat';

export default function TodayScreen() {
  const { progress, today, update, saving } = usePrototype();
  const router = useRouter();
  const navigation = useNavigation();
  if (!progress?.preferences) return null;

  const step = checkInOn(progress, today);
  const challengeId = step?.challengeId ?? suggestChallenge(progress.preferences);
  const challenge = challengeId ? challengeById(challengeId) : undefined;
  const previous = previousOpenStep(progress, today);

  async function viewStep() {
    if (await update((current) => openStep(current, today)) && navigation.isFocused()) {
      router.push({ pathname: '/challenge/[day]', params: { day: today } });
    }
  }

  return (
    <Screen title="Good to see you.">
      <WindowScene />
      {step?.status === 'skipped' ? (
        <BodyText>All good. Take the day at your pace.</BodyText>
      ) : isExperience(step) && challenge ? (
        <View style={styles.panel}>
          <View style={styles.savedStep}>
            {step.status === 'completed' ? <MemoryTile journey={challenge.journey} compact /> : null}
            <View style={styles.savedCopy}>
              <BodyText tone="label">{step.status === 'completed' ? 'Completed' : 'Attempt saved'}</BodyText>
              <Heading section>{challenge.title}</Heading>
            </View>
          </View>
          <ActionLink
            href={{ pathname: '/memory/[day]', params: { day: step.day } }}
            label={step.status === 'completed' ? 'View memory' : 'View attempt'}
            fullWidth
          />
        </View>
      ) : challenge ? (
        <View style={styles.panel}>
          <BodyText tone="label">{journeys[challenge.journey].name} · {challengeDuration(challenge)}</BodyText>
          <Heading section>{challenge.title}</Heading>
          <ActionButton
            label={step ? 'Return to your step' : 'View challenge'}
            onPress={() => void viewStep()}
            disabled={saving}
            fullWidth
          />
        </View>
      ) : null}
      <SaveNotice />
      {previous ? (
        <View style={styles.previous}>
          <Heading section>Finish a previous step</Heading>
          <BodyText tone="muted">{challengeById(previous.challengeId).title}</BodyText>
          <ActionLink href={{ pathname: '/challenge/[day]', params: { day: previous.day } }}
            label="Return to previous step" variant="outline" />
        </View>
      ) : null}
      <View style={styles.settings}>
        <ActionLink href="/settings" label="Settings" variant="quiet" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: controls.radius,
    padding: spacing.medium,
    gap: spacing.control,
  },
  savedStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.control,
  },
  savedCopy: {
    flex: 1,
    gap: spacing.tight,
  },
  previous: {
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.medium,
    gap: spacing.control,
  },
  settings: {
    alignItems: 'center',
  },
});
