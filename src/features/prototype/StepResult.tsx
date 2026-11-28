import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withTiming,
} from 'react-native-reanimated';

import celebrationBear from '../../../assets/bear-celebration.png';
import { ActionButton, ActionLink } from '../../components/ActionLink';
import { BodyText, Heading, Screen } from '../../components/Screen';
import { colors, controls, spacing } from '../../theme/honey';
import { challengeById, type Journey } from './fixtures';
import { MemoryTile } from './MemoryTile';
import { Choice, SaveNotice } from './PreferenceFields';
import { honeyPerExperience, reflectionChoices, reflectOnStep, type Experience } from './progress';
import { usePrototype } from './PrototypeProvider';

export function StepResult({ experience }: { experience: Experience }) {
  const [reflecting, setReflecting] = useState(false);
  const { update, saving } = usePrototype();
  const complete = experience.status === 'completed';
  const challenge = challengeById(experience.challengeId);

  return (
    <Screen title="Step saved" description={complete ? 'You took a step forward.' : 'Giving it a try counts, too.'}>
      {complete ? <Celebration day={experience.day} journey={challenge.journey} /> : null}
      <BodyText>{honeyPerExperience} honey earned{complete ? ' · A memory added' : ''}</BodyText>
      <View style={styles.actions}>
        <ActionLink label="Done" href="/" />
        <ActionLink label={complete ? 'View my honeycomb' : 'View activity'} variant="outline"
          href={{
            pathname: '/honeycomb',
            params: { view: complete ? 'comb' : 'list', journey: 'all', focus: experience.day, page: 'auto' },
          }} />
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

function Celebration({ day, journey }: { day: string; journey: Journey }) {
  const { takeCelebration } = usePrototype();
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const pose = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  useFocusEffect(useCallback(() => {
    const fresh = takeCelebration(day);
    if (fresh && !reducedMotion) {
      scale.set(withSequence(ReduceMotion.System,
        withTiming(1.06, { duration: 160 }),
        withTiming(1, { duration: 240 }),
      ));
    }
  }, [day, reducedMotion, scale, takeCelebration]));

  return (
    <View style={styles.celebration}>
      <Animated.View style={pose}>
        <Image source={celebrationBear} style={styles.bear} resizeMode="contain" accessible={false} />
      </Animated.View>
      <MemoryTile journey={journey} compact />
    </View>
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
