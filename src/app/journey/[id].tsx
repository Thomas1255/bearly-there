import { Redirect, useLocalSearchParams } from 'expo-router';
import { Image, StyleSheet, View } from 'react-native';

import { ActionLink } from '../../components/ActionLink';
import { HoneyCell } from '../../components/HoneyCell';
import { BodyText, Heading, Screen } from '../../components/Screen';
import { bearPortraits, journeyColors, Meadow } from '../../features/prototype/BearArt';
import { challengeById, journeys, journeySteps, suggestChallenge, type Journey } from '../../features/prototype/fixtures';
import { checkInOn } from '../../features/prototype/progress';
import { usePrototype } from '../../features/prototype/PrototypeProvider';
import { card, colors, spacing } from '../../theme/honey';

export default function JourneyPathScreen() {
  const { id } = useLocalSearchParams<{ id: Journey }>();
  const { progress, today } = usePrototype();
  if (!progress?.preferences) return null;
  if (typeof id !== 'string' || !Object.hasOwn(journeys, id)) return <Redirect href="/journeys" />;

  const todaysStep = checkInOn(progress, today);
  const openId = todaysStep?.status === 'opened' ? todaysStep.challengeId : undefined;
  const currentId = todaysStep ? openId : suggestChallenge(progress.preferences);
  const completed = new Set(progress.checkIns.filter(({ status }) => status === 'completed')
    .map(({ challengeId }) => challengeId));
  const steps = journeySteps[id];
  const smallerCurrent = openId && challengeById(openId).journey === id && !steps.includes(openId) ? openId : null;

  return (
    <Screen title={journeys[id].name + ' Journey'} description={journeys[id].description} footer={<Meadow />}
      lead={
        <View style={[styles.illustration, { backgroundColor: journeyColors[id] }]}>
          <Image source={bearPortraits[id]} style={styles.portrait} accessible={false} resizeMode="contain" />
        </View>
      }>
      {smallerCurrent ? (
        <View style={styles.active}>
          <Heading section>Today’s smaller step</Heading>
          <BodyText>{challengeById(smallerCurrent).title}</BodyText>
          <ActionLink href="/" label="Open Today" variant="quiet" />
        </View>
      ) : null}
      <View>
        {steps.map((stepId, index) => {
          const done = completed.has(stepId);
          const todayStep = stepId === currentId;
          return (
            <View key={stepId} style={styles.stepRow}>
              <View style={styles.marker}>
                {index < steps.length - 1 ? <View style={styles.connector} /> : null}
                <HoneyCell size={48} filled={done || todayStep} symbol={done ? 'check' : undefined} />
              </View>
              <View style={[styles.stepBody, todayStep ? styles.active : null]}>
                <BodyText tone="label">
                  Step {index + 1}{todayStep ? ' · Today’s step' : done ? ' · Completed' : ''}
                </BodyText>
                <Heading section style={styles.stepTitle}>{challengeById(stepId).title}</Heading>
                {todayStep ? <ActionLink href="/" label="Open Today" variant="quiet" /> : null}
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  illustration: { ...card, alignItems: 'flex-end', paddingHorizontal: spacing.medium },
  portrait: { width: 120, height: 124 },
  stepRow: { flexDirection: 'row', gap: spacing.small, minHeight: 72 },
  marker: { alignItems: 'center', width: 48 },
  connector: { position: 'absolute', top: 30, bottom: -8, width: 4, backgroundColor: colors.divider },
  stepBody: { flex: 1, padding: spacing.control, marginBottom: spacing.small, gap: spacing.tight },
  stepTitle: { fontSize: 18, lineHeight: 23 },
  active: { backgroundColor: colors.honeyWash, padding: spacing.control, borderRadius: 17 },
});
