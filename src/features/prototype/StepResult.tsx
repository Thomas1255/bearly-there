import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, ReduceMotion } from 'react-native-reanimated';

import { ActionButton, ActionLink } from '../../components/ActionLink';
import { BodyText, Heading, Screen } from '../../components/Screen';
import { colors, controls, spacing } from '../../theme/honey';
import { bearPortraits } from './BearArt';
import { challengeById } from './fixtures';
import { MemoryTile } from './MemoryTile';
import { Choice, SaveNotice } from './PreferenceFields';
import { reflectionChoices, reflectOnStep, type Experience } from './progress';
import { usePrototype } from './PrototypeProvider';

const celebration = FadeInUp.duration(420).reduceMotion(ReduceMotion.System);

export function StepResult({ experience }: { experience: Experience }) {
  const [reflecting, setReflecting] = useState(false);
  const { update, saving } = usePrototype();
  const complete = experience.status === 'completed';
  const challenge = challengeById(experience.challengeId);

  return (
    <Screen title="Step saved" description={complete ? 'You made a little room to try.' : 'You gave it a try.'}>
      {complete ? (
        <Animated.View entering={celebration} style={styles.celebration}>
          <Image source={bearPortraits.connect} style={styles.bear} resizeMode="contain" accessible={false} />
          <MemoryTile journey={challenge.journey} compact />
        </Animated.View>
      ) : null}
      <BodyText>{complete ? '1 honey earned · A memory added' : '1 honey earned'}</BodyText>
      <View style={styles.actions}>
        <ActionLink label="Done" href="/" />
        {complete ? (
          <ActionLink label="View my honeycomb" href={{ pathname: '/honeycomb', params: { view: 'comb', focus: experience.day } }}
            variant="outline" />
        ) : (
          <ActionLink label="View activity" href={{ pathname: '/honeycomb', params: { view: 'list' } }} variant="outline" />
        )}
      </View>
      {reflecting ? (
        <View style={styles.reflection}>
          <Heading section>How did it feel?</Heading>
          {reflectionChoices.map((choice) => (
            <Choice key={choice} label={choice} checked={experience.reflection === choice} disabled={saving}
              onPress={() => void update((current) => reflectOnStep(current, experience.day, choice))} />
          ))}
          {experience.reflection ? (
            <ActionButton label="Remove reflection" variant="quiet" disabled={saving}
              onPress={() => void update((current) => reflectOnStep(current, experience.day))} />
          ) : null}
          <ActionButton label="Close reflection" variant="quiet" disabled={saving}
            onPress={() => setReflecting(false)} />
          <SaveNotice />
        </View>
      ) : (
        <ActionButton label={experience.reflection ? 'Edit reflection' : 'Add a reflection'} variant="quiet"
          onPress={() => setReflecting(true)} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  celebration: {
    borderRadius: controls.radius,
    backgroundColor: colors.honeyWash,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: spacing.medium,
    gap: spacing.medium,
  },
  bear: { width: 120, height: 130 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.small },
  reflection: { gap: spacing.control },
});
