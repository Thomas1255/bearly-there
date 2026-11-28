import { Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ActionButton, ActionLink } from '../../components/ActionLink';
import { BodyText, Heading, Screen } from '../../components/Screen';
import { challengeById, challengeDuration, journeys, type ChallengeId } from '../../features/prototype/fixtures';
import { SaveNotice } from '../../features/prototype/PreferenceFields';
import { alternateStep, checkInOn, chooseStep, closeStep, isExperience } from '../../features/prototype/progress';
import { usePrototype } from '../../features/prototype/PrototypeProvider';
import { StepResult } from '../../features/prototype/StepResult';
import { colors, controls, spacing } from '../../theme/honey';

export default function ChallengeScreen() {
  const { day, easier } = useLocalSearchParams<{ day: string; easier?: string }>();
  const { progress, today, update, saving } = usePrototype();
  const [manualPreview, setPreviewId] = useState<ChallengeId | null>();
  if (!progress) return null;

  const step = checkInOn(progress, day);
  if (!step) {
    return (
      <Screen title="There’s no open step here">
        <ActionLink href="/" label="Back to Today" />
      </Screen>
    );
  }
  if (step.status === 'skipped') return <Redirect href="/" />;
  if (isExperience(step)) return <StepResult experience={step} />;

  const challenge = challengeById(step.challengeId);
  const swapId = alternateStep(progress, day);
  const previewId = manualPreview === undefined && easier === '1' ? challenge.easier : manualPreview;
  const preview = previewId ? challengeById(previewId) : null;

  async function confirmPreview(challengeId: ChallengeId) {
    if (await update((current) => chooseStep(current, day, challengeId))) setPreviewId(null);
  }

  return (
    <Screen
      title={challenge.title}
      eyebrow={journeys[challenge.journey].name + ' · ' + challengeDuration(challenge)}
      description={challenge.instruction}>
      <BodyText tone="label">{challenge.setting}</BodyText>
      <View style={styles.section}>
        <Heading section>Why try it?</Heading>
        <BodyText>{challenge.purpose}</BodyText>
      </View>
      {preview && previewId ? (
        <View style={styles.preview}>
          <Heading section>{preview.title}</Heading>
          <BodyText tone="label">{challengeDuration(preview)} · {preview.setting}</BodyText>
          <BodyText>{preview.instruction}</BodyText>
          <ActionButton label="Use this step" onPress={() => void confirmPreview(previewId)} disabled={saving} />
          <ActionButton label="Keep my current step" variant="quiet" onPress={() => setPreviewId(null)} disabled={saving} />
        </View>
      ) : (
        <>
          <View style={styles.actions}>
            {challenge.easier ? (
              <ActionButton label="Make It Easier" icon="easier" variant="outline" disabled={saving}
                onPress={() => setPreviewId(challenge.easier ?? null)} />
            ) : null}
            {swapId ? (
              <ActionButton label="Try something else" variant="quiet" disabled={saving}
                onPress={() => setPreviewId(swapId)} />
            ) : null}
            <ActionButton label={day === today ? 'Skip today' : 'Let this step go'} variant="quiet"
              disabled={saving} onPress={() => void update((current) => closeStep(current, day, 'skipped'))} />
          </View>
          <View style={styles.section}>
            <Heading section>When you’re back</Heading>
            <BodyText tone="muted">Put your phone down and try it when it feels right. This step will be here when you return.</BodyText>
            <View style={styles.actions}>
              <ActionButton label="I Did It!" icon="check" disabled={saving}
                onPress={() => void update((current) => closeStep(current, day, 'completed'))} />
              <ActionButton label="I tried" variant="outline" disabled={saving}
                onPress={() => void update((current) => closeStep(current, day, 'attempted'))} />
            </View>
          </View>
        </>
      )}
      <SaveNotice />
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.medium,
    gap: spacing.control,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.small,
  },
  preview: {
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: colors.paper,
    borderRadius: controls.radius,
    padding: spacing.medium,
    gap: spacing.control,
  },
});
