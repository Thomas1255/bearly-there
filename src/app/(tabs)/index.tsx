import { useNavigation, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ActionButton, ActionLink } from '../../components/ActionLink';
import { AppIcon } from '../../components/AppIcon';
import { HiveLogo } from '../../components/HoneyCell';
import { BodyText, Heading, Screen, useDisplayFont } from '../../components/Screen';
import { HiveClearing } from '../../features/prototype/BearArt';
import { challengeById, challengeDuration, journeys } from '../../features/prototype/fixtures';
import { MemoryTile } from '../../features/prototype/MemoryTile';
import { SaveNotice } from '../../features/prototype/PreferenceFields';
import {
  challengeForDay, checkInOn, honeyBalance, isExperience, isReturningAfterBreak, openStep, previousOpenStep,
} from '../../features/prototype/progress';
import { usePrototype } from '../../features/prototype/PrototypeProvider';
import { card, colors, spacing } from '../../theme/honey';

export default function TodayScreen() {
  const { progress, today, update, completeStep, saving } = usePrototype();
  const router = useRouter();
  const navigation = useNavigation();
  const displayFont = useDisplayFont();
  if (!progress?.preferences) return null;

  const step = checkInOn(progress, today);
  const challengeId = step?.challengeId ?? challengeForDay(progress, today);
  const challenge = challengeId ? challengeById(challengeId) : undefined;
  const journey = challenge?.journey ?? progress.preferences.journey;
  const previous = previousOpenStep(progress, today);
  const honey = honeyBalance(progress.checkIns);
  const welcomeBack = isReturningAfterBreak(progress, today);

  async function goToStep(action: 'view' | 'easier' | 'complete') {
    const saved = action === 'complete' ? await completeStep(today, true) : await update((current) => openStep(current, today));
    if (saved && navigation.isFocused()) {
      router.push({ pathname: '/challenge/[day]', params: { day: today, ...(action === 'easier' ? { easier: '1' } : {}) } });
    }
  }

  return (
    <Screen topInset centered title="Bearly There" titleIcon={<HiveLogo size={38} />}
      description={welcomeBack ? 'Good to see you again.' : undefined}>
      <View style={styles.statusRow}>
        <View style={styles.statusChip}>
          <AppIcon name="honey" color="#9A6004" />
          <Text style={[styles.statusText, displayFont]}>{honey} honey</Text>
        </View>
        <View style={styles.statusChip}>
          <AppIcon name={journey} />
          <Text style={[styles.statusText, displayFont]}>{journeys[journey].name}</Text>
        </View>
      </View>
      <HiveClearing welcomeBack={welcomeBack} />
      {step?.status === 'skipped' ? (
        <View style={styles.panel}>
          <Heading section>Today’s step</Heading>
          <BodyText>All good. Take the day at your pace.</BodyText>
        </View>
      ) : isExperience(step) && challenge ? (
        <View style={styles.panel}>
          <View style={styles.stepRow}>
            {step.status === 'completed' ? <MemoryTile journey={challenge.journey} compact /> : null}
            <View style={styles.stepCopy}>
              <BodyText tone="label">{step.status === 'completed' ? 'Completed' : 'Attempt saved'}</BodyText>
              <Heading section>{challenge.title}</Heading>
            </View>
          </View>
          <ActionLink href={{ pathname: '/memory/[day]', params: { day: step.day } }}
            label={step.status === 'completed' ? 'View memory' : 'View attempt'} fullWidth />
        </View>
      ) : challenge ? (
        <>
          <View style={styles.panel}>
            <View style={styles.stepHeader}>
              <Text style={[styles.statusText, displayFont]}>
                {challengeId === challenge.journeyStepId ? 'Today’s step' : 'Today’s smaller step'}
              </Text>
              <ActionButton label={step ? 'Return to your step' : 'View challenge'} variant="quiet"
                onPress={() => void goToStep('view')} disabled={saving} />
            </View>
            <View style={styles.stepRow}>
              <View style={styles.stepIcon}><AppIcon name={challenge.journey} color="#996308" size={29} /></View>
              <View style={styles.stepCopy}>
                <Heading section>{challenge.title}</Heading>
                <BodyText tone="label">{challengeDuration(challenge)} · {challenge.setting}</BodyText>
              </View>
            </View>
            <BodyText>{challenge.instruction}</BodyText>
          </View>
          <ActionButton label="I Did It!" icon="check" onPress={() => void goToStep('complete')} disabled={saving} fullWidth />
          {challenge.easier ? (
            <ActionButton label="Make It Easier" icon="easier" variant="outline" onPress={() => void goToStep('easier')}
              disabled={saving} fullWidth />
          ) : null}
        </>
      ) : null}
      <SaveNotice />
      {previous ? (
        <View style={styles.panel}>
          <Heading section>A step you can come back to</Heading>
          <BodyText tone="muted">{challengeById(previous.challengeId).title}</BodyText>
          <ActionLink href={{ pathname: '/challenge/[day]', params: { day: previous.day } }}
            label="Return to previous step" variant="outline" />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  statusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.small, justifyContent: 'center' },
  statusChip: {
    ...card,
    flexGrow: 1,
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.small,
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.tight,
  },
  statusText: { color: colors.ink, fontSize: 16 },
  panel: { ...card, padding: spacing.medium, gap: spacing.small },
  stepHeader: {
    flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between',
    marginTop: -spacing.small, marginBottom: -spacing.tight,
  },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.control },
  stepCopy: { flex: 1, minWidth: 0, gap: spacing.tight },
  stepIcon: {
    width: 55, height: 55, borderRadius: 17, backgroundColor: '#FFE799', alignItems: 'center', justifyContent: 'center',
  },
});
